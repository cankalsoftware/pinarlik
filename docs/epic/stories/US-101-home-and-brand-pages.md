---
id: US-101
epic: EPIC-01
title: Home Hero, Story & Harvest Timeline Pages
status: Done
priority: P0
date: 2026-12-10
---

# US-101: Home Hero, Story & Harvest Timeline Pages

## User Story
**As a** natural food buyer visiting `pinarlik.com`,  
**I want** to inspect Pınarlık's family farm story, yearly harvest calendar, and featured products,  
**So that** I understand how each crop is grown in Tavas/Denizli and trust product quality before calling to order.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** a visitor opens `/`, **When** the page loads, **Then** they see the farm hero, quality trust pillars, featured walnut highlights, harvest calendar teaser, and general FAQ.
- [x] **Given** a visitor navigates to `/hakkimizda` or `/zaman-cizelgesi`, **When** each route renders, **Then** Turkish storytelling, drip-irrigation/natural-drying practices, and all 6 annual harvest stages load cleanly without fixed prices.

## Not Included (Scope Guardrail)
- Dynamic blog or CMS-edited articles
- Automated refactoring of `src/app/page.tsx` flagship cards unless approved

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/app/page.tsx`, `src/app/hakkimizda/page.tsx`, `src/app/zaman-cizelgesi/page.tsx`, `src/data/timeline.ts`, `src/data/faq.ts`, `src/data/site.ts`
- **Contracts / ADRs**: `src/app/EGM.md`, `src/data/EGM.md`

## Verification
- `pnpm run build` renders `/`, `/hakkimizda`, and `/zaman-cizelgesi` statically with HTTP `200`.
