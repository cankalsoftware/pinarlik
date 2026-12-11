---
id: US-403
epic: EPIC-04
title: IndexNow Admin Hardening, Origin Validation & Sitemap Exclusion
status: Done
priority: P1
date: 2026-12-10
---

# US-403: IndexNow Admin Hardening, Origin Validation & Sitemap Exclusion

## User Story
**As a** site maintainer running deployment notifications,  
**I want** `/indexnow` hidden from search crawlers (`noindex`), excluded from `sitemap.xml`/`llms.txt`, restricted by `INDEXNOW_ADMIN_TOKEN`, and hardened against spoofed hosts or masked errors,  
**So that** unauthorized visitors cannot abuse IndexNow and operators get honest submission feedback.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** a search bot crawls `/indexnow` or `sitemap.xml`, **When** metadata and sitemaps load, **Then** `/indexnow` emits `robots: { index: false, follow: false }` and does not appear in `SITE_PAGES`, `sitemap.xml`, `INDEXNOW_URLS`, or `public/llms.txt`.
- [x] **Given** `POST /api/indexnow` receives an invalid or missing token, **When** checked by `verifyIndexNowAdminToken`, **Then** it responds fail-closed with `503` (missing config) or `401` (unauthorized).
- [x] **Given** `POST /api/indexnow` receives custom `urls`, **When** `resolveIndexNowUrls` filters items, **Then** only exact `new URL(item).origin === SITE_URL` matches pass; and non-OK upstream responses return an error HTTP status without leaking raw server exceptions.

## Not Included (Scope Guardrail)
- Removing the manual `/indexnow` operator console route entirely

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/lib/seo.ts`, `src/lib/indexnowService.ts`, `src/app/indexnow/page.tsx`, `src/app/api/indexnow/route.ts`, `public/llms.txt`
- **Contracts / ADRs**: `src/lib/EGM.md`, `src/app/indexnow/EGM.md`, `src/app/api/indexnow/EGM.md`, `docs/adrs/0002-security-headers-and-api-hardening.md`

## Verification
- ESLint + HTTP smoke checks confirm `/sitemap.xml` excludes `/indexnow`, `/indexnow` emits `noindex`, and unauthorized `POST /api/indexnow` returns `401`.
