import { NextResponse } from "next/server";
import {
  buildIndexNowMetadata,
  submitIndexNowUrls,
  verifyIndexNowAdminToken,
} from "@/lib/indexnowService";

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

    const body = (await req.json().catch(() => ({}))) as { urls?: unknown };
    const result = await submitIndexNowUrls(body.urls);
    const responseStatus = result.success
      ? 200
      : result.status >= 400
        ? result.status
        : 502;
    return NextResponse.json(result, { status: responseStatus });
  } catch (error: unknown) {
    console.error("IndexNow submission error:", error);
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
