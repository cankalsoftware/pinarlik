# instagram

## Overview
Thin Next.js App Router API route handler (`GET /api/instagram`) delegating live Meta/Instagram Graph API fetching, caching, and curated fallback enrichment to `src/lib/instagramService.ts` (`../../lib/EGM.md`).

## Interface
- `[src/app/api/instagram/route.ts:dynamic]`: `export const dynamic = "force-dynamic"` — Forces dynamic request-time execution.
- `[src/app/api/instagram/route.ts:GET]`: `GET(request: Request)` — Parses `?refresh=1`, calls `[instagramService.ts:getInstagramFeed]`, and returns JSON (`{ success, source, handle, profileUrl, lastUpdated, posts }`) with appropriate `Cache-Control` headers.

## Invariants
- `[src/app/api/instagram/route.ts:dynamic]`: Route must remain `force-dynamic` so `?refresh=1` and live Graph API updates bypass static build-time freezing.
- `[src/app/api/instagram/route.ts:GET]`: Always returns HTTP `200` with `success: true`, falling back automatically to curated `INSTAGRAM_POSTS` (`source: "fallback"`) when tokens are unconfigured or Meta returns an error, and sets `Cache-Control: no-store` on `refresh=1` or `public, s-maxage=300, stale-while-revalidate=900` otherwise.

## Side Effects
- `[src/app/api/instagram/route.ts:GET]`: Delegates outbound Meta Graph API HTTP calls (`Authorization: Bearer`) and in-memory caching to `[instagramService.ts:getInstagramFeed]`.

## Verification
- Run: `pnpm exec eslint src/lib/instagramService.ts src/app/api/instagram/route.ts`
- Run: `pnpm run build`
