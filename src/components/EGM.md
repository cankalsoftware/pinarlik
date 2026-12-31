# src/components

## Overview
`src/components` contains all **19** top-level reusable React UI components for the Pınarlık Doğal Gıda Ürünleri web application (`pinarlik.com`), including the CevizIQ showcase, product catalog/featured grid and detail modal, dynamic Instagram/gallery feeds, contact form, region-aware TR (**KVKK**) / UK (**UK GDPR & PECR**) cookie consent banner, navigation shell, FAQ, JSON-LD structured data, and opt-in AdSense wrapper.

## Interface
- Subdirectories:
  - `ceviziq/`: Modular Server-Component sections (`CevizIQHero`, `CevizIQFeaturesSection`, `CevizIQAudiencesSection`, `CevizIQFaqAndCta`), icon lookup (`iconMap.ts`), and client waitlist islands (`CevizIQWaitlistButton`, `[CevizIQWaitlistModal.tsx:CevizIQWaitlistModal]` using `<form method="post">` and `window.sessionStorage` key `ceviziq_waitlist_seen`).

Every top-level `.tsx` file under `src/components/` exposes a default-exported React component:
- `[AdSenseBanner.tsx:AdSenseBanner]` (client, props `AdSenseBannerProps`): Opt-in Google AdSense `<ins className="adsbygoogle">` slot — skips `useEffect` and renders **`null`** unless `ADSENSE_CLIENT_ID` (`NEXT_PUBLIC_ADSENSE_PUB_ID`) is configured.
- `[CevizIQShowcase.tsx:CevizIQShowcase]` (client): Interactive screen switcher, spotlight card, gallery grid, and keyboard-navigable lightbox modal backed by `CEVIZIQ_SCREENS`.
- `[ContactForm.tsx:ContactForm]` (client): Controlled order/inquiry form (`<form method="post">`) submitting JSON payloads (plus off-screen `website` honeypot and `formLoadedAt` timestamp) to `POST /api/contact`.
- `[CookieConsentBanner.tsx:CookieConsentBanner]` + named `[CookieConsentBanner.tsx:CookiePreferencesButton]` (client): Fixed-bottom zero-CLS banner using `useSyncExternalStore` wired to Google Consent Mode v2 (`window.localStorage` key `pinarlik_cookie_consent`, reading `pinarlik_region` from `?region=` or `document.cookie`). Shows Turkish **KVKK** notice (`/gizlilik-politikasi`) for `tr` and English **UK GDPR / PECR** notice (`/privacy-policy`) for `uk`; suppresses the custom UK popup when `ADSENSE_MANAGES_UK_CMP` is true.
- `[FAQSection.tsx:FAQSection]` (client): Single-open FAQ accordion backed by `FAQ_ITEMS`.
- `[FeaturedProductsGrid.tsx:FeaturedProductsGrid]` (client): Featured product grid sharing `[ProductDetailModal.tsx:ProductDetailModal]`.
- `[FloatingCallBar.tsx:FloatingCallBar]` (client): Mobile-only fixed bottom bar (`<= 768px`) for quick-call and WhatsApp links.
- `[Footer.tsx:Footer]` (server): Multi-column footer with nav/product anchors, `SITE_CONTACT` details, attribution, and bottom-bar legal links to `/gizlilik-politikasi` (`Gizlilik & Çerez Politikası (KVKK)`) and `/privacy-policy` (`Privacy Policy (UK)`).
- `[GalleryClient.tsx:GalleryClient]` (client): Category-filterable photo gallery + accessible lightbox combining `STATIC_GALLERY_ITEMS` and `useInstagramFeed`.
- `[GrowthTimeline.tsx:GrowthTimeline]` (client): Seasonal orchard timeline backed by `FARM_TIMELINE`.
- `[HeroCarousel.tsx:HeroCarousel]` (client): Auto-advancing 4-slide hero banner (`useSyncExternalStore` slide-0 SSR priority).
- `[InstagramFeed.tsx:InstagramFeed]` (client): Live Instagram feed section with cached feed refresh and accessible post dialog.
- `[InstagramIcon.tsx:InstagramIcon]` (server/shared): Pure SVG Instagram icon.
- `[JsonLd.tsx:JsonLd]` (server): Injects Schema.org JSON-LD `@graph` serialized safely via `serializeJsonLd()` (`<` -> `\u003c`).
- `[Navbar.tsx:Navbar]` (client): Sticky header with announcement bar, 7-route desktop nav, and accessible mobile drawer (`Escape` close).
- `[ProductCard.tsx:ProductCard]` (client): Presentational product summary card with phone/WhatsApp CTAs and detail modal trigger.
- `[ProductDetailModal.tsx:ProductDetailModal]` (client): Accessible modal dialog (`role="dialog"`, `Escape` close, scroll lock).
- `[ProductsCatalogClient.tsx:ProductsCatalogClient]` (client): Category-filterable catalog sharing `ProductDetailModal` and AEO Q&A cards.
- `[PageViewTracker.tsx:PageViewTracker]` (client): Public-route page-view and delegated button/link click tracker (zero cookies/storage/GA4 without consent; skips `/admin*`).
- `[PublicChrome.tsx:PublicChrome]` + `[PublicChrome.tsx:PublicTrackers]` (client): Conditionally hides storefront chrome, GA4, AdSense, `CookieConsentBanner`, and `PageViewTracker` strictly on `/admin` routes.
- `[ScrollToTop.tsx:ScrollToTop]` (client): Floating scroll-to-top button rendered past `300px`.

## Invariants
- **No hardcoded product prices**: Product cards, modals, and `JsonLd` never emit fixed numeric retail prices.
- **Region-aware copy & privacy compliance**: Customer-facing storefront pages and the `tr` banner view are in plain Turkish (**KVKK**); the `uk` view of `CookieConsentBanner.tsx` (paired with `/privacy-policy`) renders English **UK GDPR / PECR** copy.
- **POST-only form fallback**: `ContactForm` and `CevizIQWaitlistModal` both specify `<form method="post">` so non-JS fallbacks never leak form values into GET URLs.
- **Safe JSON-LD serialization**: `JsonLd` and page-level schema scripts serialize JSON via `serializeJsonLd()` (`<` -> `\u003c`).
- **Browser storage scope**: Only `CookieConsentBanner` (`localStorage` key `pinarlik_cookie_consent`, reading non-PII `document.cookie` `pinarlik_region`) and `CevizIQWaitlistModal` (`sessionStorage` key `ceviziq_waitlist_seen`) access browser storage; no auth tokens or customer PII are stored client-side.

## Side Effects
- **HTTP `fetch` requests**: `ContactForm` and `CevizIQWaitlistModal` (`POST /api/contact`); `GalleryClient` & `InstagramFeed` (`GET /api/instagram`).
- **Browser storage / cookies / globals**: `CookieConsentBanner` (`localStorage`, `document.cookie`, `window.gtag("consent", "update", ...)`, custom `pinarlik-consent-change` event); `CevizIQWaitlistModal` (`sessionStorage`); `AdSenseBanner` (no-op unless `ADSENSE_CLIENT_ID` is set).
- **Window listeners & timers**: `CevizIQShowcase`, `HeroCarousel`, `Navbar`, `ScrollToTop`, and `CevizIQWaitlistModal`.
- **External links**: `tel:`, `mailto:`, WhatsApp (`wa.me`), Instagram, and attribution (`https://cankalsoftware.com`).

## Verification
- Run targeted ESLint on component files after edits: `pnpm exec eslint src/components/<file>.tsx`
- Run production build verification: `pnpm run build`
