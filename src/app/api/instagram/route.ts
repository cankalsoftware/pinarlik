import { NextResponse } from "next/server";
import { getInstagramFeed } from "@/lib/instagramService";

export const dynamic = "force-dynamic";

/** Serve live cached Instagram Graph API posts with automatic curated fallback. */
export async function GET() {
  const payload = await getInstagramFeed();

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=900",
    },
  });
}
