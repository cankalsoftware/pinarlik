/**
 * Content: Vercel production postbuild script that reads built sitemap URLs and submits them to IndexNow (supports --dry-run and --force).
 * Functions: resolveSiteUrl(), readUrlsFromBuiltSitemap(), main()
 */
import fs from "node:fs";
import path from "node:path";

const DEFAULT_SITE_URL = "https://www.pinarlik.com";

function resolveSiteUrl() {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL)
    .trim()
    .replace(/\/+$/, "");
  try {
    return new URL(raw).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

const SITE_URL = resolveSiteUrl();
const HOST = new URL(SITE_URL).host;
const DEFAULT_INDEXNOW_KEY = "e87b64a1d520421db945952d73d9e8fa";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const FALLBACK_URLS = [
  `${SITE_URL}/`,
  `${SITE_URL}/urunler`,
  `${SITE_URL}/CevizIQ`,
  `${SITE_URL}/hakkimizda`,
  `${SITE_URL}/zaman-cizelgesi`,
  `${SITE_URL}/galeri`,
  `${SITE_URL}/iletisim`,
  `${SITE_URL}/gizlilik-politikasi`,
  `${SITE_URL}/privacy-policy`,
];

/** Extract canonical URLs from the built sitemap body when available. */
function readUrlsFromBuiltSitemap() {
  const sitemapPath = path.join(
    process.cwd(),
    ".next",
    "server",
    "app",
    "sitemap.xml.body"
  );
  if (!fs.existsSync(sitemapPath)) {
    return FALLBACK_URLS;
  }

  const xml = fs.readFileSync(sitemapPath, "utf8");
  const expectedOrigin = new URL(SITE_URL).origin;
  const matchedUrls = [];
  const locPattern = /<loc>(.*?)<\/loc>/gi;

  let match = locPattern.exec(xml);
  while (match !== null) {
    const candidate = match[1]?.trim();
    if (candidate) {
      try {
        if (new URL(candidate).origin === expectedOrigin) {
          matchedUrls.push(candidate);
        }
      } catch {
        // Ignore malformed XML URL entries.
      }
    }
    match = locPattern.exec(xml);
  }

  return matchedUrls.length > 0 ? matchedUrls : FALLBACK_URLS;
}

/** Submit canonical URLs to IndexNow automatically during Vercel production builds. */
async function main() {
  const args = new Set(process.argv.slice(2));
  const force = args.has("--force");
  const dryRun = args.has("--dry-run");
  const isVercelProd =
    process.env.VERCEL === "1" && process.env.VERCEL_ENV === "production";
  const autoSubmitEnabled =
    process.env.INDEXNOW_AUTO_SUBMIT?.trim().toLowerCase() === "true";

  if (!isVercelProd && !autoSubmitEnabled && !force && !dryRun) {
    console.info(
      "[indexnow] Skipping automatic submission (set VERCEL_ENV=production or INDEXNOW_AUTO_SUBMIT=true on deploy)."
    );
    return;
  }

  const key = (process.env.INDEXNOW_KEY || DEFAULT_INDEXNOW_KEY).trim();
  const keyFilePath = path.join(process.cwd(), "public", `${key}.txt`);
  if (!fs.existsSync(keyFilePath)) {
    console.warn(
      `[indexnow] Warning: public/${key}.txt verification file not found; skipping.`
    );
    return;
  }

  const keyLocation = `${SITE_URL}/${key}.txt`;
  const urlList = readUrlsFromBuiltSitemap();

  if (dryRun) {
    console.info(
      `[indexnow] Dry run — host=${HOST}, keyLocation=${keyLocation}, urls=${urlList.length}`
    );
    for (const url of urlList) {
      console.info(`  - ${url}`);
    }
    return;
  }

  try {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify({
        host: HOST,
        key,
        keyLocation,
        urlList,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (response.ok || response.status === 200 || response.status === 202) {
      console.info(
        `[indexnow] Submitted ${urlList.length} URLs to IndexNow (HTTP ${response.status}).`
      );
      return;
    }

    console.warn(
      `[indexnow] Warning: IndexNow submission returned HTTP ${response.status}; build continues.`
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.warn(
      `[indexnow] Warning: IndexNow submission failed (${message}); build continues.`
    );
  }
}

await main();
