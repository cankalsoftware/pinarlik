# Hakkimizda Page

## Overview
Next.js App Router page for `/hakkimizda` presenting Pınarlık's family farm story, production principles, regional factual summary, and `AboutPage` JSON-LD metadata.

## Interface
- `[page.tsx:metadata]`: Exported `Metadata` object generated via `buildPageMetadata` for `/hakkimizda`.
- `[page.tsx:AboutPage]`: Default-exported React Server Component rendering `aboutPageSchema` and `breadcrumbSchema` JSON-LD scripts alongside static story, production pillars, and factual summary sections.
- Subdirectories: None

## Invariants
- `[page.tsx:AboutPage]` must set `pageType: "AboutPage"` and `mainEntityId: "${SITE_URL}/#organization"` in `aboutPageSchema` for path `/hakkimizda`.

## Side Effects
- None

## Verification
- Run: `pnpm exec eslint src/app/hakkimizda/page.tsx`
- Run: `pnpm run build`
