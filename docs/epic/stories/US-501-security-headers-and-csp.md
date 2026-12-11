---
id: US-501
epic: EPIC-05
title: Production HTTP Security Headers & Content Security Policy
status: Done
priority: P0
date: 2026-12-10
---

# US-501: Production HTTP Security Headers & Content Security Policy

## User Story
**As a** security-conscious visitor browser,  
**I want** every route on `pinarlik.com` to enforce defensive HTTP headers and CSP policies,  
**So that** clickjacking, MIME-type confusion, unwanted device permissions, and unauthorized script origins are blocked.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** any page or static response is served, **When** headers are inspected, **Then** `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy` are present via `next.config.ts`.

## Not Included (Scope Guardrail)
- URL redirects inside `next.config.ts` (strictly forbidden by `ADR-0001`)

## Technical & Architectural Touchpoints
- **Files / Modules**: `next.config.ts`
- **Contracts / ADRs**: `EGM.md`, `docs/adrs/0002-security-headers-and-api-hardening.md`

## Verification
- `pnpm run build` compiles `headers()` configuration without warnings or route redirect drift.
