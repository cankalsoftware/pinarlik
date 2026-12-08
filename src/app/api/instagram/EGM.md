# instagram

## Overview
Next.js App Router API route handler (`GET /api/instagram`) serving curated Instagram feed items enriched with profile handle and URL from local data modules.

## Interface
- `[src/app/api/instagram/route.ts:dynamic]`: `export const dynamic = "force-dynamic"` — Forces dynamic request-time execution.
- `[src/app/api/instagram/route.ts:GET]`: `GET()` — Returns JSON containing `success`, `handle`, `profileUrl`, `lastUpdated`, and `posts`.

## Invariants
- `[src/app/api/instagram/route.ts:dynamic]`: Route must remain `force-dynamic` so `lastUpdated` and feed responses are not statically cached at build time.
- `[src/app/api/instagram/route.ts:GET]`: Enriches each item from `INSTAGRAM_POSTS` (`@/data/instagram`) with `profileUrl` (`INSTAGRAM_PROFILE_URL`) and `handle` (`INSTAGRAM_HANDLE`); on error, falls back to returning HTTP `200` with `success: true` and raw `INSTAGRAM_POSTS`.

## Side Effects
- `[src/app/api/instagram/route.ts:GET]`: Logs unexpected errors via `console.error` (no outbound network calls are executed).

## Verification
- Run: `pnpm exec eslint src/app/api/instagram/route.ts`
- Run: `pnpm run build`
