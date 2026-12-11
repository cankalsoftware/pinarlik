---
id: US-190
epic: EPIC-01
title: Live Instagram Graph API Sync & Image Localization
status: Planned
priority: P2
date: 2026-12-10
---

# US-190: Live Instagram Graph API Sync & Image Localization

## User Story
**As a** farm owner posting harvest photos on `@pinarlik_dogal_gida_urunleri`,  
**I want** new Instagram posts to appear automatically on `/galeri` and the homepage feed via an official integration,  
**So that** the website reflects current seasonal posts without manual TypeScript edits or fragile HTML scraping.

## Acceptance Criteria (Given / When / Then)
- [ ] **Given** an official Meta Business Graph API token and `NEXT_PUBLIC_INSTAGRAM_HANDLE=pinarlik_dogal_gida_urunleri` are provisioned, **When** the scheduled sync/build job runs, **Then** the latest public media items and permalinks update cleanly without exposing tokens in client code.
- [ ] **Given** Graph API CDN image URLs (`scontent-*`) expire over time, **When** the sync runs or CSP rules apply, **Then** media is either localized into static assets or served through an explicit cacheable server snapshot (removing static/fake date labels).

## Not Included (Scope Guardrail)
- Unauthenticated HTML scraping, headless browser bots, or Instagram login credentials in `.env`
- Posting or moderating comments from `pinarlik.com`

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/app/api/instagram/route.ts`, `src/data/instagram.ts`, `src/hooks/useInstagramFeed.ts`, `src/components/GalleryClient.tsx`, `next.config.ts` (`images` & CSP `img-src`)
- **Contracts / ADRs**: Needs new ADR covering Graph API token storage and media caching before implementation

## Verification
- Verified Graph API sync populates live media while `pnpm run build` and CSP checks pass with zero secrets committed.
