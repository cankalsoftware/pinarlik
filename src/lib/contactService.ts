import nodemailer from "nodemailer";
import { SITE_CONTACT } from "@/data/site";
import type { ContactFormData } from "@/types";

export type ContactSubmissionType = "contact" | "ceviziq-waitlist";

export type ContactValidationResult =
  | { ok: true; data: ContactFormData }
  | { ok: false; error: string };

export interface ContactEmailMessage {
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}

export interface ContactMailer {
  sendMail(message: ContactEmailMessage): Promise<void>;
}

export interface ContactSubmissionDeps {
  mailer?: ContactMailer | null;
  senderEmail?: string;
  recipientEmail?: string;
}

export type ContactSubmissionResult =
  | {
      ok: true;
      status: 200;
      message: string;
      deliveredVia: "smtp" | "honeypot";
    }
  | {
      ok: false;
      status: 400 | 500 | 503;
      message: string;
    };

export const MIN_HUMAN_SUBMIT_MS = 2000;
export type ContactBotSignal = "ok" | "honeypot" | "too_fast";

const MAX_FIELD_LENGTHS = {
  fullName: 120,
  phone: 40,
  email: 160,
  productInterest: 160,
  message: 4000,
} as const;

const EMAIL_PATTERN = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;
const PLACEHOLDER_PASSWORDS = [
  "BURAYA_SIFRENIZI_YAZINIZ",
  "your_smtp_password_here",
];

/** Escape special HTML characters to prevent injection inside email templates. */
export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Collapse CR/LF sequences so user-controlled strings cannot inject SMTP headers. */
export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

/** Scrub email addresses and phone-like digit sequences from upstream error strings before logging. */
export function redactPiiFromErrorMessage(message: string): string {
  return message
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[redacted-email]")
    .replace(/(?:\+?\d[\d\s\-()]{6,}\d)/g, "[redacted-phone]");
}

function readTrimmedString(record: Record<string, unknown>, key: string): string {
  const val = record[key];
  return typeof val === "string" ? val.trim() : "";
}

function readSubmissionType(raw: unknown): ContactSubmissionType {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return "contact";
  }
  return (raw as Record<string, unknown>).submissionType === "ceviziq-waitlist"
    ? "ceviziq-waitlist"
    : "contact";
}

/** Validate and normalize raw `/api/contact` request payload data. */
export function validateContactPayload(raw: unknown): ContactValidationResult {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      ok: false,
      error: "Lütfen ad, telefon ve mesaj alanlarını doldurunuz.",
    };
  }

  const record = raw as Record<string, unknown>;
  const submissionType = readSubmissionType(record);
  const email = readTrimmedString(record, "email");

  if (submissionType === "ceviziq-waitlist") {
    const fullName =
      readTrimmedString(record, "fullName") || "CevizIQ Bekleme Listesi";
    const phone = readTrimmedString(record, "phone") || "Belirtilmedi";
    const productInterest = "CevizIQ Google Play Bekleme Listesi";
    const message =
      readTrimmedString(record, "message") ||
      "CevizIQ Google Play yayına alındığında e-posta ile bilgilendirilmek istiyorum.";

    if (
      !email ||
      email.length > MAX_FIELD_LENGTHS.email ||
      !EMAIL_PATTERN.test(email)
    ) {
      return {
        ok: false,
        error: "Lütfen geçerli bir e-posta adresi giriniz.",
      };
    }

    if (
      fullName.length > MAX_FIELD_LENGTHS.fullName ||
      phone.length > MAX_FIELD_LENGTHS.phone ||
      message.length > MAX_FIELD_LENGTHS.message
    ) {
      return {
        ok: false,
        error: "Girilen bilgiler izin verilen karakter sınırını aşıyor.",
      };
    }

    return {
      ok: true,
      data: {
        fullName,
        phone,
        email,
        productInterest,
        message,
      },
    };
  }

  const fullName = readTrimmedString(record, "fullName");
  const phone = readTrimmedString(record, "phone");
  const productInterest =
    readTrimmedString(record, "productInterest") || "Genel Bilgi";
  const message = readTrimmedString(record, "message");

  if (!fullName || !phone || !message) {
    return {
      ok: false,
      error: "Lütfen ad, telefon ve mesaj alanlarını doldurunuz.",
    };
  }

  if (
    fullName.length > MAX_FIELD_LENGTHS.fullName ||
    phone.length > MAX_FIELD_LENGTHS.phone ||
    email.length > MAX_FIELD_LENGTHS.email ||
    productInterest.length > MAX_FIELD_LENGTHS.productInterest ||
    message.length > MAX_FIELD_LENGTHS.message
  ) {
    return {
      ok: false,
      error: "Girilen bilgiler izin verilen karakter sınırını aşıyor.",
    };
  }

  if (email && !EMAIL_PATTERN.test(email)) {
    return {
      ok: false,
      error: "Lütfen geçerli bir e-posta adresi giriniz.",
    };
  }

  return {
    ok: true,
    data: {
      fullName,
      phone,
      email: email || undefined,
      productInterest,
      message,
    },
  };
}

/** Build sanitized plain-text and HTML email payloads for a contact inquiry. */
export function buildContactEmail(
  data: ContactFormData,
  recipientEmail: string,
  senderEmail: string
): ContactEmailMessage {
  const safeSubjectProduct = sanitizeHeaderValue(data.productInterest);
  const safeSubjectName = sanitizeHeaderValue(data.fullName);
  const safeReplyTo = data.email ? sanitizeHeaderValue(data.email) : undefined;

  const htmlName = escapeHtml(data.fullName);
  const htmlPhone = escapeHtml(data.phone);
  const telDigits = data.phone.replace(/[^+\d]/g, "");
  const htmlEmail = data.email ? escapeHtml(data.email) : "";
  const htmlInterest = escapeHtml(data.productInterest);
  const htmlMessage = escapeHtml(data.message);

  return {
    from: `"Pınarlık Web İletişim" <${senderEmail}>`,
    to: recipientEmail,
    replyTo: safeReplyTo,
    subject: `[Web Sipariş & Bilgi Talebi] ${safeSubjectProduct} - ${safeSubjectName}`,
    text: [
      "Pınarlık Doğal Gıda Web Sitesinden Yeni Mesaj:",
      "",
      `Ad Soyad: ${data.fullName}`,
      `Telefon: ${data.phone}`,
      `E-posta: ${data.email || "Belirtilmedi"}`,
      `İlgilendiği Ürün: ${data.productInterest}`,
      "",
      "Mesaj / Not:",
      data.message,
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
        <h2 style="color: #1b4332; margin-bottom: 10px;">Pınarlık Doğal Gıda Web Sitesinden Yeni Talep</h2>
        <p style="color: #555; font-size: 14px;">Web sitesi iletişim formundan yeni bir sipariş/bilgi talebi iletildi.</p>
        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 15px 0;" />
        <table style="width: 100%; font-size: 14px; line-height: 1.6;">
          <tr>
            <td style="font-weight: bold; width: 140px; color: #333;">Ad Soyad:</td>
            <td>${htmlName}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; color: #333;">Telefon:</td>
            <td>${telDigits ? `<a href="tel:${telDigits}" style="color: #2d6a4f; font-weight: bold;">${htmlPhone}</a>` : htmlPhone}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; color: #333;">E-Posta:</td>
            <td>${htmlEmail ? `<a href="mailto:${htmlEmail}">${htmlEmail}</a>` : "Belirtilmedi"}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; color: #333;">İlgilendiği Ürün:</td>
            <td><span style="background: #d8f3dc; padding: 3px 8px; border-radius: 4px; color: #1b4332; font-weight: bold;">${htmlInterest}</span></td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 15px; background: #f8fafc; border-radius: 8px; border-left: 4px solid #2d6a4f;">
          <strong style="color: #333;">Mesaj / Talep Notu:</strong>
          <p style="margin: 8px 0 0 0; color: #444; white-space: pre-line;">${htmlMessage}</p>
        </div>
        <p style="margin-top: 25px; font-size: 12px; color: #888; text-align: center;">
          Bu e-posta www.pinarlik.com iletişim formundan otomatik olarak iletilmiştir.
        </p>
      </div>
    `,
  };
}

/** Create an SMTP mailer adapter from environment variables when real credentials are configured. */
export function createSmtpMailerFromEnv(
  env: NodeJS.ProcessEnv = process.env
): {
  mailer: ContactMailer;
  senderEmail: string;
  recipientEmail: string;
} | null {
  const smtpHost = env.SMTP_HOST?.trim();
  const smtpUser = env.SMTP_USER?.trim();
  const smtpPass = env.SMTP_PASS?.trim();

  if (
    !smtpHost ||
    !smtpUser ||
    !smtpPass ||
    PLACEHOLDER_PASSWORDS.some((token) => smtpPass.includes(token))
  ) {
    return null;
  }

  const parsedPort = env.SMTP_PORT ? Number.parseInt(env.SMTP_PORT, 10) : 587;
  const smtpPort = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 587;
  const recipientEmail = env.CONTACT_RECEIVER_EMAIL?.trim() || SITE_CONTACT.email;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    requireTLS: smtpPort !== 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    tls: {
      rejectUnauthorized: true,
    },
  });

  return {
    mailer: {
      async sendMail(message: ContactEmailMessage): Promise<void> {
        await transporter.sendMail(message);
      },
    },
    senderEmail: smtpUser,
    recipientEmail,
  };
}

/** Inspect optional honeypot field and render-to-submit timing to filter automated form bots. */
export function checkContactBotSignals(
  raw: unknown,
  now: number = Date.now()
): ContactBotSignal {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return "ok";
  }

  const record = raw as Record<string, unknown>;
  if (typeof record.website === "string" && record.website.trim().length > 0) {
    return "honeypot";
  }

  if (
    typeof record.formLoadedAt === "number" &&
    Number.isFinite(record.formLoadedAt)
  ) {
    const elapsed = now - record.formLoadedAt;
    if (elapsed < MIN_HUMAN_SUBMIT_MS || record.formLoadedAt > now + 60_000) {
      return "too_fast";
    }
  }

  return "ok";
}

/** Validate and dispatch a contact form or waitlist submission using the configured mailer. */
export async function processContactSubmission(
  rawBody: unknown,
  deps?: ContactSubmissionDeps
): Promise<ContactSubmissionResult> {
  const isWaitlist = readSubmissionType(rawBody) === "ceviziq-waitlist";
  const successMessage = isWaitlist
    ? "CevizIQ Google Play bildirim listesine kaydınız alındı. Uygulama yayına alındığında e-posta ile bilgilendirileceksiniz."
    : "Talebiniz başarıyla alındı. En kısa sürede sizinle iletişime geçeceğiz.";

  const botSignal = checkContactBotSignals(rawBody);
  if (botSignal === "honeypot") {
    return {
      ok: true,
      status: 200,
      deliveredVia: "honeypot",
      message: successMessage,
    };
  }

  if (botSignal === "too_fast") {
    return {
      ok: false,
      status: 400,
      message:
        "Form çok hızlı gönderildi. Lütfen birkaç saniye bekleyip tekrar deneyiniz.",
    };
  }

  const validation = validateContactPayload(rawBody);
  if (!validation.ok) {
    return {
      ok: false,
      status: 400,
      message: validation.error,
    };
  }

  const envConfig =
    deps && "mailer" in deps ? null : createSmtpMailerFromEnv();
  const mailer =
    deps && "mailer" in deps ? deps.mailer ?? null : envConfig?.mailer ?? null;

  if (!mailer) {
    console.error("[contact] SMTP is not configured; cannot deliver submission.");
    return {
      ok: false,
      status: 503,
      message: `E-posta bildirim servisi şu anda kullanılamıyor. Lütfen ${SITE_CONTACT.phoneDisplay} numarasından doğrudan arayınız.`,
    };
  }

  const senderEmail =
    deps?.senderEmail || envConfig?.senderEmail || SITE_CONTACT.email;
  const recipientEmail =
    deps?.recipientEmail || envConfig?.recipientEmail || SITE_CONTACT.email;
  const mail = buildContactEmail(validation.data, recipientEmail, senderEmail);

  try {
    await mailer.sendMail(mail);
    return {
      ok: true,
      status: 200,
      deliveredVia: "smtp",
      message: successMessage,
    };
  } catch (error: unknown) {
    const rawMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("[contact] Mail delivery failed:", redactPiiFromErrorMessage(rawMessage));
    return {
      ok: false,
      status: 500,
      message: `Mesajınız şu anda iletilemedi. Lütfen ${SITE_CONTACT.phoneDisplay} numarasından doğrudan arayınız.`,
    };
  }
}
