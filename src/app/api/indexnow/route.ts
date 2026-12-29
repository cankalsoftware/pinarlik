import { NextResponse } from "next/server";
import {
  buildIndexNowMetadata,
  submitIndexNowUrls,
  verifyIndexNowAdminToken,
} from "@/lib/indexnowService";

const MAX_INDEXNOW_BODY_BYTES = 32 * 1024;

/** Submit canonical URLs to IndexNow via `submitIndexNowUrls` after admin token verification. */
export async function POST(req: Request) {
  try {
    const auth = verifyIndexNowAdminToken(req);
    if (!auth.ok) {
      return NextResponse.json(
        {
          success: false,
          message: auth.message,
          timestamp: new Date().toISOString(),
        },
        { status: auth.status }
      );
    }

    const contentLengthHeader = req.headers.get("content-length");
    if (contentLengthHeader) {
      const parsedLength = Number.parseInt(contentLengthHeader, 10);
      if (Number.isFinite(parsedLength) && parsedLength > MAX_INDEXNOW_BODY_BYTES) {
        return NextResponse.json(
          {
            success: false,
            message: "İstek boyutu izin verilen sınırı aşıyor.",
            timestamp: new Date().toISOString(),
          },
          { status: 413 }
        );
      }
    }

    const rawText = await req.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_INDEXNOW_BODY_BYTES) {
      return NextResponse.json(
        {
          success: false,
          message: "İstek boyutu izin verilen sınırı aşıyor.",
          timestamp: new Date().toISOString(),
        },
        { status: 413 }
      );
    }

    let body: { urls?: unknown } = {};
    if (rawText.trim()) {
      try {
        body = JSON.parse(rawText) as { urls?: unknown };
      } catch {
        return NextResponse.json(
          {
            success: false,
            message: "Geçersiz istek formatı.",
            timestamp: new Date().toISOString(),
          },
          { status: 400 }
        );
      }
    }
    const result = await submitIndexNowUrls(body.urls);
    const responseStatus = result.success
      ? 200
      : result.status >= 400
        ? result.status
        : 502;
    return NextResponse.json(result, { status: responseStatus });
  } catch (error: unknown) {
    console.error(
      "IndexNow submission error:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return NextResponse.json(
      {
        success: false,
        message: "IndexNow bildirimi sırasında bir hata oluştu.",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}

/** Expose active IndexNow metadata and linked discovery files. */
export async function GET() {
  return NextResponse.json(buildIndexNowMetadata());
}
