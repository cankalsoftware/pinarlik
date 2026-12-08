# Zaman Cizelgesi Page

## Overview
Next.js App Router page for `/zaman-cizelgesi` displaying Pınarlık's annual orchard growth and harvest timeline via `<GrowthTimeline />` alongside `WebPage`, `BreadcrumbList`, and `HowTo` JSON-LD structured data.

## Interface
- `[page.tsx:metadata]`: Exported `Metadata` object generated via `buildPageMetadata` for `/zaman-cizelgesi`.
- `[page.tsx:TimelinePage]`: Default-exported React Server Component emitting `webPageSchema`, `breadcrumbSchema`, and `howToSchema` JSON-LD scripts and rendering the header banner, `<GrowthTimeline />`, and seasonal reservation CTA.
- Subdirectories: None

## Invariants
- `[page.tsx:TimelinePage]` must map `FARM_TIMELINE` (`@/data/timeline`) into 1-indexed `HowToStep` entries (`name: "${milestone.period} — ${milestone.title}"`) and include `image: toAbsoluteUrl(milestone.image)` whenever `milestone.image` is present.
- `[page.tsx:metadata]` and `[page.tsx:TimelinePage]` must maintain the canonical path `/zaman-cizelgesi`.

## Side Effects
- None

## Verification
- Run: `pnpm exec eslint src/app/zaman-cizelgesi/page.tsx`
- Run: `pnpm run build`
