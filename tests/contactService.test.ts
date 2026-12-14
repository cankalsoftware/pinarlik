import assert from "node:assert/strict";
import test from "node:test";
import {
  buildContactEmail,
  checkContactBotSignals,
  escapeHtml,
  processContactSubmission,
  sanitizeHeaderValue,
  validateContactPayload,
  type ContactEmailMessage,
} from "@/lib/contactService";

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
