import { NextResponse } from "next/server";
import { getInstagramFeed } from "@/lib/instagramService";

export const dynamic = "force-dynamic";

/** Serve live cached Instagram Graph API posts with automatic curated fallback. */
export async function GET(request: Request) {
  const forceRefresh =
    new URL(request.url).searchParams.get("refresh") === "1";
  const payload = await getInstagramFeed({ forceRefresh });

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": forceRefresh
        ? "no-store"
        : "public, s-maxage=300, stale-while-revalidate=900",
    },
  });
}
