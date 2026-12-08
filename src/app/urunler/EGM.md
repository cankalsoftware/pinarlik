# Urunler Page

## Overview
Next.js App Router page for `/urunler` rendering the product catalog client view along with `CollectionPage`, `BreadcrumbList`, product `ItemList`, and filtered `FAQPage` JSON-LD structured data.

## Interface
- `[page.tsx:metadata]`: Exported `Metadata` object generated via `buildPageMetadata` for `/urunler`.
- `[page.tsx:ProductsPage]`: Default-exported React Server Component filtering `FAQ_ITEMS` (`@/data/faq`), emitting `collectionSchema`, `breadcrumbSchema`, `itemListSchema`, and `faqSchema` JSON-LD scripts, and rendering `<ProductsCatalogClient />`.
- Subdirectories: None

## Invariants
- `[page.tsx:ProductsPage]` must set `pageType: "CollectionPage"` for `/urunler`.
- `[page.tsx:ProductsPage]` must filter `FAQ_ITEMS` strictly to categories `"urunler"` or `"kalite"` when constructing `faqSchema`.
- `[page.tsx:ProductsPage]` must serialize all `PRODUCTS` (`@/data/products`) via `buildProductSchema` with `numberOfItems: PRODUCTS.length` and 1-indexed `ListItem` positions.

## Side Effects
- None

## Verification
- Run: `pnpm exec eslint src/app/urunler/page.tsx`
- Run: `pnpm run build`
