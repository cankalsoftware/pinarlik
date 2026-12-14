import assert from "node:assert/strict";
import test from "node:test";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

test("getClientIp extracts first x-forwarded-for address and falls back cleanly", () => {
  const forwardedReq = new Request("https://www.pinarlik.com/api/contact", {
    headers: { "x-forwarded-for": "203.0.113.10, 10.0.0.1" },
  });
  assert.equal(getClientIp(forwardedReq), "203.0.113.10");

  const realIpReq = new Request("https://www.pinarlik.com/api/contact", {
    headers: { "x-real-ip": "198.51.100.4" },
  });
  assert.equal(getClientIp(realIpReq), "198.51.100.4");

  const cfReq = new Request("https://www.pinarlik.com/api/contact", {
    headers: { "cf-connecting-ip": "192.0.2.99" },
  });
  assert.equal(getClientIp(cfReq), "192.0.2.99");

  const emptyReq = new Request("https://www.pinarlik.com/api/contact");
  assert.equal(getClientIp(emptyReq), "unknown");
});

test("checkRateLimit enforces cap within window and resets after window expires", () => {
  const key = `test-window-${Math.random()}`;
  const start = 1_000_000;
  const options = { limit: 2, windowMs: 60_000, now: start };

  const first = checkRateLimit(key, options);
  assert.equal(first.allowed, true);
  assert.equal(first.remaining, 1);

  const second = checkRateLimit(key, { ...options, now: start + 1000 });
  assert.equal(second.allowed, true);
  assert.equal(second.remaining, 0);

  const blocked = checkRateLimit(key, { ...options, now: start + 2000 });
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.remaining, 0);
  assert.ok(blocked.retryAfterSeconds > 0);

  const reset = checkRateLimit(key, { ...options, now: start + 61_000 });
  assert.equal(reset.allowed, true);
  assert.equal(reset.remaining, 1);
});

test("checkRateLimit evicts expired or oldest buckets without throwing under burst keys", () => {
  const baseNow = 5_000_000;
  for (let i = 0; i < 2050; i += 1) {
    const res = checkRateLimit(`burst-${i}`, {
      limit: 5,
      windowMs: 1000,
      now: baseNow + i,
    });
    assert.equal(res.allowed, true);
  }
});
