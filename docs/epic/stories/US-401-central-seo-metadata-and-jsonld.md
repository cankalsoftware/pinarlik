---
id: US-401
epic: EPIC-04
title: Centralized Page Metadata & Schema.org JSON-LD Graph
status: Done
priority: P0
date: 2026-12-10
---

# US-401: Centralized Page Metadata & Schema.org JSON-LD Graph

## User Story
**As an** organic buyer searching Google or asking an AI assistant about Turkish walnuts,  
**I want** every page of `pinarlik.com` to expose accurate canonical metadata, OpenGraph images, and Schema.org structured data,  
**So that** search engines and answer engines present trustworthy product, location, and CevizIQ facts.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** any public page builds, **When** metadata renders, **Then** `buildPageMetadata` generates canonical URLs, `tr_TR` OpenGraph cards, and Twitter summaries.
- [x] **Given** crawlers inspect structured data, **When** `JsonLd` and page schemas emit JSON-LD, **Then** valid `Organization`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `FAQPage`, `Product`, and `SoftwareApplication` entities validate cleanly.

## Not Included (Scope Guardrail)
- Unverified aggregate review stars or fabricated price offers

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/lib/seo.ts`, `src/components/JsonLd.tsx`, page metadata exports across `src/app/**/page.tsx`
- **Contracts / ADRs**: `src/lib/EGM.md`, `src/components/EGM.md`, `.agents/rules/seo-and-geo.md`

## Verification
- `pnpm run build` outputs valid canonical metadata and JSON-LD scripts on all public routes.
