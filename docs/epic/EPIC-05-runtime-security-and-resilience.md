---
id: EPIC-05
title: Runtime Security Hardening, Routing & Code Quality
status: In Progress # Core runtime security controls Done; cleanup backlog US-590 Planned
priority: P0
date: 2026-12-10
---

# EPIC-05: Runtime Security Hardening, Routing & Code Quality

## Business Goal & User Value
Protect shipped web routes and API endpoints against clickjacking, MIME-sniffing, abusive request flooding, automated bot spam, and XSS/CRLF injection while keeping routing, linting, and bundle hygiene maintainable. *(Note: Non-shipping developer workflow governance lives in `docs/epic/README.md`, `AGENTS.md`, and `.agents/rules/`, outside this runtime Epic.)*

## Target Personas
- Public storefront visitors (browser security & safe rendering)
- Site operators & deployment engineers (abuse mitigation & clean builds)

## In Scope
- Shipped HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`) in `next.config.ts`
- Shipped `src/proxy.ts` case-insensitive redirects (`/ceviziq`, `/walnutiq` -> `/CevizIQ`, `ADR-0001`) and bounded fixed-window API rate limiting (`src/lib/rateLimit.ts`)
- Shipped API anti-bot (`website` honeypot, `formLoadedAt` timing threshold) and HTML/header sanitization (`src/lib/contactService.ts`)
- **Planned Cleanup (`US-590`)**: Fix pre-existing `Navbar.tsx` React 19 `useEffect` lint error, remove stale `InstagramFeed` rule references, automate `llms*.txt` generation from `src/data/*`, and evaluate scoping global AdSense loading

## Explicit Out of Scope (Scope-Creep Lock)
- Process/workflow governance documents (`AGENTS.md`, `.agents/rules/`, `docs/adrs/`, `EGM.md`) — owned by `docs/epic/README.md` Handover Hub
- Adding Redis/Upstash infrastructure until multi-instance traffic requires shared rate-limit state beyond platform WAF + single-instance `rateLimit.ts`

## Dependencies, Security & Architectural Guardrails
- **Dependencies**: None (zero extra security dependencies).
- **Guardrails**: All redirects belong in `src/proxy.ts` (`ADR-0001`). Targeted ESLint must pass cleanly on every touched module (`quality-and-security.md`).

## Epic Acceptance Criteria
- [x] Every response emits baseline OWASP security headers and CSP (`next.config.ts`).
- [x] `src/proxy.ts` normalizes legacy/lowercase `/CevizIQ` routes (`308`) and rate-limits `/api/contact` (`5 / 10 min`) and `/api/indexnow` (`10 / 10 min`) with `429` + `Retry-After`.
- [x] Bot submissions (`website` honeypot or `< 2000ms`) never trigger SMTP dispatch.
- [ ] Full repo `pnpm run lint` returns `0` errors after `Navbar.tsx` cleanup (`US-590`).

## User Stories
| Story ID | Title | Status | Priority | File |
| :--- | :--- | :--- | :--- | :--- |
| US-501 | Production HTTP Security Headers & Content Security Policy | Done | P0 | [US-501](./stories/US-501-security-headers-and-csp.md) |
| US-502 | Proxy Route Normalization & Bounded API Rate Limiting | Done | P0 | [US-502](./stories/US-502-proxy-redirects-and-api-rate-limiting.md) |
| US-503 | Contact Honeypot, Timing Challenge & Output Escaping | Done | P0 | [US-503](./stories/US-503-api-anti-bot-and-input-sanitization.md) |
| US-590 | Pre-Existing Lint Cleanup, Automated `llms*.txt` & Rule Sync | Planned | P2 | [US-590](./stories/US-590-lint-and-rule-drift-cleanup.md) |
