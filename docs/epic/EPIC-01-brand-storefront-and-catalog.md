---
id: EPIC-01
title: Brand Storefront, Harvest Identity & Natural Catalog
status: Done # Core storefront, catalog, and US-190 live Instagram Graph API integration Done
priority: P0
date: 2026-12-11
---

# EPIC-01: Brand Storefront, Harvest Identity & Natural Catalog

## Business Goal & User Value
Present Pınarlık Doğal Gıda Ürünleri's family farm story, yearly harvest calendar, natural food catalog (without fixed online pricing), and farm photography so retail and wholesale visitors trust product quality and contact Pınarlık directly to order.

## Target Personas
- Retail Direct Buyers (families seeking additive-free walnuts, plums, and raw honey)
- Wholesale Buyers (restaurants, bakeries, and bulk buyers evaluating harvest timing and packaging options)

## In Scope
- Home (`/`) hero, farm trust pillars, featured products preview, harvest preview, and FAQ accordion
- Dedicated story (`/hakkimizda`) and 6-phase annual harvest calendar (`/zaman-cizelgesi`)
- Filterable product catalog (`/urunler`) with interactive detail modal routing customers to phone/WhatsApp/contact form
- Gallery (`/galeri`) & curated farm Instagram showcase backed by static `src/data/instagram.ts`
- Single source of truth for company contact constants (`src/data/site.ts`)
- Official Meta Business Instagram Graph API live feed (`US-190`, `src/lib/instagramService.ts`) with automatic fallback to static `src/data/instagram.ts`

## Explicit Out of Scope (Scope-Creep Lock)
- Online checkout, shopping cart, fixed TRY price tags, or stock quantity counters
- Fragile unauthenticated HTML scraping of Instagram profile pages
- CMS or database-backed product editing UI

## Dependencies, Security & Architectural Guardrails
- **Dependencies**: Product & gallery photography under `public/images/`; static data files in `src/data/`.
- **Guardrails**: Strict compliance with `.agents/rules/brand-and-copy.md` (Turkish-only copy, zero fixed prices, zero unapproved medical claims). Owns `src/data/site.ts` cleanly per `docs/epic/README.md`.

## Epic Acceptance Criteria
- [x] Visitors can browse `/` , `/urunler`, `/hakkimizda`, `/zaman-cizelgesi`, and `/galeri` with filterable categories and zero broken images.
- [x] Selecting any product opens a modal with harvest season, packaging choices, storage advice, and direct phone/WhatsApp order actions.
- [x] Official Meta Business Instagram Graph API feed sync (`US-190`) fetches live media securely server-side with automatic fallback to `INSTAGRAM_POSTS`.

## User Stories
| Story ID | Title | Status | Priority | File |
| :--- | :--- | :--- | :--- | :--- |
| US-101 | Home Hero, Story & Harvest Timeline Pages | Done | P0 | [US-101](./stories/US-101-home-and-brand-pages.md) |
| US-102 | Filterable Product Catalog & Detail Modal | Done | P0 | [US-102](./stories/US-102-product-catalog-and-modal.md) |
| US-103 | Farm Gallery & Curated Instagram Highlight Grid | Done | P1 | [US-103](./stories/US-103-gallery-and-curated-instagram.md) |
| US-190 | Live Instagram Graph API Sync & Image Localization | Done | P2 | [US-190](./stories/US-190-live-instagram-graph-api-sync.md) |
