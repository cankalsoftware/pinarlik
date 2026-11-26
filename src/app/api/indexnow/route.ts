import { NextResponse } from "next/server";
import {
  INDEXNOW_HOST,
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  INDEXNOW_URLS,
  SITE_URL,
} from "@/lib/seo";

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as { urls?: unknown };
    const requestedUrls = Array.isArray(body.urls)
      ? body.urls.filter(
          (item): item is string =>
            typeof item === "string" && item.startsWith(SITE_URL)
        )
      : [];

    const urlsToSubmit =
      requestedUrls.length > 0 ? requestedUrls : INDEXNOW_URLS;

    const payload = {
      host: INDEXNOW_HOST,
      key: INDEXNOW_KEY,
      keyLocation: INDEXNOW_KEY_LOCATION,
      urlList: urlsToSubmit,
    };

    // Submit to IndexNow API (shared across Microsoft Bing, Yandex, Seznam, etc.)
    const indexNowResponse = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    const isSuccess =
      indexNowResponse.ok ||
      indexNowResponse.status === 200 ||
      indexNowResponse.status === 202;

    return NextResponse.json({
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
    });
  } catch (error: unknown) {
    console.error("IndexNow submission error:", error);
    const errorMessage =
      error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      {
        success: false,
        message: "IndexNow bildirimi sırasında bir hata oluştu.",
        error: errorMessage,
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    protocol: "IndexNow",
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urls: INDEXNOW_URLS,
    llmsTxt: `${SITE_URL}/llms.txt`,
    llmsFullTxt: `${SITE_URL}/llms-full.txt`,
    sitemap: `${SITE_URL}/sitemap.xml`,
    status: "active",
  });
}
