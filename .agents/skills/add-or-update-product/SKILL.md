---
name: add-or-update-product
description: >-
  Use when adding a new product or updating product descriptions, features,
  packaging, harvest timing, or images in the Pınarlık catalog (src/data/products.ts).
---

# Add or Update a Pınarlık Product

## 1. Prepare Product Images
- Place optimized product photos inside `public/images/` and verify exact filenames before referencing them.

## 2. Update `src/data/products.ts`
- Add or edit the `Product` object in `PRODUCTS` (`id`, `slug`, `name`, `category`, `categoryLabel`, `badge`, `shortDescription`, `fullDescription`, `features`, `harvestTime`, `packagingTypes`, `storageTips`, `images`, `isFeatured`, `orderNotes`).
- Follow `.agents/rules/brand-and-copy.md`:
  - Plain, natural Turkish copy without tech jargon or English parentheticals.
  - Sun-dried plums must never mention `kükürt`.
  - Never mention bleach/chlorine (`Kimyasal ağartıcı veya klor kesinlikle kullanılmaz`).
  - Keep ordering/pricing directed to phone & WhatsApp `0532 373 96 05`.

## 3. Sync Catalog References & AI Feeds
- `src/components/JsonLd.tsx` reads `PRODUCTS` automatically for `hasOfferCatalog`.
- Update `public/llms.txt` (under `## Öne Çıkan Ürünler`) and `public/llms-full.txt` (under `## 2. Doğal Ürün Kataloğu`) to match any added or modified product details.

## 4. Verify
- Run `pnpm exec eslint src/data/products.ts` and `pnpm run build` to verify TypeScript types and static page generation succeed cleanly.
