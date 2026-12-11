---
id: US-201
epic: EPIC-02
title: CevizIQ Hero, Capabilities & 6-Screen Interactive Showcase
status: Done
priority: P0
date: 2026-12-10
---

# US-201: CevizIQ Hero, Capabilities & 6-Screen Interactive Showcase

## User Story
**As a** walnut grower or agricultural buyer visiting `/CevizIQ`,  
**I want** to explore CevizIQ's orchard management capabilities, 4-step workflow, and 6 Turkish phone interface screenshots,  
**So that** I can evaluate how camera yield counting, 12-month care calendars, sensors, and orchard marketplace tools work in the field.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** a visitor opens `/CevizIQ`, **When** they interact with `CevizIQShowcase`, **Then** they can switch across all 6 Turkish screen previews and open the high-resolution zoom view.
- [x] **Given** the page renders publicly, **When** copy is audited, **Then** zero internal technical acronyms (`SQLite`, `Tuya`, `YZ`, `AR`, `B2B`, `IoT`, `offline-first`, `GDPR`), English parentheticals, or private portal URLs appear.

## Not Included (Scope Guardrail)
- Live interactive mobile app emulator or private grower portal links

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/app/CevizIQ/page.tsx`, `src/components/CevizIQShowcase.tsx`, `src/components/ceviziq/CevizIQHero.tsx`, `src/components/ceviziq/CevizIQFeaturesSection.tsx`, `src/components/ceviziq/CevizIQAudiencesSection.tsx`, `src/data/cevizIQ.ts`
- **Contracts / ADRs**: `src/app/CevizIQ/EGM.md`, `src/components/ceviziq/EGM.md`, `.agents/rules/brand-and-copy.md`

## Verification
- Targeted ESLint passes and `/CevizIQ` renders statically with `0` banned copy tokens.
