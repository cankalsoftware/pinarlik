# src/components

## Overview
`src/components` contains all 19 reusable React UI components for the Pınarlık Doğal Gıda Ürünleri web application (`pinarlik.com`), including the CevizIQ showcase, product catalog/featured grid and detail modal, dynamic Instagram/gallery feeds, contact form, navigation shell, FAQ, JSON-LD structured data, AdSense wrapper, and IndexNow submission console. Most components are Next.js App Router client components (`"use client"`) managing interactive UI state and client-side API calls, while `[Footer.tsx:Footer]`, `[InstagramIcon.tsx:InstagramIcon]`, and `[JsonLd.tsx:JsonLd]` are server-compatible components.

## Interface
- Subdirectories:
  - `ceviziq`: [./ceviziq/EGM.md](./ceviziq/EGM.md) - Modular Server-Component sections (`CevizIQHero`, `CevizIQFeaturesSection`, `CevizIQAudiencesSection`, `CevizIQFaqAndCta`) and icon lookup (`iconMap.ts`) for `/CevizIQ`.
Every top-level `.tsx` file under `src/components/` exposes a default-exported React component:

- `[AdSenseBanner.tsx:AdSenseBanner]` (client, props `[AdSenseBanner.tsx:AdSenseBannerProps]`): Renders a Google AdSense `<ins className="adsbygoogle">` slot (`data-ad-client="ca-pub-0334661948018289"`) with optional `slotId`, `format`, `responsive`, and `className`.
- `[CevizIQShowcase.tsx:CevizIQShowcase]` (client): Interactive screen switcher, spotlight card, 6-card gallery grid, and keyboard-navigable lightbox modal backed by `CEVIZIQ_SCREENS` (`@/data/cevizIQ`).
- `[ContactForm.tsx:ContactForm]` (client): Controlled order/inquiry form typed with `ContactFormData` (`@/types`), deriving product options from `PRODUCTS` (`@/data/products`) + `CONTACT_EXTRA_INQUIRY_OPTIONS` (`@/data/site`) and submitting JSON payloads (plus off-screen honeypot `website` and render timestamp `formLoadedAt`) to `/api/contact`.
- `[FAQSection.tsx:FAQSection]` (client): Single-open FAQ accordion backed by `FAQ_ITEMS` (`@/data/faq`) with phone and WhatsApp contact actions.
- `[FeaturedProductsGrid.tsx:FeaturedProductsGrid]` (client): Renders featured `[ProductCard.tsx:ProductCard]` grid with shared `[ProductDetailModal.tsx:ProductDetailModal]` state for the home page (`src/app/page.tsx`).
- `[FloatingCallBar.tsx:FloatingCallBar]` (client): Mobile-only fixed bottom bar (`<= 768px`) providing quick-call (`tel:`) and WhatsApp links.
- `[Footer.tsx:Footer]` (server): Multi-column site footer with value-proposition strip, brand summary, `PRIMARY_NAV_LINKS` navigation, `PRODUCTS`-derived product anchors, `SITE_CONTACT` contact details, and attribution.
- `[GalleryClient.tsx:GalleryClient]` (client, helper `[GalleryClient.tsx:mergeInstagramFeed]`): Category-filterable photo gallery and lightbox modal combining `STATIC_GALLERY_ITEMS` (`@/data/gallery`) with live posts synced via `useInstagramFeed` (`@/hooks/useInstagramFeed`).
- `[GrowthTimeline.tsx:GrowthTimeline]` (client, helper `[GrowthTimeline.tsx:getIcon]`): Seasonal orchard timeline grid backed by `FARM_TIMELINE` (`@/data/timeline`).
- `[HeroCarousel.tsx:HeroCarousel]` (client, type `[HeroCarousel.tsx:HeroSlide]`): Auto-advancing 4-slide hero banner (`HERO_SLIDES`) with phone, WhatsApp, and route CTAs.
- `[IndexNowClient.tsx:IndexNowClient]` (client): Interactive IndexNow submission dashboard requiring in-memory `adminToken` (`x-indexnow-token`) to post `INDEXNOW_URLS` (`@/lib/seo`) to `/api/indexnow`, and linking to `sitemap.xml`, `robots.txt`, `llms.txt`, and `llms-full.txt`.
- `[InstagramFeed.tsx:InstagramFeed]` (client): Live Instagram feed section with profile card, manual refresh button, post grid, and post preview modal synced via `useInstagramFeed` (`@/hooks/useInstagramFeed`).
- `[InstagramIcon.tsx:InstagramIcon]` (server/shared): Pure SVG Instagram icon accepting `{ size?: number; color?: string; className?: string }`.
- `[JsonLd.tsx:JsonLd]` (server): Injects Schema.org JSON-LD `@graph` (`Organization`/`LocalBusiness`/`Store`/`AgriculturalBusiness` and `WebSite`) built from `PRODUCTS` (`@/data/products`), `SITE_CONTACT` (`@/data/site`), `INSTAGRAM_PROFILE_URL` (`@/data/instagram`), `SITE_NAME`, and `SITE_URL` (`@/lib/seo`).
- `[Navbar.tsx:Navbar]` (client): Sticky navigation header with announcement bar, 7-route desktop nav and mobile drawer backed by `PRIMARY_NAV_LINKS` (`@/data/site`), and `SITE_CONTACT` / `buildWhatsAppUrl` CTAs.
- `[ProductCard.tsx:ProductCard]` (client, type `[ProductCard.tsx:ProductCardSummary]`, props `[ProductCard.tsx:ProductCardProps]`): Presentational product summary card accepting `{ product: ProductCardSummary; onInspect: (productId: string) => void }` with call-for-price banner, phone/WhatsApp CTAs, and parent-delegated detail modal trigger.
- `[ProductDetailModal.tsx:ProductDetailModal]` (client, props `[ProductDetailModal.tsx:ProductDetailModalProps]`): Modal dialog (`product: Product`, `onClose: () => void`) with image thumbnail switcher, features, harvest/packaging metadata, and contact CTAs, rendered by `[FeaturedProductsGrid.tsx:FeaturedProductsGrid]` and `[ProductsCatalogClient.tsx:ProductsCatalogClient]`.
- `[ProductsCatalogClient.tsx:ProductsCatalogClient]` (client): Category-filterable catalog page (`PRODUCTS`) owning shared `[ProductDetailModal.tsx:ProductDetailModal]` state, paired with terroir/ordering info and AEO Q&A cards (`FAQ_ITEMS`).
- `[ScrollToTop.tsx:ScrollToTop]` (client): Floating scroll-to-top button rendered when vertical scroll exceeds `300px`.

## Invariants
- **No hardcoded product prices**: `[ProductCard.tsx:ProductCard]`, `[ProductDetailModal.tsx:ProductDetailModal]`, `[ProductsCatalogClient.tsx:ProductsCatalogClient]`, and `[JsonLd.tsx:JsonLd]` never display or emit fixed numeric product prices; commercial inquiries are routed to direct phone or WhatsApp contact, and `[JsonLd.tsx:JsonLd]` builds `hasOfferCatalog` entries from `PRODUCTS` without price fields.
- **Carousel and showcase wrap-around bounds**: `[CevizIQShowcase.tsx:CevizIQShowcase]` (`goPrev`, `goNext`, and lightbox prev/next) and `[HeroCarousel.tsx:HeroCarousel]` (`prevSlide`, `nextSlide`, interval tick) must compute indices using modulo arithmetic over `CEVIZIQ_SCREENS.length` and `HERO_SLIDES.length` so indices never go out of bounds.
- **Hero LCP image priority**: `[HeroCarousel.tsx:HeroCarousel]` sets `priority={idx === 0}` and `[CevizIQShowcase.tsx:CevizIQShowcase]` sets `priority={activeIndex === 0}` on the primary preview `<Image>` to prioritize above-the-fold rendering.
- **Gallery deduplication and fallback preservation**: `[GalleryClient.tsx:mergeInstagramFeed]` preserves `STATIC_GALLERY_ITEMS` and appends dynamic posts from `useInstagramFeed` only when `!uniqueItems.some((u) => u.image === item.image)`; `[useInstagramFeed.ts:useInstagramFeed]` guards initial mount fetches with `AbortController` and retains `INSTAGRAM_POSTS` unless `res.ok && data.success && data.posts.length > 0`.
- **Single-source SEO/IndexNow URLs**: `[IndexNowClient.tsx:IndexNowClient]` submits and renders `INDEXNOW_URLS` directly from `@/lib/seo` so the displayed URL checklist and submitted payload cannot drift.
- **Single-source contact & navigation links**: All `tel:`, `mailto:`, WhatsApp (`buildWhatsAppUrl`), and shared nav items across `src/components/` source from `@/data/site` (`SITE_CONTACT`, `PRIMARY_NAV_LINKS`); `Footer` product anchors and `ContactForm` options derive from `@/data/products` (`PRODUCTS`).
- **Accordion and modal interaction invariants**: `[FAQSection.tsx:FAQSection]` maintains at most one expanded FAQ item (`openId`, defaulting to `"faq-1"`) with `aria-expanded={isOpen}`. `[CevizIQShowcase.tsx:CevizIQShowcase]`, `[FeaturedProductsGrid.tsx:FeaturedProductsGrid]`, `[GalleryClient.tsx:GalleryClient]`, `[InstagramFeed.tsx:InstagramFeed]`, `[ProductsCatalogClient.tsx:ProductsCatalogClient]`, and `[ProductDetailModal.tsx:ProductDetailModal]` close overlays on backdrop click while calling `e.stopPropagation()` on the dialog container; `[CevizIQShowcase.tsx:CevizIQShowcase]` also marks its modal with `role="dialog"` and `aria-modal="true"`.
- **Form submission and anchor targets**: `[ContactForm.tsx:ContactForm]` requires `fullName`, `phone`, and `message`, includes an off-screen `website` honeypot and `formLoadedAt` timing challenge, disables submit while `status === "loading"`, and resets inputs only when `response.ok && data.success`. `[IndexNowClient.tsx:IndexNowClient]` holds `adminToken` strictly in React state (never persisted to `localStorage`) and disables submission when empty. `[ProductCard.tsx:ProductCard]` sets `id={product.id}` on its root card to match `#<id>` anchor links in `[Footer.tsx:Footer]`, `[HeroCarousel.tsx:HeroCarousel]`, and `[JsonLd.tsx:JsonLd]`.
- **Navigation and responsive visibility**: `[Navbar.tsx:Navbar]` auto-closes `mobileMenuOpen` whenever `usePathname()` changes; `[FloatingCallBar.tsx:FloatingCallBar]` hides itself at `min-width: 769px`; `[ScrollToTop.tsx:ScrollToTop]` returns `null` when `window.scrollY <= 300`.
- **Public-repo safety & copy**: All user-facing copy across `src/components/` is in Turkish, and no credentials, private portal URLs, or local environment paths are embedded in component code.

## Side Effects
- **HTTP `fetch` requests**:
  - `[ContactForm.tsx:ContactForm]`: `POST /api/contact` with `ContactFormData` JSON on form submit.
  - `[GalleryClient.tsx:GalleryClient]` & `[InstagramFeed.tsx:InstagramFeed]`: Consume `GET /api/instagram` via `useInstagramFeed` (`@/hooks/useInstagramFeed`) on mount and manual refresh.
  - `[IndexNowClient.tsx:IndexNowClient]`: `POST /api/indexnow` with `{ urls: INDEXNOW_URLS }` on button click (`handleIndexNowSubmit`).
- **`window` event listeners, timers, and globals**:
  - `[AdSenseBanner.tsx:AdSenseBanner]`: Mutates `window.adsbygoogle` by pushing `{}` inside `useEffect`, logging errors via `console.error`.
  - `[CevizIQShowcase.tsx:CevizIQShowcase]`: Registers and cleans up `window.addEventListener("keydown", handleKey)` (`Escape`, `ArrowRight`, `ArrowLeft`) while `lightboxIndex !== null`.
  - `[HeroCarousel.tsx:HeroCarousel]`: Starts a `6000ms` `setInterval` auto-advance timer in `useEffect` and clears it on unmount.
  - `[Navbar.tsx:Navbar]`: Registers and cleans up `window.addEventListener("scroll", handleScroll)` to update `isScrolled`.
  - `[ScrollToTop.tsx:ScrollToTop]`: Registers and cleans up passive `window.addEventListener("scroll", toggleVisibility, { passive: true })`, and calls `window.scrollTo({ top: 0, behavior: "smooth" })` on click.
- **External links & protocol handlers** (no `document` listeners or `localStorage` usage in any component):
  - `SITE_CONTACT.phoneHref` links: `[FAQSection.tsx:FAQSection]`, `[FloatingCallBar.tsx:FloatingCallBar]`, `[Footer.tsx:Footer]`, `[GalleryClient.tsx:GalleryClient]`, `[GrowthTimeline.tsx:GrowthTimeline]`, `[HeroCarousel.tsx:HeroCarousel]`, `[InstagramFeed.tsx:InstagramFeed]`, `[Navbar.tsx:Navbar]`, `[ProductCard.tsx:ProductCard]`, `[ProductDetailModal.tsx:ProductDetailModal]`, `[ProductsCatalogClient.tsx:ProductsCatalogClient]`.
  - `SITE_CONTACT.emailHref`: `[Footer.tsx:Footer]`.
  - External WhatsApp links via `buildWhatsAppUrl(...)` (`target="_blank" rel="noopener noreferrer"`): `[FAQSection.tsx:FAQSection]`, `[FloatingCallBar.tsx:FloatingCallBar]`, `[GalleryClient.tsx:GalleryClient]`, `[HeroCarousel.tsx:HeroCarousel]`, `[Navbar.tsx:Navbar]`, `[ProductCard.tsx:ProductCard]`, `[ProductDetailModal.tsx:ProductDetailModal]`, `[ProductsCatalogClient.tsx:ProductsCatalogClient]`.
  - External Instagram profile/post links (`INSTAGRAM_PROFILE_URL` / `selectedPhoto.instagramUrl`, `target="_blank" rel="noopener noreferrer"`): `[Footer.tsx:Footer]`, `[GalleryClient.tsx:GalleryClient]`, `[InstagramFeed.tsx:InstagramFeed]`, `[Navbar.tsx:Navbar]`.
  - External attribution link (`https://cankalsoftware.com`, `target="_blank" rel="noopener noreferrer"`): `[Footer.tsx:Footer]`.
  - New-tab crawler/AI endpoint links (`/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt` with `target="_blank" rel="noopener noreferrer"`): `[IndexNowClient.tsx:IndexNowClient]`.
  - Embedded `<script type="application/ld+json">` via `dangerouslySetInnerHTML`: `[JsonLd.tsx:JsonLd]`.

## Verification
- Run targeted ESLint on component files after edits: `pnpm exec eslint src/components/<file>.tsx`
- Run production build verification: `pnpm run build`
