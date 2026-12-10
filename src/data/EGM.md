# src/data

## Overview
Static TypeScript content catalogs for CevizIQ app showcase screens, FAQs, photo gallery items, Instagram posts, natural food products, and the seasonal farm timeline.

## Interface
- `[cevizIQ.ts:CevizIQScreenItem]`, `[cevizIQ.ts:CevizIQIconKey]`, `[cevizIQ.ts:CevizIQFeatureItem]`, `[cevizIQ.ts:CevizIQWorkflowStep]`, `[cevizIQ.ts:CevizIQPersonaItem]`, `[cevizIQ.ts:CevizIQFaqItem]`, `[cevizIQ.ts:CevizIQHeroKpi]`, `[cevizIQ.ts:CevizIQTrustItem]` - Pure-data interfaces and union types for the CevizIQ showcase, features, workflow, personas, trust highlights, and FAQs.
- `[cevizIQ.ts:CEVIZIQ_SCREENS]`, `[cevizIQ.ts:CEVIZIQ_HERO_KPIS]`, `[cevizIQ.ts:CEVIZIQ_FEATURES]`, `[cevizIQ.ts:CEVIZIQ_WORKFLOW_STEPS]`, `[cevizIQ.ts:CEVIZIQ_GROWER_POINTS]`, `[cevizIQ.ts:CEVIZIQ_WHOLESALER_POINTS]`, `[cevizIQ.ts:CEVIZIQ_TRUST_ITEMS]`, `[cevizIQ.ts:CEVIZIQ_USER_PERSONAS]`, `[cevizIQ.ts:CEVIZIQ_WHO_IS_IT_FOR_FAQ]`, `[cevizIQ.ts:CEVIZIQ_FAQ]` - Static CevizIQ content arrays consumed by `src/app/CevizIQ/page.tsx` and `src/components/ceviziq/*`.
- `[faq.ts:FAQ_ITEMS]` - Array of 8 `[index.ts:FAQItem]` entries (`../types/EGM.md`).
- `[gallery.ts:GalleryItem]` - Interface describing a gallery entry (`id`, `title`, `category`, `categoryLabel`, `image`, `description`, optional `instagramUrl`, `likes`, `comments`, `date`).
- `[gallery.ts:STATIC_GALLERY_ITEMS]` - Array of 11 static gallery entries.
- `[instagram.ts:INSTAGRAM_HANDLE]` - Instagram handle constant (`"pinarlik_dogal_gida_urunleri"`).
- `[instagram.ts:INSTAGRAM_PROFILE_URL]` - Canonical Instagram profile URL constant.
- `[instagram.ts:INSTAGRAM_POSTS]` - Array of 10 `[index.ts:InstagramPost]` entries (`../types/EGM.md`).
- `[products.ts:PRODUCTS]` - Array of 6 `[index.ts:Product]` entries (`../types/EGM.md`).
- `[site.ts:SiteAddress]`, `[site.ts:PrimaryNavLink]`, `[site.ts:InquiryOption]` - Interfaces for canonical site address, primary navigation links, and extra inquiry options.
- `[site.ts:SITE_CONTACT]` - Single source of truth for phone (`0532 373 96 05`, `tel:`, E.164, WhatsApp digits), email (`bilgi@pinarlik.com`), and Pınarlık/Tavas/Denizli address fields.
- `[site.ts:buildWhatsAppUrl]` - Helper building canonical `https://wa.me/...` URLs with optional UTF-8 text encoding.
- `[site.ts:PRIMARY_NAV_LINKS]` - Canonical 7-item navigation route table shared between header (`Navbar`) and footer (`Footer`).
- `[site.ts:CONTACT_EXTRA_INQUIRY_OPTIONS]` - Non-product inquiry choices (`Toptan Alım` / `Genel Bilgi`) appended to `ContactForm` options.
- `[timeline.ts:FARM_TIMELINE]` - Array of 6 `[index.ts:TimelineMilestone]` entries (`../types/EGM.md`).

## Invariants
- `[faq.ts:FAQ_ITEMS]`, `[instagram.ts:INSTAGRAM_POSTS]`, `[products.ts:PRODUCTS]`, `[timeline.ts:FARM_TIMELINE]` - Entries must conform to `[index.ts:FAQItem]`, `[index.ts:InstagramPost]`, `[index.ts:Product]`, and `[index.ts:TimelineMilestone]` in `../types/EGM.md`.
- `[gallery.ts:GalleryItem]` - `category` must be one of `"ceviz" | "erik" | "bal" | "bahce" | "instagram"`.
- `[gallery.ts:STATIC_GALLERY_ITEMS]` - Imports and uses `[instagram.ts:INSTAGRAM_PROFILE_URL]` for items without a dedicated post URL.
- `[cevizIQ.ts:CEVIZIQ_SCREENS]`, `[gallery.ts:STATIC_GALLERY_ITEMS]`, `[instagram.ts:INSTAGRAM_POSTS]`, `[products.ts:PRODUCTS]`, `[timeline.ts:FARM_TIMELINE]` - Image paths must resolve to local `/images/...` static assets.
- `[cevizIQ.ts]` - Must remain pure serializable TypeScript data with zero React or icon (`lucide-react`) imports; icons are mapped in `src/components/ceviziq/iconMap.ts` (`../components/ceviziq/EGM.md`).
- `[site.ts:SITE_CONTACT]`, `[site.ts:PRIMARY_NAV_LINKS]`, `[site.ts:buildWhatsAppUrl]` - Pure config/data module with zero UI/React imports; acts as the single canonical source of contact numbers, email, WhatsApp URLs, and navigation routes across `src/`.

## Side Effects
- None

## Verification
- Run: `pnpm exec eslint src/data/cevizIQ.ts src/data/faq.ts src/data/gallery.ts src/data/instagram.ts src/data/products.ts src/data/site.ts src/data/timeline.ts`
- Run: `pnpm run build`
