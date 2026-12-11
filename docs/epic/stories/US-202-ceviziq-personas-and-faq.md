---
id: US-202
epic: EPIC-02
title: CevizIQ Grower Personas Card & Domain FAQ
status: Done
priority: P0
date: 2026-12-10
---

# US-202: CevizIQ Grower Personas Card & Domain FAQ

## User Story
**As a** beginner grower, experienced orchard manager, or wholesale buyer,  
**I want** to see a clear *"CevizIQ kimler için uygundur?"* card and orchard FAQ on `/CevizIQ`,  
**So that** I immediately know whether the app fits my experience level and walnut variety (`Chandler`, `Hartley`, `Tulare`, `Serr`).

## Acceptance Criteria (Given / When / Then)
- [x] **Given** a visitor reaches the FAQ section (`#kimler-icin`), **When** the first FAQ card renders, **Then** all 3 personas (`Başlangıç Seviyesi Yetiştirici`, `Deneyimli Bahçe Sahibi`, `Ceviz Toptancısı & Alıcı`) appear cleanly without visual clutter.
- [x] **Given** search engines crawl `/CevizIQ`, **When** JSON-LD loads, **Then** `FAQPage` includes both `CEVIZIQ_WHO_IS_IT_FOR_FAQ` and `CEVIZIQ_FAQ`.

## Not Included (Scope Guardrail)
- Interactive persona quiz or user account onboarding flow

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/components/ceviziq/CevizIQFaqAndCta.tsx`, `src/data/cevizIQ.ts`, `src/app/CevizIQ/page.tsx`
- **Contracts / ADRs**: `src/components/ceviziq/EGM.md`, `src/data/EGM.md`

## Verification
- Verified rendered `#kimler-icin` card and valid `FAQPage` JSON-LD output in `pnpm run build`.
