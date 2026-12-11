---
id: EPIC-04
title: Search, AI Answer Engine (AEO/GEO) & Hardened IndexNow
status: Done
priority: P1
date: 2026-12-10
---

# EPIC-04: Search, AI Answer Engine (AEO/GEO) & Hardened IndexNow

## Business Goal & User Value
Maximize organic discovery across traditional search engines and AI answer engines using centralized metadata, Schema.org JSON-LD graphs, dynamic `sitemap.xml`/`robots.txt`, curated `llms*.txt` feeds, and an operator-protected IndexNow trigger.

## Target Personas
- Organic buyers searching Google/Bing/Yandex or querying AI assistants for Turkish natural walnuts and orchard tools
- Site maintainer notifying search engines after deployments

## In Scope
- Centralized `src/lib/seo.ts` (7 canonical public pages in `SITE_PAGES`, `buildPageMetadata`, Schema.org builders) and root `Organization` + `LocalBusiness` + `WebSite` graph (`src/components/JsonLd.tsx`)
- Dynamic `sitemap.ts` and `robots.ts`, plus `public/llms.txt`, `public/llms-full.txt`, and public IndexNow verification `.txt` key file
- Automated Vercel production `postbuild` IndexNow push (`scripts/submit-indexnow.mjs`) reading canonical URLs from the built `sitemap.xml`, plus hardened programmatic `/api/indexnow` (`INDEXNOW_ADMIN_TOKEN` constant-time SHA-256 auth, strict `URL.origin` validation, upstream error propagation, sanitized `500` payload). Public `/indexnow` UI route removed.

## Explicit Out of Scope (Scope-Creep Lock)
- Manual public `/indexnow` UI page or exposing operator endpoints in `SITE_PAGES`, `sitemap.xml`, `INDEXNOW_URLS`, or `public/llms.txt`
- Automated `prebuild` script generation of `public/llms*.txt` (tracked separately under `US-590`)

## Dependencies, Security & Architectural Guardrails
- **Dependencies**: `INDEXNOW_ADMIN_TOKEN` configured in environment for `POST /api/indexnow`; `INDEXNOW_KEY` published at root `.txt` path.
- **Guardrails**: Fail-closed `503` if `INDEXNOW_ADMIN_TOKEN` is unset; `401` on invalid token; strict `new URL(item).origin === SITE_URL` filter in `resolveIndexNowUrls`.

## Epic Acceptance Criteria
- [x] Every public page renders unique canonical metadata, OpenGraph tags, and structured Schema.org JSON-LD.
- [x] `sitemap.xml` and `llms.txt` list only the 7 canonical public routes (`/indexnow` UI page removed cleanly).
- [x] Vercel production deploys automatically submit sitemap URLs via `scripts/submit-indexnow.mjs` (`postbuild`), and programmatic `POST /api/indexnow` enforces `INDEXNOW_ADMIN_TOKEN` and exact origin URLs.

## User Stories
| Story ID | Title | Status | Priority | File |
| :--- | :--- | :--- | :--- | :--- |
| US-401 | Centralized Page Metadata & Schema.org JSON-LD Graph | Done | P0 | [US-401](./stories/US-401-central-seo-metadata-and-jsonld.md) |
| US-402 | Sitemap, Robots & Curated AI Discovery Feeds (`llms*.txt`) | Done | P1 | [US-402](./stories/US-402-sitemap-robots-and-llms-feeds.md) |
| US-403 | IndexNow Admin Hardening, Origin Validation & Sitemap Exclusion | Done | P1 | [US-403](./stories/US-403-indexnow-admin-submission-hardening.md) |
