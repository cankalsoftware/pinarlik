---
id: US-190
epic: EPIC-01
title: Live Instagram Graph API Sync & Image Localization
status: Done
priority: P2
date: 2026-12-11
---

# US-190: Live Instagram Graph API Sync & Image Localization

## User Story
**As a** farm owner posting harvest photos on `@pinarlik_dogal_gida_urunleri`,  
**I want** new Instagram posts to appear automatically on `/galeri` and the homepage feed via an official integration,  
**So that** the website reflects current seasonal posts without manual TypeScript edits or fragile HTML scraping.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** `INSTAGRAM_ACCESS_TOKEN` (`EAA...` System-User / Graph token or `IG...` Instagram Login token) and `NEXT_PUBLIC_INSTAGRAM_HANDLE=pinarlik_dogal_gida_urunleri` are provisioned server-side, **When** `GET /api/instagram` executes, **Then** `src/lib/instagramService.ts` fetches live media via Bearer auth with a 15-minute server cache, 60-second refresh cooldown (`?refresh=1`), and zero token leakage.
- [x] **Given** Meta returns `IMAGE`, `CAROUSEL_ALBUM`, or `VIDEO` items hosted on `cdninstagram.com` or `fbcdn.net`, **When** posts render in Next.js `<Image>`, **Then** `VIDEO` nodes use `thumbnail_url` safely, `next.config.ts` allows `*.cdninstagram.com` & `*.fbcdn.net`, and unconfigured/error states fall back cleanly to `INSTAGRAM_POSTS`.

## Not Included (Scope Guardrail)
- Unauthenticated HTML scraping, headless browser bots, or Instagram login credentials in `.env`
- Webhooks or posting/moderating comments from `pinarlik.com`

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/lib/instagramService.ts`, `src/app/api/instagram/route.ts`, `next.config.ts` (`images.remotePatterns` & CSP `img-src`), `src/hooks/useInstagramFeed.ts`, `src/components/InstagramFeed.tsx`, `.env.example`, `docs/instagram_link_setup.md`
- **Contracts / ADRs**: `src/lib/EGM.md`, `src/app/api/instagram/EGM.md`, `src/components/EGM.md`

## Verification
- Targeted ESLint passes (`0` errors); `pnpm run build` passes cleanly; HTTP smoke check verifies fallback JSON (`source: "fallback"`) when placeholder token is set without leaking `.env.local` tokens.
