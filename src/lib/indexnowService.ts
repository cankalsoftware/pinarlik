import {
  INDEXNOW_HOST,
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  INDEXNOW_URLS,
  SITE_URL,
} from "@/lib/seo";

export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
export const INDEXNOW_TIMEOUT_MS = 10000;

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

/** Filter requested URLs to canonical `SITE_URL` entries, falling back to `INDEXNOW_URLS`. */
export function resolveIndexNowUrls(rawUrls: unknown): string[] {
  const requested = Array.isArray(rawUrls)
    ? rawUrls.filter(
        (item): item is string =>
          typeof item === "string" && item.startsWith(SITE_URL)
      )
    : [];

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
