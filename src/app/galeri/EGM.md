# Galeri Page

## Overview
Next.js App Router page for `/galeri` providing the Pınarlık photo gallery and Instagram feed wrapper along with `ImageGallery`, `BreadcrumbList`, and `ItemList` JSON-LD structured data.

## Interface
- `[page.tsx:metadata]`: Exported `Metadata` object generated via `buildPageMetadata` for `/galeri`.
- `[page.tsx:GalleryPage]`: Default-exported React Server Component emitting `galleryPageSchema`, `breadcrumbSchema`, and `imageListSchema` JSON-LD scripts and rendering `<GalleryClient />`.
- Subdirectories: None

## Invariants
- `[page.tsx:GalleryPage]` must set `pageType: "ImageGallery"` via `buildWebPageJsonLd` for `/galeri`.
- `[page.tsx:GalleryPage]` must map every item in `STATIC_GALLERY_ITEMS` (`@/data/gallery`) to a 1-indexed `ListItem` containing an `ImageObject` with `contentUrl` resolved via `toAbsoluteUrl`.

## Side Effects
- None

## Verification
- Run: `pnpm exec eslint src/app/galeri/page.tsx`
- Run: `pnpm run build`
