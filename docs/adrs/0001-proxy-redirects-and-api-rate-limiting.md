---
id: ADR-0001
title: Next.js 16 Proxy Redirects, Security Headers, and API Rate Limiting
status: Accepted
date: 2026-12-10
applies_to:
  - src/proxy.ts
  - next.config.ts
  - src/lib/rateLimit.ts
supersedes: null
---

# ADR-0001: Next.js 16 Proxy Redirects, Security Headers, and API Rate Limiting

## Context
This application runs on Next.js 16 App Router (`next@16.3.8`), where request interception uses the `src/proxy.ts` convention (`export function proxy(...)`). Mixing route redirects into `next.config.ts` risks redirect loops with canonical `/CevizIQ` routing, while public write endpoints (`/api/contact`, `/api/indexnow`) require per-IP abuse throttling and HTTP responses need baseline hardening headers (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`).

## Decision
1. All canonical case-normalization and legacy slug redirects (`/ceviziq`, `/cevizIQ`, `/walnutIQ`, `/walnutiq` → `/CevizIQ` with HTTP `308`) live strictly in `src/proxy.ts`.
2. Per-IP `POST` rate limiting for `/api/contact` (`5` requests / `10 min`) and `/api/indexnow` (`10` requests / `15 min`) is enforced in `src/proxy.ts` via the dependency-free `src/lib/rateLimit.ts` module (`MAX_BUCKETS = 2000`).
3. `next.config.ts` is reserved strictly for `images.remotePatterns` and global security response `headers()` on `/(.*)`.

## Consequences
- **Positive**: Clear separation between routing/throttling (`src/proxy.ts`) and build/header configuration (`next.config.ts`); zero external Redis or third-party middleware dependencies required.
- **Trade-offs**: In-memory rate-limit buckets in `src/lib/rateLimit.ts` are per-instance; multi-region horizontal scaling would later justify a distributed store in a superseding ADR.

## Agent Guardrails (Non-Negotiable)
- **MUST NOT**: Add a `redirects()` block to `next.config.ts` or create a competing root middleware file alongside `src/proxy.ts`.
- **MUST**: Preserve exact canonical casing `/CevizIQ` and HTTP `308` permanent redirect status in `src/proxy.ts` (never introduce a lowercase `/ceviziq` page).
- **MUST**: Keep `src/lib/rateLimit.ts` pure and runtime-agnostic (zero `node:*` built-ins) with bounded bucket cleanup so it works cleanly in Proxy/Edge execution.
- **MUST NOT**: Remove security headers from `next.config.ts` or weaken CSP (`object-src 'none'`, `frame-ancestors 'self'`, `base-uri 'self'`, `form-action 'self'`) when adding third-party scripts; only add verified exact origins.

## Verification
- `pnpm exec eslint next.config.ts src/proxy.ts src/lib/rateLimit.ts`
- `pnpm run build`
- Runtime HTTP check confirming `308 -> /CevizIQ` on `/ceviziq`, security headers on `GET /`, and HTTP `429` + `Retry-After` on rate-limit overflow.
