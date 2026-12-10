# indexnow

## Overview
Thin Next.js App Router API route handler (`/api/indexnow`) exposing IndexNow configuration metadata (`GET`) and delegating URL submission to `src/lib/indexnowService.ts` (`../../lib/EGM.md`).

## Interface
- `[src/app/api/indexnow/route.ts:POST]`: `POST(req: Request)` — Verifies `INDEXNOW_ADMIN_TOKEN` via `[indexnowService.ts:verifyIndexNowAdminToken]` (`401`/`503` on failure), parses optional JSON `{ urls }`, delegates submission to `[indexnowService.ts:submitIndexNowUrls]`, and returns submission status JSON (or HTTP `500` on exception).
- `[src/app/api/indexnow/route.ts:GET]`: `GET()` — Returns `[indexnowService.ts:buildIndexNowMetadata]` as JSON.

## Invariants
- `[src/app/api/indexnow/route.ts:POST]`: Fails closed before making outbound IndexNow requests when `INDEXNOW_ADMIN_TOKEN` is unconfigured (`503`) or invalid (`401`). Rate-limiting (`10` POST requests / `15 min` per IP) is enforced upstream in `src/proxy.ts`.
- `[src/app/api/indexnow/route.ts:POST]`: Delegates URL validation (`SITE_URL` prefix filtering / `INDEXNOW_URLS` fallback), `10s` `AbortSignal.timeout`, and status interpretation (`ok` / `200` / `202`) to `[indexnowService.ts:submitIndexNowUrls]`.
- `[src/app/api/indexnow/route.ts:GET]`: Always returns static IndexNow metadata (`INDEXNOW_HOST`, `INDEXNOW_KEY`, `INDEXNOW_KEY_LOCATION`, `INDEXNOW_URLS`, `llms.txt`, `llms-full.txt`, `sitemap.xml`) with `status: "active"`.

## Side Effects
- `[src/app/api/indexnow/route.ts:POST]`: Delegates outbound `POST https://api.indexnow.org/indexnow` submission to `[indexnowService.ts:submitIndexNowUrls]` and logs thrown errors via `console.error`.

## Verification
- Run: `pnpm exec eslint src/lib/indexnowService.ts src/app/api/indexnow/route.ts`
- Run: `pnpm run build`
