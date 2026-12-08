# contact

## Overview
Next.js App Router API route handler (`POST /api/contact`) for Pınarlık website order and inquiry submissions, validating required fields and dispatching notification emails via Nodemailer when SMTP credentials are configured.

## Interface
- `[src/app/api/contact/route.ts:POST]`: `POST(request: Request)` — Parses JSON body (`fullName`, `phone`, `email`, `productInterest`, `message`) and returns JSON `{ success, message }`.

## Invariants
- `[src/app/api/contact/route.ts:POST]`: Requires truthy `fullName`, `phone`, and `message`; otherwise returns HTTP `400` with `success: false`.
- `[src/app/api/contact/route.ts:POST]`: Attempts SMTP delivery only when `SMTP_HOST`, `SMTP_USER`, and `SMTP_PASS` are set and `SMTP_PASS` does not contain placeholder strings (`BURAYA_SIFRENIZI_YAZINIZ` or `your_smtp_password_here`); otherwise falls back to console logging and still returns HTTP `200` (`success: true`).
- `[src/app/api/contact/route.ts:POST]`: Parses `SMTP_PORT` with default `587`, enables `secure: true` only when `SMTP_PORT === 465`, sets `tls.rejectUnauthorized: false`, and defaults `CONTACT_RECEIVER_EMAIL` to the public business address `bilgi@pinarlik.com`.
- `[src/app/api/contact/route.ts:POST]`: Catches `transporter.sendMail` errors internally (logging and still returning HTTP `200`), while returning HTTP `500` on outer request/JSON errors.

## Side Effects
- `[src/app/api/contact/route.ts:POST]`: Reads `process.env` (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL`).
- `[src/app/api/contact/route.ts:POST]`: Sends outbound SMTP email via `nodemailer.createTransport(...).sendMail(...)` when valid SMTP config is present.
- `[src/app/api/contact/route.ts:POST]`: Logs submission data (when SMTP is unconfigured) or errors to stdout/stderr (`console.log`, `console.error`).

## Verification
- Run: `pnpm exec eslint src/app/api/contact/route.ts`
- Run: `pnpm run build`
