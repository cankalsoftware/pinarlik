---
id: US-103
epic: EPIC-01
title: Farm Gallery & Curated Instagram Highlight Grid
status: Done
priority: P1
date: 2026-12-10
---

# US-103: Farm Gallery & Curated Instagram Highlight Grid

## User Story
**As a** visitor exploring Pınarlık's farm authenticity,  
**I want** to browse orchard, harvest, and product photos in a filterable gallery and jump to Pınarlık's official Instagram profile,  
**So that** I can verify real seasonal farm production.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** a visitor opens `/galeri` or scrolls the homepage Instagram strip, **When** photos render, **Then** curated orchard photography displays from `public/images/` and links externally to `https://www.instagram.com/pinarlik_dogal_gida_urunleri/`.
- [x] **Given** a category filter (`Bahçe & Hasat`, `Ürünlerimiz`, `Doğal Kurutma`) is clicked, **When** the grid updates, **Then** matching gallery photos and lightbox zoom work as expected.

## Not Included (Scope Guardrail)
- Live unauthenticated HTML scraping of Instagram (tracked via official Graph API in `US-190`)

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/app/galeri/page.tsx`, `src/components/GalleryClient.tsx`, `src/components/InstagramFeed.tsx`, `src/hooks/useInstagramFeed.ts`, `src/data/instagram.ts`, `src/app/api/instagram/route.ts`
- **Contracts / ADRs**: `src/app/galeri/EGM.md`, `src/components/EGM.md`, `src/app/api/instagram/EGM.md`

## Verification
- `pnpm run build` renders `/galeri` cleanly with valid local image paths.
