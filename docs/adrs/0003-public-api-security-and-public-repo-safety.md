---
id: ADR-0003
title: Public API Security Gates and Public-Repository Safety
status: Accepted
date: 2026-12-10
applies_to:
  - src/app/api/
  - src/lib/contactService.ts
  - src/lib/indexnowService.ts
  - src/components/ContactForm.tsx
  - public/
  - docs/
supersedes: null
---

# ADR-0003: Public API Security Gates and Public-Repository Safety

## Context
The repository is public and ships `pinarlik.com` with public contact/IndexNow endpoints, SEO/GEO knowledge feeds (`public/llms*.txt`, JSON-LD), and customer-facing Turkish copy for both Pınarlık products and the CevizIQ mobile application showcase (`/CevizIQ`). Both automated endpoint abuse and accidental leakage of credentials, private portals, or internal engineering terms would compromise security or brand posture.

## Decision
1. **IndexNow Write Authorization (`[OWASP-01]`)**: `POST /api/indexnow` verifies `INDEXNOW_ADMIN_TOKEN` via constant-time SHA-256 `timingSafeEqual` comparison (`x-indexnow-token` or `Authorization: Bearer`), failing closed (`503` if unconfigured, `401` if invalid/missing); the manual `/indexnow` web page (`IndexNowClient`) has been removed (`404`), and automatic `postbuild` (`scripts/submit-indexnow.mjs`) keeps search engines updated on production deploys.
2. **Contact Form Safety (`[OWASP-03]` & `[STD-01]`)**: `contactService.ts` filters automated bots via an off-screen `website` honeypot (absorbed without SMTP/logging) and `formLoadedAt` minimum submit delay (`2000ms`), enforces field length limits, HTML-escapes all user fields, strips CR/LF headers, always enforces SMTP TLS certificate verification (`tls: { rejectUnauthorized: true }`, `secure: true` on port `465`, `requireTLS: true` on non-`465` ports) with no environment-variable bypass, and avoids PII in fallback logs.
3. **Public-Repo & Brand Boundaries**: Private backend portals, secrets (`.env*`, SMTP credentials, tokens), local workstation paths/usernames, and banned technical jargon (`IoT`, `offline-first`, `GDPR`, `SQLite`, `Tuya`, abbreviated `YZ`/`AR`/`B2B`) must never enter customer-facing Turkish pages under `src/` or `public/` — **except** `UK GDPR` / `PECR` strictly on `/privacy-policy` (`src/app/privacy-policy/page.tsx`) and the UK-region view of `src/components/CookieConsentBanner.tsx`, and technical/legal terms in open book-companion docs under `docs/security/` and `docs/egm-reports/`.

## Consequences
- **Positive**: Protects third-party SMTP and IndexNow quotas against unauthenticated or scripted abuse and preserves customer-safe Turkish copy across a public Git history.
- **Trade-offs**: Production operators must configure `INDEXNOW_ADMIN_TOKEN` in hosting environment variables before triggering `POST /api/indexnow`.

## Agent Guardrails (Non-Negotiable)
- **MUST**: Fail closed on `POST /api/indexnow` if `INDEXNOW_ADMIN_TOKEN` is missing or mismatched; keep the manual `/indexnow` web page removed (`404`).
- **MUST**: Keep `escapeHtml`, `sanitizeHeaderValue`, length validation, and `checkContactBotSignals` active on `POST /api/contact`; **MUST NOT** log customer contact PII (`fullName`, `phone`, `email`, `message`) or SMTP credentials.
- **MUST**: Always enforce TLS certificate verification in SMTP transport (`tls: { rejectUnauthorized: true }`, `secure: true` on port `465`, `requireTLS: true` on non-`465` ports) with no environment-variable bypass.
- **MUST NOT**: Commit secrets, real local filesystem paths/usernames, private portal URLs, fixed product retail prices, or banned technical jargon into customer-facing Turkish pages (carve-out: `UK GDPR` / `PECR` on `/privacy-policy` & UK `CookieConsentBanner.tsx`, and technical/legal terms in open `docs/security/` & `docs/egm-reports/`).

## Verification
- Targeted ESLint + `pnpm run build`.
- Hygiene scans returning `0` matches across `src/`, `public/`, `AGENTS.md`, `EGM.md`, `.agents/`, and `docs/`.
- Local runtime HTTP check confirming `401` on unauthorized `POST /api/indexnow`, `200` silent absorption on populated `website` honeypot, and `400` on `< 2000ms` `formLoadedAt`.
