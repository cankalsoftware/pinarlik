# Pınarlık (`pinarlik.com`) Blueprint

## System Overview
Repository root blueprint for **Pınarlık Doğal Gıda Ürünleri** (`pinarlik.com`), a Next.js 16 App Router and TypeScript web application showcasing Pınarlık's natural Denizli/Tavas agricultural products and the **CevizIQ** mobile application (`/CevizIQ`), alongside SEO/AEO/GEO metadata, Schema.org JSON-LD, and IndexNow integration.

## Local Interface & Invariants
- `[next.config.ts:nextConfig]` - Configures `images.remotePatterns` (`images.unsplash.com`, `**.instagram.com`, `**.cdninstagram.com`, `**.fbcdn.net`, `instagram.com`) and serves baseline `headers()` (`Content-Security-Policy` allowing `'unsafe-eval'` strictly when `NODE_ENV !== "production"`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`) on `/(.*)`; redirects must **not** be placed here.
- `[src/proxy.ts:proxy]` - Normalizes legacy/lowercase `/CevizIQ` aliases (`308`) and enforces per-IP `POST` rate limits on `/api/contact` (`5 / 10 min`) and `/api/indexnow` (`10 / 15 min`).
- `[eslint.config.mjs:eslintConfig]` - Combines `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript` while ignoring `.next/**`, `out/**`, `build/**`, and `next-env.d.ts`.

## Subdirectories & Boundary Contracts
- `src/lib`: [./src/lib/EGM.md](./src/lib/EGM.md) - SEO/JSON-LD builders, contact validation & SMTP adapter, IndexNow service, in-memory rate limiter, and live Meta/Instagram Graph API adapter.
- `src/app/api`: [./src/app/api/EGM.md](./src/app/api/EGM.md) - HTTP route handlers (`/api/contact`, `/api/indexnow`, `/api/instagram`).
- `src/components`: [./src/components/EGM.md](./src/components/EGM.md) - Reusable storefront UI components, modals, and modular `/CevizIQ` sections.

## Global Invariants
- **Canonical Redirects & API Rate Limits**: Handle route case normalization/legacy redirects (`308`) and per-IP `POST` rate limiting on `/api/contact` and `/api/indexnow` in `[src/proxy.ts:proxy]`, never in `next.config.ts`.
- **Admin Gate on IndexNow Writes**: `POST /api/indexnow` requires `INDEXNOW_ADMIN_TOKEN` via `x-indexnow-token` or `Authorization: Bearer` header (`./src/app/api/EGM.md`); `scripts/submit-indexnow.mjs` handles automatic post-deploy submissions on Vercel production builds.
- **No Static Product Pricing**: Public UI components and JSON-LD product offers direct inquiries to phone/WhatsApp (`0532 373 96 05`) without hardcoded retail prices (`./src/components/EGM.md`, `./src/lib/EGM.md`).
- **SEO / AI Feed Synchronization**: Keep `[src/lib/seo.ts:SITE_PAGES]`, `[src/lib/seo.ts:INDEXNOW_URLS]`, `sitemap.xml`, `JsonLd`, and `public/llms*.txt` aligned across route and catalog updates (`./src/lib/EGM.md`).
- **Build Cache Hygiene**: Delete `.next` before running `pnpm run build` whenever an App Router route folder is renamed or removed so stale `.next/dev/types/validator.ts` entries do not fail TypeScript checks.

## Global Side Effects
- **Outbound Network Integrations**: SMTP email delivery (`POST /api/contact`), IndexNow submissions to `https://api.indexnow.org/indexnow` (`POST /api/indexnow`), Google Analytics (`gtag.js`), Google AdSense (`adsbygoogle.js`), and embedded Google Maps (`<iframe>` on `/iletisim`).
- **Third-Party External Links**: Direct `tel:`, `mailto:`, WhatsApp (`wa.me`), Instagram, and attribution links across UI components and pages.

## System Verification
- Run: `pnpm run build`
