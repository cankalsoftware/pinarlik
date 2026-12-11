# CevizIQ Page

## Overview
Next.js App Router page for the `/CevizIQ` route composing the CevizIQ mobile application showcase with rich JSON-LD structured data, interactive Turkish GUI preview (`CevizIQShowcase`), and modular Server-Component sections under `src/components/ceviziq/`.

## Interface
- `[page.tsx:metadata]`: Exported `Metadata` object generated via `buildPageMetadata` for `/CevizIQ`.
- `[page.tsx:CevizIQPage]`: Default-exported React Server Component rendering five JSON-LD `<script type="application/ld+json">` blocks (`SoftwareApplication` without premature `softwareVersion` while in development, `WebPage`, `BreadcrumbList`, `FAQPage`, `HowTo`) backed by `@/data/cevizIQ` and composing `<CevizIQHero />`, `<CevizIQShowcase />`, `<CevizIQFeaturesSection />`, `<CevizIQAudiencesSection />`, `<CevizIQFaqAndCta />`, and `<CevizIQWaitlistModal />`.
- Subdirectories: None

## Invariants
- `[page.tsx:metadata]` and `[page.tsx:CevizIQPage]` must preserve the exact `/CevizIQ` route casing and canonical path.
- `[page.tsx:CevizIQPage]` must keep `softwareSchema.featureList`, `softwareSchema.screenshot`, `faqSchema`, and `howToSchema` synchronized with `CEVIZIQ_FEATURES`, `CEVIZIQ_SCREENS`, `CEVIZIQ_WHO_IS_IT_FOR_FAQ`, `CEVIZIQ_FAQ`, and `CEVIZIQ_WORKFLOW_STEPS` (`@/data/cevizIQ`), and link `publisher`/`author`/`mainEntityId` to `${SITE_URL}/#organization` and `${SITE_URL}/CevizIQ#software`.

## Side Effects
- None

## Verification
- Run: `pnpm exec eslint src/app/CevizIQ/page.tsx`
- Run: `pnpm run build`
