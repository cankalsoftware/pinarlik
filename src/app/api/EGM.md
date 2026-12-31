# src/app/api

## Overview
Thin Next.js App Router HTTP route handlers under `/api/*`, delegating business rules, external API transport, validation, and sanitization cleanly to service modules in `src/lib/` (`../../lib/EGM.md`).

## Interface
- **`POST /api/contact` (`src/app/api/contact/route.ts`)**: Enforces an explicit **`16 KB`** body-size cap (`413` on overflow via `Content-Length` and UTF-8 byte length) prior to `JSON.parse` (`400` on malformed JSON), delegating inquiry or `submissionType: "ceviziq-waitlist"` submissions to `[contactService.ts:processContactSubmission]` and returning `{ success, message }` with HTTP `200`, `400`, `413`, `500`, or `503`.
- **`GET` / `POST /api/indexnow` (`src/app/api/indexnow/route.ts`)**:
  - `GET()`: Returns static IndexNow metadata (`[indexnowService.ts:buildIndexNowMetadata]`).
  - `POST(req)`: Verifies `INDEXNOW_ADMIN_TOKEN` (`401`/`503`), enforces an explicit **`32 KB`** body-size cap (`413` on overflow), returns **`400`** on non-empty malformed JSON, delegates `{ urls }` submission to `[indexnowService.ts:submitIndexNowUrls]` (exact origin, deduplicated, capped at `50` URLs), propagates upstream non-OK HTTP statuses (`>= 400` / `502`), and strips raw server exception details on `500`.
- **`GET /api/instagram` (`src/app/api/instagram/route.ts`)**: `force-dynamic` handler delegating to `[instagramService.ts:getInstagramFeed]` (`source: "live" | "fallback"`), relying strictly on the 15-minute server cache and 60-second failure backoff (no `?refresh=1` bypass).
- **`POST /api/analytics/collect` (`src/app/api/analytics/collect/route.ts`)**: Dual-mode zero-PII collector (`2 KB` cap, origin check, bot-UA drop, zero-IP burst limiter). Writes `analytics_daily_element_counts` for all visitors (`mode: "aggregate"` and `"consented"` unless `skipAggregate`) and writes `analytics_events` strictly in `"consented"` mode; returns `204` (`private, no-store`).

## Invariants
- Rate limiting (`POST /api/contact`: `5 / 10 min`; `POST /api/indexnow`: `10 / 15 min`) is enforced upstream in `src/proxy.ts`.
- `/api/contact` never exposes raw Nodemailer internals, scrubs email/phone strings from logged SMTP error messages (`redactPiiFromErrorMessage`), and fails closed (`503`) when SMTP is unconfigured.
- `/api/indexnow` fails closed (`503` if `INDEXNOW_ADMIN_TOKEN` unset, `401` if invalid), enforces exact `new URL(SITE_URL).origin` filtering (deduplicated, `<= 50` URLs), and logs `error.message` only (not raw error objects).
- `/api/instagram` always returns HTTP `200` (`success: true`) with `Cache-Control: public, s-maxage=300, stale-while-revalidate=900`.

## Side Effects
- `/api/contact`: Sends outbound SMTP email via Nodemailer (`contactService.ts`) and logs PII-redacted non-PII errors via `console.error`.
- `/api/indexnow`: Issues outbound `POST https://api.indexnow.org/indexnow` requests (`10s` timeout) via `indexnowService.ts` and logs `error.message` only on failure.
- `/api/instagram`: Queries Meta/Instagram Graph API (`graph.facebook.com` / `graph.instagram.com`) via `Authorization: Bearer` headers (`instagramService.ts`) when configured and updates process cache.

## Verification
- Run: `pnpm exec eslint src/app/api/contact/route.ts src/app/api/indexnow/route.ts src/app/api/instagram/route.ts`
- Run: `pnpm run build`
