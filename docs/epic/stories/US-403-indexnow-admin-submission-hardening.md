---
id: US-403
epic: EPIC-04
title: Automated Post-Deploy IndexNow Push & API Origin Hardening
status: Done
priority: P1
date: 2026-12-11
---

# US-403: Automated Post-Deploy IndexNow Push & API Origin Hardening

## User Story
**As a** site maintainer deploying `pinarlik.com` on Vercel,  
**I want** IndexNow submissions to run automatically on every production deploy without exposing any public `/indexnow` web page, while keeping `/api/indexnow` admin-protected and origin-hardened,  
**So that** search engines are notified automatically on every release and zero operator surfaces are exposed to visitors.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** a visitor or crawler requests `/indexnow`, **When** routing runs, **Then** `/indexnow` returns `404` (`src/app/indexnow/` and `IndexNowClient.tsx` removed) and is absent from `SITE_PAGES`, `sitemap.xml`, `INDEXNOW_URLS`, and `public/llms.txt`.
- [x] **Given** Vercel runs a production build (`VERCEL=1` and `VERCEL_ENV=production`), **When** `postbuild` executes `scripts/submit-indexnow.mjs`, **Then** canonical sitemap URLs are posted to `https://api.indexnow.org/indexnow` without blocking the build on transient network errors (and skipped automatically in local/preview builds).
- [x] **Given** `POST /api/indexnow` receives programmatic requests, **When** checked by `verifyIndexNowAdminToken` and `resolveIndexNowUrls`, **Then** it fails closed (`503`/`401`), enforces exact `new URL(item).origin === SITE_URL`, and avoids leaking raw server exceptions.

## Not Included (Scope Guardrail)
- Public or operator browser UI under `/indexnow`

## Technical & Architectural Touchpoints
- **Files / Modules**: `scripts/submit-indexnow.mjs`, `package.json`, `src/lib/seo.ts`, `src/lib/indexnowService.ts`, `src/app/api/indexnow/route.ts`, `public/llms.txt`
- **Contracts / ADRs**: `src/lib/EGM.md`, `src/app/api/indexnow/EGM.md`, `docs/adrs/0002-security-headers-and-api-hardening.md`

## Verification
- Build clears `.next` and generates `17` static pages without `/indexnow`; `pnpm run indexnow:dry-run` lists all 7 canonical URLs; HTTP smoke checks confirm `GET /indexnow` returns `404` and unauthorized `POST /api/indexnow` returns `401`.
