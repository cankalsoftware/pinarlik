---
id: US-402
epic: EPIC-04
title: Sitemap, Robots & Curated AI Discovery Feeds (`llms*.txt`)
status: Done
priority: P1
date: 2026-12-10
---

# US-402: Sitemap, Robots & Curated AI Discovery Feeds (`llms*.txt`)

## User Story
**As a** search engine crawler or AI research assistant,  
**I want** an up-to-date `sitemap.xml`, `robots.txt`, `llms.txt`, and `llms-full.txt`,  
**So that** all public Pınarlık pages and products are indexed consistently without internal/operator noise.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** `GET /sitemap.xml` is requested, **When** `src/app/sitemap.ts` executes, **Then** it lists strictly the 7 canonical public routes in `SITE_PAGES` (excluding `/indexnow`).
- [x] **Given** crawlers read `public/llms.txt` and `public/llms-full.txt`, **When** parsed, **Then** product catalog summaries, contact lines, and official Instagram links match `src/data/*`.

## Not Included (Scope Guardrail)
- Build-time auto-generation script for `public/llms*.txt` (tracked under `US-590`)

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/app/sitemap.ts`, `src/app/robots.ts`, `src/lib/seo.ts`, `public/llms.txt`, `public/llms-full.txt`
- **Contracts / ADRs**: `src/app/EGM.md`, `src/lib/EGM.md`, `.agents/rules/seo-and-geo.md`

## Verification
- HTTP check confirms `GET /sitemap.xml` returns `200`, includes `/CevizIQ` and public routes, and excludes `/indexnow`.
