import { createHash, timingSafeEqual } from "node:crypto";
import {
  INDEXNOW_HOST,
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  INDEXNOW_URLS,
  SITE_URL,
} from "@/lib/seo";

export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
export const INDEXNOW_TIMEOUT_MS = 10000;
export const MAX_INDEXNOW_URLS = 50;

export type IndexNowAuthResult =
  | { ok: true }
  | { ok: false; status: 401 | 503; message: string };

export type IndexNowFetcher = (
  input: string,
  init?: RequestInit
) => Promise<Pick<Response, "ok" | "status">>;

export interface IndexNowSubmissionResult {
  success: boolean;
  status: number;
  message: string;
  submittedUrls: string[];
  host: string;
  keyLocation: string;
  llmsTxt: string;
  sitemap: string;
  timestamp: string;
}

/** Verify `INDEXNOW_ADMIN_TOKEN` via `x-indexnow-token` or `Authorization: Bearer` header. */
export function verifyIndexNowAdminToken(
  request: Request,
  env: NodeJS.ProcessEnv = process.env
): IndexNowAuthResult {
  const expected = env.INDEXNOW_ADMIN_TOKEN?.trim();
  if (!expected) {
    return {
      ok: false,
      status: 503,
      message: "IndexNow yönetim anahtarı sunucuda yapılandırılmamış.",
    };
  }

  const headerToken = request.headers.get("x-indexnow-token")?.trim();
  const authHeader = request.headers.get("authorization")?.trim();
  const bearerToken =
    authHeader && /^Bearer\s+/i.test(authHeader)
      ? authHeader.replace(/^Bearer\s+/i, "").trim()
      : "";
  const provided = headerToken || bearerToken;

  if (!provided) {
    return {
      ok: false,
      status: 401,
      message: "Yetkisiz istek. Geçerli bir yönetim anahtarı gereklidir.",
    };
  }

  const expectedDigest = createHash("sha256").update(expected).digest();
  const providedDigest = createHash("sha256").update(provided).digest();

  if (!timingSafeEqual(expectedDigest, providedDigest)) {
    return {
      ok: false,
      status: 401,
      message: "Yetkisiz istek. Geçerli bir yönetim anahtarı gereklidir.",
    };
  }

  return { ok: true };
}

/** Filter requested URLs to unique exact canonical `SITE_URL` origin entries (capped at `MAX_INDEXNOW_URLS`), falling back to `INDEXNOW_URLS`. */
export function resolveIndexNowUrls(rawUrls: unknown): string[] {
  const expectedOrigin = new URL(SITE_URL).origin;
  const seen = new Set<string>();
  const requested: string[] = [];

  if (Array.isArray(rawUrls)) {
    for (const item of rawUrls) {
      if (typeof item !== "string") continue;
      try {
        const parsed = new URL(item);
        if (parsed.origin !== expectedOrigin) continue;
        const normalized = parsed.href;
        if (!seen.has(normalized)) {
          seen.add(normalized);
          requested.push(normalized);
          if (requested.length >= MAX_INDEXNOW_URLS) break;
        }
      } catch {
        // Ignore malformed URL entries.
      }
    }
  }

  return requested.length > 0 ? requested : INDEXNOW_URLS;
}

/** Return static IndexNow configuration, sitemap, and AI-feed endpoint metadata. */
export function buildIndexNowMetadata() {
  return {
    protocol: "IndexNow",
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urls: INDEXNOW_URLS,
    llmsTxt: `${SITE_URL}/llms.txt`,
    llmsFullTxt: `${SITE_URL}/llms-full.txt`,
    sitemap: `${SITE_URL}/sitemap.xml`,
    status: "active",
  };
}

/** Submit resolved URLs to IndexNow using an injectable timed HTTP fetcher. */
export async function submitIndexNowUrls(
  rawUrls?: unknown,
  fetcher: IndexNowFetcher = fetch
): Promise<IndexNowSubmissionResult> {
  const urlsToSubmit = resolveIndexNowUrls(rawUrls);
  const payload = {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList: urlsToSubmit,
  };

  const indexNowResponse = await fetcher(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(INDEXNOW_TIMEOUT_MS),
  });

  const isSuccess =
    indexNowResponse.ok ||
    indexNowResponse.status === 200 ||
    indexNowResponse.status === 202;

  return {
    success: isSuccess,
    status: indexNowResponse.status,
    message: isSuccess
      ? "Sayfalar başarıyla IndexNow protokolü ile arama motorlarına (Bing, Yandex, Seznam vb.) iletildi."
      : "IndexNow servisi yanıt döndürdü; lütfen durum kodunu kontrol edin.",
    submittedUrls: urlsToSubmit,
    host: INDEXNOW_HOST,
    keyLocation: INDEXNOW_KEY_LOCATION,
    llmsTxt: `${SITE_URL}/llms.txt`,
    sitemap: `${SITE_URL}/sitemap.xml`,
    timestamp: new Date().toISOString(),
  };
}
