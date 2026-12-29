# Pınarlık (`pinarlik.com`) Blueprint

## System Overview
Repository root blueprint for **Pınarlık Doğal Gıda Ürünleri** (`pinarlik.com`), a Next.js 16 App Router and TypeScript web application showcasing Pınarlık's natural Denizli/Tavas agricultural products and the **CevizIQ** mobile application (`/CevizIQ`), alongside SEO/AEO/GEO metadata, Schema.org JSON-LD, region-aware TR (**KVKK**) / UK (**UK GDPR & PECR**) cookie notices, and automatic IndexNow submission.

## Local Interface & Invariants
- `[next.config.ts:nextConfig]` - Sets `poweredByHeader: false`, `images.dangerouslyAllowSVG: false`, `images.remotePatterns` (Instagram/CDN hosts only — `images.unsplash.com` removed), and baseline `headers()` (`Content-Security-Policy` allowing `'unsafe-eval'` strictly when `NODE_ENV !== "production"` and appending AdSense/DoubleClick hosts only when `NEXT_PUBLIC_ADSENSE_PUB_ID` is a valid `pub-`/`ca-pub-` ID; `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` without deprecated `interest-cohort`, `Strict-Transport-Security`) on `/(.*)`; redirects must **not** be placed here.
- `[src/proxy.ts:proxy]` - Normalizes legacy/lowercase `/CevizIQ` aliases (`308`), enforces per-IP `POST` rate limits on `/api/contact` (`5 / 10 min`) and `/api/indexnow` (`10 / 15 min`), and reads edge country headers (`x-vercel-ip-country` / `cf-ipcountry`, plus optional `?region=uk|tr` override) across page routes to set the non-PII `pinarlik_region` (`tr` | `uk`) cookie.
- `[eslint.config.mjs:eslintConfig]` - Combines `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript` while ignoring `.next/**`, `out/**`, `build/**`, and `next-env.d.ts`.

## Subdirectories & Boundary Contracts
- `src/lib`: [./src/lib/EGM.md](./src/lib/EGM.md) - SEO/JSON-LD builders (`serializeJsonLd`, opt-in AdSense), TR/UK privacy-region detection (`region.ts`), contact validation & SMTP adapter (`contactService.ts`), IndexNow service (`indexnowService.ts`), in-memory rate limiter (`rateLimit.ts`), and Meta/Instagram Graph API adapter (`instagramService.ts`).
- `src/app/api`: [./src/app/api/EGM.md](./src/app/api/EGM.md) - Thin HTTP route handlers (`/api/contact`, `/api/indexnow`, `/api/instagram`).
- `src/components`: [./src/components/EGM.md](./src/components/EGM.md) - 19 top-level reusable storefront UI components, modals, region-aware `CookieConsentBanner`, and modular `/CevizIQ` sections.

## Global Invariants
- **Canonical Redirects, API Rate Limits & Region Cookie**: Handle `308` route redirects, per-IP `POST` rate limiting (`/api/contact`, `/api/indexnow`), and non-PII `pinarlik_region` (`tr` -> KVKK, `uk` -> UK GDPR/PECR) cookie routing in `[src/proxy.ts:proxy]`, never in `next.config.ts`.
- **Admin Gate & Deploy Sync on IndexNow**: `POST /api/indexnow` requires `INDEXNOW_ADMIN_TOKEN` via `x-indexnow-token` or `Authorization: Bearer` header (`./src/app/api/EGM.md`); `scripts/submit-indexnow.mjs` submits all 9 sitemap URLs automatically in `postbuild` on production deploys (`VERCEL_ENV=production` or `INDEXNOW_AUTO_SUBMIT=true`).
- **No Static Product Pricing**: Public UI components and JSON-LD product offers direct inquiries to phone/WhatsApp (`0532 373 96 05`) without hardcoded retail prices.
- **SEO / AI Feed Synchronization**: Keep `[src/lib/seo.ts:SITE_PAGES]` (9 canonical routes), `[src/lib/seo.ts:INDEXNOW_URLS]`, `sitemap.xml`, `JsonLd`, and `public/llms*.txt` aligned across route and catalog updates.
- **Build Cache Hygiene**: Delete `.next` before running `pnpm run build` whenever an App Router route folder is renamed or removed.

## Global Side Effects
- **Outbound Network Integrations**: SMTP email delivery (`POST /api/contact`), IndexNow submissions to `https://api.indexnow.org/indexnow` (`POST /api/indexnow` & `postbuild`), Google Analytics (`gtag.js`, gated behind inline Consent Mode v2 default-`denied` bootstrap in `src/app/layout.tsx`), opt-in Google AdSense (`adsbygoogle.js`, rendered **only** when valid `NEXT_PUBLIC_ADSENSE_PUB_ID` is set), Meta/Instagram Graph API (`graph.facebook.com` / `graph.instagram.com`), and embedded Google Maps (`<iframe>` on `/iletisim`).
- **Third-Party External Links**: Direct `tel:`, `mailto:`, WhatsApp (`wa.me`), Instagram, Google Ad Settings/ICO links (on legal policy pages), and attribution links.

## System Verification
- Run: `pnpm run arch:check`, `pnpm test`, `pnpm run build`
