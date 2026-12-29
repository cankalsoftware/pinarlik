/**
 * Content: Unit, EP/BVA boundary, pairwise Unicode, negative fuzz, and zero-PII log tests for `src/lib/contactService.ts`.
 * Functions: None (`node:test` suite)
 */
import assert from "node:assert/strict";
import test from "node:test";
import {
  MIN_HUMAN_SUBMIT_MS,
  buildContactEmail,
  checkContactBotSignals,
  escapeHtml,
  processContactSubmission,
  sanitizeHeaderValue,
  validateContactPayload,
  type ContactEmailMessage,
} from "@/lib/contactService";
import { serializeJsonLd } from "@/lib/seo";

test("escapeHtml and sanitizeHeaderValue neutralize HTML and CRLF injection", () => {
  assert.equal(
    escapeHtml(`<script>alert("x&y")</script>'`),
    "&lt;script&gt;alert(&quot;x&amp;y&quot;)&lt;/script&gt;&#39;"
  );
  assert.equal(
    sanitizeHeaderValue("Sipariş\r\nBcc: attacker@evil.test\n"),
    "Sipariş Bcc: attacker@evil.test"
  );
});

test("validateContactPayload validates regular inquiries and ceviziq-waitlist payloads", () => {
  const missing = validateContactPayload({ fullName: "Ali", phone: "" });
  assert.equal(missing.ok, false);

  const validContact = validateContactPayload({
    fullName: " Ayşe Yılmaz ",
    phone: " 0532 000 00 00 ",
    email: "ayse@example.com",
    productInterest: "",
    message: " Bilgi istiyorum ",
  });
  assert.equal(validContact.ok, true);
  if (validContact.ok) {
    assert.equal(validContact.data.productInterest, "Genel Bilgi");
    assert.equal(validContact.data.fullName, "Ayşe Yılmaz");
  }

  const badWaitlist = validateContactPayload({
    submissionType: "ceviziq-waitlist",
    email: "invalid-email",
  });
  assert.equal(badWaitlist.ok, false);

  const validWaitlist = validateContactPayload({
    submissionType: "ceviziq-waitlist",
    email: "yetistirici@example.com",
  });
  assert.equal(validWaitlist.ok, true);
  if (validWaitlist.ok) {
    assert.equal(validWaitlist.data.phone, "Belirtilmedi");
    assert.equal(
      validWaitlist.data.productInterest,
      "CevizIQ Google Play Bekleme Listesi"
    );
  }
});

test("checkContactBotSignals distinguishes honeypot, too_fast, and human timing", () => {
  const now = 2_000_000;
  assert.equal(
    checkContactBotSignals({ website: "https://spam.invalid" }, now),
    "honeypot"
  );
  assert.equal(
    checkContactBotSignals({ formLoadedAt: now - 500 }, now),
    "too_fast"
  );
  assert.equal(
    checkContactBotSignals({ formLoadedAt: now - 3500 }, now),
    "ok"
  );
});

test("buildContactEmail skips tel anchor when phone has no digits and escapes HTML", () => {
  const email = buildContactEmail(
    {
      fullName: "<b>Mehmet</b>",
      phone: "Belirtilmedi",
      email: "mehmet@example.com",
      productInterest: "CevizIQ Google Play Bekleme Listesi\r\nBcc: bad@test",
      message: "Haber verin <img src=x>",
    },
    "owner@pinarlik.com",
    "sender@pinarlik.com"
  );

  assert.equal(email.subject.includes("\r"), false);
  assert.equal(email.subject.includes("\n"), false);
  assert.equal(email.html.includes('href="tel:'), false);
  assert.equal(email.html.includes("&lt;b&gt;Mehmet&lt;/b&gt;"), true);
});

test("processContactSubmission handles honeypot, unconfigured 503, SMTP success, and SMTP error", async () => {
  let sendCalls = 0;
  const sentMessages: ContactEmailMessage[] = [];

  const honeypotResult = await processContactSubmission(
    {
      submissionType: "ceviziq-waitlist",
      email: "bot@example.com",
      website: "http://bot.test",
    },
    {
      mailer: {
        async sendMail(msg) {
          sendCalls += 1;
          sentMessages.push(msg);
        },
      },
    }
  );
  assert.equal(honeypotResult.ok, true);
  if (honeypotResult.ok) {
    assert.equal(honeypotResult.deliveredVia, "honeypot");
  }
  assert.equal(sendCalls, 0);

  const missingMailer = await processContactSubmission(
    {
      submissionType: "ceviziq-waitlist",
      email: "farmer@example.com",
    },
    { mailer: null }
  );
  assert.equal(missingMailer.ok, false);
  if (!missingMailer.ok) {
    assert.equal(missingMailer.status, 503);
  }

  const successResult = await processContactSubmission(
    {
      submissionType: "ceviziq-waitlist",
      fullName: "Hasan",
      email: "hasan@example.com",
    },
    {
      senderEmail: "noreply@pinarlik.com",
      recipientEmail: "bilgi@pinarlik.com",
      mailer: {
        async sendMail(msg) {
          sendCalls += 1;
          sentMessages.push(msg);
        },
      },
    }
  );
  assert.equal(successResult.ok, true);
  if (successResult.ok) {
    assert.equal(successResult.deliveredVia, "smtp");
  }
  assert.equal(sendCalls, 1);
  assert.equal(sentMessages[0]?.to, "bilgi@pinarlik.com");

  const failResult = await processContactSubmission(
    {
      fullName: "Ali",
      phone: "05320000000",
      message: "Deneme mesajı",
    },
    {
      mailer: {
        async sendMail() {
          throw new Error("SMTP timeout");
        },
      },
    }
  );
  assert.equal(failResult.ok, false);
  if (!failResult.ok) {
    assert.equal(failResult.status, 500);
  }
});

test("validateContactPayload enforces exact EP/BVA max-length boundaries (max vs max+1)", () => {
  const validBoundary = validateContactPayload({
    fullName: "A".repeat(120),
    phone: "5".repeat(40),
    email: `${"a".repeat(148)}@example.com`,
    productInterest: "P".repeat(160),
    message: "M".repeat(4000),
  });
  assert.equal(validBoundary.ok, true);

  const overFields: Array<[string, string | number]> = [
    ["fullName", "A".repeat(121)],
    ["phone", "5".repeat(41)],
    ["email", `${"a".repeat(149)}@example.com`],
    ["productInterest", "P".repeat(161)],
    ["message", "M".repeat(4001)],
  ];
  for (const [field, value] of overFields) {
    const res = validateContactPayload({
      fullName: "Ahmet",
      phone: "05320000000",
      email: "a@example.com",
      productInterest: "Ceviz",
      message: "Bilgi",
      [field]: value,
    });
    assert.equal(res.ok, false, `Expected ${field} length > max to fail`);
  }

  const waitlistBoundaryOk = validateContactPayload({
    submissionType: "ceviziq-waitlist",
    fullName: "W".repeat(120),
    phone: "1".repeat(40),
    email: `${"w".repeat(148)}@example.com`,
    message: "X".repeat(4000),
  });
  assert.equal(waitlistBoundaryOk.ok, true);

  const waitlistOverEmail = validateContactPayload({
    submissionType: "ceviziq-waitlist",
    email: `${"w".repeat(149)}@example.com`,
  });
  assert.equal(waitlistOverEmail.ok, false);

  const waitlistOverName = validateContactPayload({
    submissionType: "ceviziq-waitlist",
    email: "w@example.com",
    fullName: "W".repeat(121),
  });
  assert.equal(waitlistOverName.ok, false);
});

test("checkContactBotSignals enforces exact MIN_HUMAN_SUBMIT_MS boundary", () => {
  const now = 3_000_000;
  assert.equal(
    checkContactBotSignals({ formLoadedAt: now - (MIN_HUMAN_SUBMIT_MS - 1) }, now),
    "too_fast"
  );
  assert.equal(
    checkContactBotSignals({ formLoadedAt: now - MIN_HUMAN_SUBMIT_MS }, now),
    "ok"
  );
  assert.equal(checkContactBotSignals({ website: "   " }, now), "ok");
  assert.equal(checkContactBotSignals({ formLoadedAt: "not-a-number" }, now), "ok");
  assert.equal(checkContactBotSignals(null, now), "ok");
});

test("validateContactPayload handles pairwise optional emails and Turkish/English Unicode names", () => {
  const unicodeOk = validateContactPayload({
    fullName: "Şükrü Çağlar — İğdır / Özgür Smith",
    phone: "+90 532 123 45 67",
    email: "sukru.caglar@example.com",
    message: "25 kg Chetner ceviz & güneşte kurutulmuş erik talebi.",
  });
  assert.equal(unicodeOk.ok, true);
  if (unicodeOk.ok) {
    assert.equal(unicodeOk.data.fullName, "Şükrü Çağlar — İğdır / Özgür Smith");
    assert.equal(unicodeOk.data.email, "sukru.caglar@example.com");
  }

  const invalidOptionalEmail = validateContactPayload({
    fullName: "Özgür",
    phone: "0532 123 45 67",
    email: "not-an-email",
    message: "Bilgi",
  });
  assert.equal(invalidOptionalEmail.ok, false);

  const emptyOptionalEmail = validateContactPayload({
    fullName: "Özgür",
    phone: "0532 123 45 67",
    email: "   ",
    message: "Bilgi",
  });
  assert.equal(emptyOptionalEmail.ok, true);
  if (emptyOptionalEmail.ok) {
    assert.equal(emptyOptionalEmail.data.email, undefined);
  }
});

test("validateContactPayload rejects negative fuzz payloads and whitespace-only fields", () => {
  const fuzzInputs: unknown[] = [
    null,
    undefined,
    [],
    "raw-string",
    42,
    {},
    { fullName: 123, phone: {}, message: [] },
    { fullName: "   ", phone: "05320000000", message: "Bilgi" },
    { fullName: "Ali", phone: "   ", message: "Bilgi" },
    { fullName: "Ali", phone: "05320000000", message: "   " },
  ];
  for (const input of fuzzInputs) {
    assert.equal(validateContactPayload(input).ok, false);
  }
});

test("processContactSubmission logs zero PII on 503 unconfigured and 500 SMTP errors", async () => {
  const canaryName = "Canary Şükrü Gizli";
  const canaryPhone = "05329998877";
  const canaryEmail = "canary.user@example.test";
  const canaryMessage = "Gizli Toptan Mesaj 42";
  const capturedLogs: string[] = [];
  const origError = console.error;
  console.error = (...args: unknown[]) => {
    capturedLogs.push(args.map(String).join(" "));
  };

  try {
    const res503 = await processContactSubmission(
      {
        fullName: canaryName,
        phone: canaryPhone,
        email: canaryEmail,
        message: canaryMessage,
      },
      { mailer: null }
    );
    assert.equal(res503.ok, false);
    if (!res503.ok) assert.equal(res503.status, 503);

    const res500 = await processContactSubmission(
      {
        fullName: canaryName,
        phone: canaryPhone,
        email: canaryEmail,
        message: canaryMessage,
      },
      {
        mailer: {
          async sendMail() {
            throw new Error("Simulated transport failure");
          },
        },
      }
    );
    assert.equal(res500.ok, false);
    if (!res500.ok) assert.equal(res500.status, 500);
  } finally {
    console.error = origError;
  }

  const combinedLogs = capturedLogs.join("\n");
  for (const secret of [canaryName, canaryPhone, canaryEmail, canaryMessage]) {
    assert.equal(
      combinedLogs.includes(secret),
      false,
      `Detected PII leak in server error logs: ${secret}`
    );
  }
});

test("processContactSubmission redacts email and phone echoed inside upstream SMTP error messages", async () => {
  const canaryEmail = "canary.user@example.test";
  const canaryPhone = "05329998877";
  const capturedLogs: string[] = [];
  const origError = console.error;
  console.error = (...args: unknown[]) => {
    capturedLogs.push(args.map(String).join(" "));
  };

  try {
    const res = await processContactSubmission(
      {
        fullName: "Test User",
        phone: canaryPhone,
        email: canaryEmail,
        message: "Bilgi",
      },
      {
        mailer: {
          async sendMail() {
            throw new Error(`550 5.1.1 <${canaryEmail}>: Recipient rejected for ${canaryPhone}`);
          },
        },
      }
    );
    assert.equal(res.ok, false);
    if (!res.ok) assert.equal(res.status, 500);
  } finally {
    console.error = origError;
  }

  const combinedLogs = capturedLogs.join("\n");
  assert.equal(combinedLogs.includes(canaryEmail), false);
  assert.equal(combinedLogs.includes(canaryPhone), false);
  assert.equal(combinedLogs.includes("[redacted-email]"), true);
  assert.equal(combinedLogs.includes("[redacted-phone]"), true);
});

test("validateContactPayload rejects addressparser-injection email characters and allows valid emails", () => {
  const rejectedEmails = [
    "a;b@example.com",
    "a>b@example.com",
    "\"quoted\"@example.com",
    "user(comment)@example.com",
    "a,b@example.com",
    "user<x>@example.com",
  ];
  for (const email of rejectedEmails) {
    const res = validateContactPayload({
      fullName: "Ahmet",
      phone: "05320000000",
      email,
      message: "Bilgi",
    });
    assert.equal(res.ok, false, `Expected injected email to fail: ${email}`);
  }

  const valid = validateContactPayload({
    fullName: "Ahmet",
    phone: "05320000000",
    email: "user.name+tag@example.co.tr",
    message: "Bilgi",
  });
  assert.equal(valid.ok, true);
});

test("serializeJsonLd escapes '<' characters to prevent inline script breakout", () => {
  const serialized = serializeJsonLd({ x: "</script><script>alert(1)</script>" });
  assert.equal(serialized.includes("<"), false);
  assert.equal(serialized.includes("\\u003c/script>"), true);
});
