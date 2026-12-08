# IndexNow Page

## Overview
Next.js App Router page for `/indexnow` wrapping the `<IndexNowClient />` control center with page-level metadata, `WebPage`, and `BreadcrumbList` JSON-LD structured data.

## Interface
- `[page.tsx:metadata]`: Exported `Metadata` object generated via `buildPageMetadata` for `/indexnow`.
- `[page.tsx:IndexNowPage]`: Default-exported React Server Component emitting `webPageSchema` and `breadcrumbSchema` JSON-LD scripts and rendering `<IndexNowClient />`.
- Subdirectories: None

## Invariants
- `[page.tsx:metadata]` and `[page.tsx:IndexNowPage]` must maintain the canonical path `/indexnow`.

## Side Effects
- None

## Verification
- Run: `pnpm exec eslint src/app/indexnow/page.tsx`
- Run: `pnpm run build`
