---
id: US-590
epic: EPIC-05
title: Pre-Existing Lint Cleanup, Automated `llms*.txt` & Rule Sync
status: Planned
priority: P2
date: 2026-12-10
---

# US-590: Pre-Existing Lint Cleanup, Automated `llms*.txt` & Rule Sync

## User Story
**As a** handover developer maintaining `pinarlik.com`,  
**I want** the pre-existing `Navbar.tsx` ESLint `useEffect` error fixed, stale `InstagramFeed` rule mentions cleaned up, `public/llms*.txt` kept in sync automatically, and AdSense loading evaluated,  
**So that** full-repo `pnpm run lint` passes with zero errors and content cannot silently drift.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** a developer runs `pnpm run lint` across the entire repo, **When** `Navbar.tsx` closes its mobile drawer on navigation via link clicks and `Escape` key press instead of synchronous `setState` in `useEffect` (and unused icon imports are removed), **Then** `pnpm run lint` returns `0` errors and `0` warnings.
- [ ] **Given** products, FAQs, or CevizIQ copy change in `src/data/*`, **When** static `llms.txt` and `llms-full.txt` routes or generator scripts execute, **Then** feeds update automatically without manual copy-paste drift.
- [ ] **Given** `src/app/layout.tsx` loads AdSense unconditionally, **When** reviewed with the site owner, **Then** either AdSense placement is kept intentionally or scoped away from direct conversion pages to tighten CSP.

## Not Included (Scope Guardrail)
- Installing new runtime dependencies just for static text generation

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/components/Navbar.tsx`, `.agents/rules/quality-and-security.md`, `.agents/rules/lessons-learned.md`, `src/app/layout.tsx`, `public/llms.txt`, `public/llms-full.txt`
- **Contracts / ADRs**: `docs/epic/concepts-brief.md` (`[EGM-07]`, `[EGM-08]`)

## Verification
- Scheduled for follow-up cleanup; verified when full `pnpm run lint` returns exit code `0`.
