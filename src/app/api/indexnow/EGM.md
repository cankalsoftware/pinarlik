# indexnow

## Overview
Next.js App Router API route handler (`/api/indexnow`) exposing IndexNow configuration metadata (`GET`) and submitting site URLs to the IndexNow protocol endpoint (`POST`).

## Interface
- `[src/app/api/indexnow/route.ts:POST]`: `POST(req: Request)` — Submits requested or default site URLs to IndexNow and returns submission status JSON.
- `[src/app/api/indexnow/route.ts:GET]`: `GET()` — Returns active IndexNow configuration, sitemap, and `llms*.txt` endpoint metadata as JSON.

## Invariants
- `[src/app/api/indexnow/route.ts:POST]`: Filters optional `body.urls` to strings starting with `SITE_URL` (`@/lib/seo`); falls back to `INDEXNOW_URLS` when `body.urls` is absent, empty, or invalid JSON.
- `[src/app/api/indexnow/route.ts:POST]`: Treats upstream IndexNow response `ok`, `200`, or `202` as `success: true`, and returns HTTP `500` if an exception is thrown.
- `[src/app/api/indexnow/route.ts:GET]`: Always returns static IndexNow metadata (`INDEXNOW_HOST`, `INDEXNOW_KEY`, `INDEXNOW_KEY_LOCATION`, `INDEXNOW_URLS`, `llms.txt`, `llms-full.txt`, `sitemap.xml`) with `status: "active"`.

## Side Effects
- `[src/app/api/indexnow/route.ts:POST]`: Performs an outbound HTTP `POST` fetch to `https://api.indexnow.org/indexnow` with `{ host, key, keyLocation, urlList }`.
- `[src/app/api/indexnow/route.ts:POST]`: Logs thrown errors via `console.error`.

## Verification
- Run: `pnpm exec eslint src/app/api/indexnow/route.ts`
- Run: `pnpm run build`
