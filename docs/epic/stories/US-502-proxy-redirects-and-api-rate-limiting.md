---
id: US-502
epic: EPIC-05
title: Proxy Route Normalization & Bounded API Rate Limiting
status: Done
priority: P0
date: 2026-12-10
---

# US-502: Proxy Route Normalization & Bounded API Rate Limiting

## User Story
**As a** site operator protecting SMTP and IndexNow quotas,  
**I want** legacy/lowercase `/CevizIQ` aliases redirected via `src/proxy.ts` (`308`) and public POST APIs bounded by rate limits (`429` + `Retry-After`),  
**So that** canonical URLs stay unified and abusive bursts are throttled in-process.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** a request arrives for `/ceviziq`, `/cevizIQ`, `/walnutIQ`, or `/walnutiq`, **When** `src/proxy.ts` runs, **Then** it permanently redirects (`308`) to `/CevizIQ` with preserved search parameters.
- [x] **Given** repeated `POST /api/contact` (`> 5 / 10 min`) or `POST /api/indexnow` (`> 10 / 10 min`) traffic from one client IP, **When** limits trip in `src/lib/rateLimit.ts`, **Then** `src/proxy.ts` returns HTTP `429` with `Retry-After`.

## Not Included (Scope Guardrail)
- External Redis/Upstash cluster dependency unless multi-instance scaling demands shared counters (`[EGM-06]`)

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/proxy.ts`, `src/lib/rateLimit.ts`
- **Contracts / ADRs**: `src/EGM.md`, `src/lib/EGM.md`, `docs/adrs/0001-proxy-route-normalization.md`, `docs/adrs/0002-security-headers-and-api-hardening.md`

## Verification
- Built application preserves `proxy` routing conventions cleanly per Next.js 16.
