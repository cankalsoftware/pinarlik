/**
 * Content: Playwright HTTP/proxy integration tests covering canonical 308 redirects, CSP headers, API fuzzing, and GEO feeds.
 * Functions: None (Playwright test suite)
 */
import { expect, test } from "@playwright/test";

test("src/proxy.ts redirects legacy/case variants to /CevizIQ with HTTP 308", async ({
  request,
}) => {
  for (const variant of ["/ceviziq", "/cevizIQ", "/walnutIQ", "/walnutiq"]) {
    const res = await request.get(variant, { maxRedirects: 0 });
    expect(res.status(), `Expected 308 for ${variant}`).toBe(308);
    expect(res.headers()["location"]).toContain("/CevizIQ");
  }
});

test("homepage returns hardened production security headers without unsafe-eval", async ({
  request,
}) => {
  const res = await request.get("/");
  expect(res.status()).toBe(200);
  const headers = res.headers();
  const csp = headers["content-security-policy"] ?? "";

  expect(csp).toContain("default-src 'self'");
  expect(csp).not.toContain("'unsafe-eval'");
  expect(csp).not.toContain("images.unsplash.com");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("SAMEORIGIN");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toContain("camera=()");
  expect(headers["strict-transport-security"]).toContain("max-age=");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("POST /api/contact rejects malformed/fuzz/oversized/fast payloads and absorbs honeypot", async ({
  request,
}) => {
  const badJson = await request.post("/api/contact", {
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": "198.51.100.11",
    },
    data: "{not-json",
  });
  expect(badJson.status()).toBe(400);

  const emptyObj = await request.post("/api/contact", {
    headers: { "x-forwarded-for": "198.51.100.12" },
    data: {},
  });
  expect(emptyObj.status()).toBe(400);

  const oversized = await request.post("/api/contact", {
    headers: { "x-forwarded-for": "198.51.100.13" },
    data: {
      fullName: "Test",
      phone: "05320000000",
      message: "M".repeat(4001),
    },
  });
  expect(oversized.status()).toBe(400);

  const tooLargeBody = await request.post("/api/contact", {
    headers: { "x-forwarded-for": "198.51.100.16" },
    data: {
      fullName: "Test",
      phone: "05320000000",
      message: "B".repeat(20_000),
    },
  });
  expect(tooLargeBody.status()).toBe(413);

  const tooFast = await request.post("/api/contact", {
    headers: { "x-forwarded-for": "198.51.100.14" },
    data: {
      fullName: "Test",
      phone: "05320000000",
      message: "Bilgi",
      formLoadedAt: Date.now() - 200,
    },
  });
  expect(tooFast.status()).toBe(400);

  const honeypot = await request.post("/api/contact", {
    headers: { "x-forwarded-for": "198.51.100.15" },
    data: {
      fullName: "Bot User",
      phone: "05320000000",
      message: "Spam",
      website: "http://spam.invalid",
    },
  });
  expect(honeypot.status()).toBe(200);
  const body = (await honeypot.json()) as { success?: boolean };
  expect(body.success).toBe(true);
});

test("GET /api/instagram returns 200 with posts, /api/indexnow fails closed, and /indexnow is 404", async ({
  request,
}) => {
  const ig = await request.get("/api/instagram");
  expect(ig.status()).toBe(200);
  const igJson = (await ig.json()) as { success?: boolean; posts?: unknown[] };
  expect(igJson.success).toBe(true);
  expect(Array.isArray(igJson.posts)).toBe(true);
  expect((igJson.posts ?? []).length).toBeGreaterThan(0);

  const idx = await request.post("/api/indexnow", {
    data: { urls: ["https://www.pinarlik.com/"] },
  });
  expect([401, 503]).toContain(idx.status());

  const removedPage = await request.get("/indexnow");
  expect(removedPage.status()).toBe(404);
});

test("SEO/AEO/GEO discovery endpoints serve 200 and sitemap excludes /indexnow", async ({
  request,
}) => {
  for (const path of [
    "/robots.txt",
    "/sitemap.xml",
    "/llms.txt",
    "/llms-full.txt",
    "/gizlilik-politikasi",
    "/privacy-policy",
  ]) {
    const res = await request.get(path);
    expect(res.status(), `Expected 200 for ${path}`).toBe(200);
    if (path === "/sitemap.xml") {
      const xml = await res.text();
      expect(xml).not.toContain("/indexnow");
      expect(xml).toContain("https://www.pinarlik.com/");
    }
  }
});

test("src/proxy.ts sets pinarlik_region cookie from edge country headers (GB -> uk, TR -> tr)", async ({
  request,
}) => {
  const ukRes = await request.get("/", {
    headers: { "x-vercel-ip-country": "GB" },
  });
  expect(ukRes.status()).toBe(200);
  expect(ukRes.headers()["set-cookie"] ?? "").toContain("pinarlik_region=uk");

  const trRes = await request.get("/", {
    headers: { "x-vercel-ip-country": "TR" },
  });
  expect(trRes.status()).toBe(200);
  expect(trRes.headers()["set-cookie"] ?? "").toContain("pinarlik_region=tr");
});
