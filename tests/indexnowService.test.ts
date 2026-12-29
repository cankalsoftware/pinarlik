import assert from "node:assert/strict";
import test from "node:test";
import {
  resolveIndexNowUrls,
  submitIndexNowUrls,
  verifyIndexNowAdminToken,
} from "@/lib/indexnowService";
import { INDEXNOW_URLS, SITE_URL } from "@/lib/seo";

test("verifyIndexNowAdminToken fails closed on missing config and rejects invalid tokens", () => {
  const reqNoHeader = new Request("https://www.pinarlik.com/api/indexnow", {
    method: "POST",
  });
  const missingEnv = verifyIndexNowAdminToken(reqNoHeader, {
    NODE_ENV: "test",
  });
  assert.equal(missingEnv.ok, false);
  if (!missingEnv.ok) {
    assert.equal(missingEnv.status, 503);
  }

  const missingHeader = verifyIndexNowAdminToken(reqNoHeader, {
    NODE_ENV: "test",
    INDEXNOW_ADMIN_TOKEN: "expected-secret",
  });
  assert.equal(missingHeader.ok, false);
  if (!missingHeader.ok) {
    assert.equal(missingHeader.status, 401);
  }

  const wrongHeader = new Request("https://www.pinarlik.com/api/indexnow", {
    method: "POST",
    headers: { "x-indexnow-token": "wrong-secret" },
  });
  const mismatch = verifyIndexNowAdminToken(wrongHeader, {
    NODE_ENV: "test",
    INDEXNOW_ADMIN_TOKEN: "expected-secret",
  });
  assert.equal(mismatch.ok, false);

  const validHeader = new Request("https://www.pinarlik.com/api/indexnow", {
    method: "POST",
    headers: { "x-indexnow-token": "expected-secret" },
  });
  assert.equal(
    verifyIndexNowAdminToken(validHeader, {
      NODE_ENV: "test",
      INDEXNOW_ADMIN_TOKEN: "expected-secret",
    }).ok,
    true
  );

  const validBearer = new Request("https://www.pinarlik.com/api/indexnow", {
    method: "POST",
    headers: { authorization: "Bearer expected-secret" },
  });
  assert.equal(
    verifyIndexNowAdminToken(validBearer, {
      NODE_ENV: "test",
      INDEXNOW_ADMIN_TOKEN: "expected-secret",
    }).ok,
    true
  );
});

test("resolveIndexNowUrls enforces exact SITE_URL origin match and falls back to INDEXNOW_URLS", () => {
  const filtered = resolveIndexNowUrls([
    `${SITE_URL}/urunler`,
    `${SITE_URL}.evil.tld/phish`,
    "https://attacker.example/test",
    "not-a-url",
    123,
  ]);
  assert.deepEqual(filtered, [`${SITE_URL}/urunler`]);

  assert.deepEqual(resolveIndexNowUrls(["https://evil.example"]), INDEXNOW_URLS);
  assert.equal(INDEXNOW_URLS.some((u) => u.endsWith("/indexnow")), false);

  const dupesAndOverflow = Array.from(
    { length: 65 },
    (_, i) => `${SITE_URL}/page-${i % 60}`
  );
  const capped = resolveIndexNowUrls(dupesAndOverflow);
  assert.equal(capped.length, 50);
  assert.equal(new Set(capped).size, 50);
});

test("submitIndexNowUrls maps HTTP 202 as success and non-OK upstream as failure", async () => {
  const okResult = await submitIndexNowUrls([`${SITE_URL}/CevizIQ`], async () => ({
    ok: false,
    status: 202,
  }));
  assert.equal(okResult.success, true);
  assert.equal(okResult.status, 202);
  assert.deepEqual(okResult.submittedUrls, [`${SITE_URL}/CevizIQ`]);

  const errResult = await submitIndexNowUrls(undefined, async () => ({
    ok: false,
    status: 422,
  }));
  assert.equal(errResult.success, false);
  assert.equal(errResult.status, 422);
});
