# src/app/api

## Overview
Thin Next.js App Router HTTP route handlers under `/api/*`, delegating business rules, external API transport, validation, and sanitization cleanly to service modules in `src/lib/` (`../../lib/EGM.md`).

## Interface
- **`POST /api/contact` (`src/app/api/contact/route.ts`)**: Parses JSON body safely (`400` on malformed JSON) and delegates inquiry or `submissionType: "ceviziq-waitlist"` submissions to `[contactService.ts:processContactSubmission]`, returning `{ success, message }` with HTTP `200`, `400`, `500`, or `503`.
- **`GET` / `POST /api/indexnow` (`src/app/api/indexnow/route.ts`)**:
  - `GET()`: Returns static IndexNow metadata (`[indexnowService.ts:buildIndexNowMetadata]`).
  - `POST(req)`: Verifies `INDEXNOW_ADMIN_TOKEN` (`401`/`503`), delegates `{ urls }` submission to `[indexnowService.ts:submitIndexNowUrls]`, propagates upstream non-OK HTTP statuses (`>= 400` / `502`), and strips raw server exception details on `500`.
- **`GET /api/instagram` (`src/app/api/instagram/route.ts`)**: `force-dynamic` handler parsing optional `?refresh=1` and delegating to `[instagramService.ts:getInstagramFeed]` (`source: "live" | "fallback"`).

## Invariants
- All rate limiting (`POST /api/contact`: `5 / 10 min`; `POST /api/indexnow`: `10 / 15 min`) is enforced upstream in `src/proxy.ts`.
- `/api/contact` never exposes raw Nodemailer internals or silently accepts leads when SMTP is unconfigured (`503`).
- `/api/indexnow` fails closed (`503` if `INDEXNOW_ADMIN_TOKEN` unset, `401` if invalid) and enforces exact `new URL(SITE_URL).origin` URL filtering.
- `/api/instagram` always returns HTTP `200` (`success: true`), setting `Cache-Control: no-store` on `?refresh=1` or `public, s-maxage=300, stale-while-revalidate=900` otherwise.

## Side Effects
- `/api/contact`: Sends outbound SMTP email via Nodemailer (`contactService.ts`) and logs non-PII errors via `console.error`.
- `/api/indexnow`: Issues outbound `POST https://api.indexnow.org/indexnow` requests (`10s` timeout) via `indexnowService.ts`.
- `/api/instagram`: Queries Meta/Instagram Graph API via `Authorization: Bearer` headers (`instagramService.ts`) when configured and updates process cache.

## Verification
- Run: `pnpm exec eslint src/app/api/contact/route.ts src/app/api/indexnow/route.ts src/app/api/instagram/route.ts`
- Run: `pnpm run build`
