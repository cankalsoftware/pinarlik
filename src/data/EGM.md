# src/data

## Overview
Static TypeScript content catalogs for CevizIQ app showcase screens, FAQs, photo gallery items, Instagram posts, natural food products, and the seasonal farm timeline.

## Interface
- `[cevizIQ.ts:CevizIQScreenItem]` - Interface describing a CevizIQ mobile showcase screen (`id`, `tabLabel`, `badge`, `title`, `subtitle`, `image`, `alt`, `highlights`).
- `[cevizIQ.ts:CEVIZIQ_SCREENS]` - Array of 6 CevizIQ UI screen showcase items.
- `[faq.ts:FAQ_ITEMS]` - Array of 8 `[index.ts:FAQItem]` entries (`../types/EGM.md`).
- `[gallery.ts:GalleryItem]` - Interface describing a gallery entry (`id`, `title`, `category`, `categoryLabel`, `image`, `description`, optional `instagramUrl`, `likes`, `comments`, `date`).
- `[gallery.ts:STATIC_GALLERY_ITEMS]` - Array of 11 static gallery entries.
- `[instagram.ts:INSTAGRAM_HANDLE]` - Instagram handle constant (`"pinarlik_dogal_gida_urunleri"`).
- `[instagram.ts:INSTAGRAM_PROFILE_URL]` - Canonical Instagram profile URL constant.
- `[instagram.ts:INSTAGRAM_POSTS]` - Array of 10 `[index.ts:InstagramPost]` entries (`../types/EGM.md`).
- `[products.ts:PRODUCTS]` - Array of 6 `[index.ts:Product]` entries (`../types/EGM.md`).
- `[timeline.ts:FARM_TIMELINE]` - Array of 6 `[index.ts:TimelineMilestone]` entries (`../types/EGM.md`).

## Invariants
- `[faq.ts:FAQ_ITEMS]`, `[instagram.ts:INSTAGRAM_POSTS]`, `[products.ts:PRODUCTS]`, `[timeline.ts:FARM_TIMELINE]` - Entries must conform to `[index.ts:FAQItem]`, `[index.ts:InstagramPost]`, `[index.ts:Product]`, and `[index.ts:TimelineMilestone]` in `../types/EGM.md`.
- `[gallery.ts:GalleryItem]` - `category` must be one of `"ceviz" | "erik" | "bal" | "bahce" | "instagram"`.
- `[gallery.ts:STATIC_GALLERY_ITEMS]` - Imports and uses `[instagram.ts:INSTAGRAM_PROFILE_URL]` for items without a dedicated post URL.
- `[cevizIQ.ts:CEVIZIQ_SCREENS]`, `[gallery.ts:STATIC_GALLERY_ITEMS]`, `[instagram.ts:INSTAGRAM_POSTS]`, `[products.ts:PRODUCTS]`, `[timeline.ts:FARM_TIMELINE]` - Image paths must resolve to local `/images/...` static assets.

## Side Effects
- None

## Verification
- Run: `pnpm exec eslint src/data/cevizIQ.ts src/data/faq.ts src/data/gallery.ts src/data/instagram.ts src/data/products.ts src/data/timeline.ts`
- Run: `pnpm run build`
