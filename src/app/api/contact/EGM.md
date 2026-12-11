# contact

## Overview
Thin Next.js App Router API controller (`POST /api/contact`) for Pınarlık website order and inquiry submissions, delegating validation, sanitized email construction, and SMTP transport to `src/lib/contactService.ts` (`../../lib/EGM.md`).

## Interface
- `[src/app/api/contact/route.ts:POST]`: `POST(request: Request)` — Safely parses the JSON body, delegates standard contact inquiries and `submissionType: "ceviziq-waitlist"` requests to `[contactService.ts:processContactSubmission]`, and returns JSON `{ success, message }` with HTTP `200`, `400`, `500`, or `503`.

## Invariants
- `[src/app/api/contact/route.ts:POST]`: Returns HTTP `400` (`{ success: false }`) immediately on malformed JSON without calling `[contactService.ts:processContactSubmission]`.
- `[src/app/api/contact/route.ts:POST]`: Contains zero direct `nodemailer` imports, template strings, or `process.env` reads; honeypot/timing bot checks, validation, HTML escaping, header sanitization, TLS defaults (`SMTP_TLS_REJECT_UNAUTHORIZED`), and strict SMTP delivery (`503` if unconfigured) are enforced in `[contactService.ts:processContactSubmission]`. Rate-limiting (`5` POST requests / `10 min` per IP) is enforced upstream in `src/proxy.ts`.
- `[src/app/api/contact/route.ts:POST]`: Surfaces `SITE_CONTACT.phoneDisplay` in fallback HTTP `500`/`503` error messages.

## Side Effects
- `[src/app/api/contact/route.ts:POST]`: Delegates to `[contactService.ts:processContactSubmission]` (reads SMTP env vars, sends outbound email when configured, or returns `503` and logs non-PII error messages via `console.error`).

## Verification
- Run: `pnpm exec eslint src/lib/contactService.ts src/app/api/contact/route.ts`
- Run: `pnpm run build`
