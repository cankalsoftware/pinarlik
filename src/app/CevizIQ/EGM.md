# CevizIQ Page

## Overview
Next.js App Router page for the `/CevizIQ` route showcasing the CevizIQ mobile application (AI walnut yield counting, ground scanner, 12-month care calendar, smart orchard sensors, offline mode, and grower-to-wholesaler marketplace) with rich JSON-LD structured data and interactive showcase integration.

## Interface
- `[page.tsx:metadata]`: Exported `Metadata` object generated via `buildPageMetadata` for `/CevizIQ`.
- `[page.tsx:CevizIQPage]`: Default-exported React Server Component rendering five JSON-LD `<script type="application/ld+json">` blocks (`SoftwareApplication`, `WebPage`, `BreadcrumbList`, `FAQPage`, `HowTo`), hero preview, `<CevizIQShowcase />`, feature grid (`FEATURES`), 4-step workflow (`WORKFLOW_STEPS`), role cards, privacy strip, FAQ (`USER_PERSONAS`, `CEVIZIQ_FAQ`), and CTA banner.
- Subdirectories: None

## Invariants
- `[page.tsx:metadata]` and `[page.tsx:CevizIQPage]` must preserve the exact `/CevizIQ` route casing and canonical path.
- `[page.tsx:CevizIQPage]` must keep `softwareSchema.featureList` and `softwareSchema.screenshot` synchronized with `[page.tsx:FEATURES]` and `CEVIZIQ_SCREENS` (`@/data/cevizIQ`), and link `publisher`/`author`/`mainEntityId` to `${SITE_URL}/#organization` and `${SITE_URL}/CevizIQ#software`.

## Side Effects
- None

## Verification
- Run: `pnpm exec eslint src/app/CevizIQ/page.tsx`
- Run: `pnpm run build`
