# Pınarlık (`pinarlik.com`) Blueprint

## System Overview
Repository root blueprint for **Pınarlık Doğal Gıda Ürünleri** (`pinarlik.com`), a Next.js 16 App Router and TypeScript web application showcasing Pınarlık's natural Denizli/Tavas agricultural products and the **CevizIQ** mobile application (`/CevizIQ`), alongside SEO/AEO/GEO metadata, Schema.org JSON-LD, and IndexNow integration.

## Local Interface & Invariants
- `[next.config.ts:nextConfig]` - Configures `images.remotePatterns` (`images.unsplash.com`, `**.instagram.com`, `**.cdninstagram.com`, `instagram.com`) and serves baseline `headers()` (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`) on `/(.*)`; redirects must **not** be placed here.
- `[eslint.config.mjs:eslintConfig]` - Combines `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript` while ignoring `.next/**`, `out/**`, `build/**`, and `next-env.d.ts`.

## Subdirectories & System Boundaries
- `src`: [./src/EGM.md](./src/EGM.md) - Application source code, Next.js 16 proxy (`src/proxy.ts`), App Router pages & `/api/*` handlers, UI components, React hooks (`src/hooks/`), data catalogs & site constants (`src/data/site.ts`), SEO/contact/IndexNow services (`src/lib/`), and domain types.

## Global Invariants
- **Canonical Redirects & API Rate Limits**: Handle route case normalization/legacy redirects and per-IP `POST` rate limiting on `/api/contact` and `/api/indexnow` in `[src/proxy.ts:proxy]` (`./src/EGM.md`).
- **Admin Gate on IndexNow Writes**: `POST /api/indexnow` requires `INDEXNOW_ADMIN_TOKEN` via `x-indexnow-token` or `Authorization: Bearer` header (`./src/app/api/indexnow/EGM.md`).
- **No Static Product Pricing**: Public UI components and JSON-LD product offers direct inquiries to phone/WhatsApp (`0532 373 96 05`) without hardcoded retail prices (`./src/components/EGM.md`, `./src/lib/EGM.md`).
- **SEO / AI Feed Synchronization**: Keep `[src/lib/seo.ts:SITE_PAGES]`, `[src/lib/seo.ts:INDEXNOW_URLS]`, `sitemap.xml`, `JsonLd`, and `public/llms*.txt` aligned across route and catalog updates (`./src/lib/EGM.md`, `./src/app/EGM.md`).
- **Build Cache Hygiene**: Delete `.next` before running `pnpm run build` whenever an App Router route folder is renamed or removed so stale `.next/dev/types/validator.ts` entries do not fail TypeScript checks.

## Global Side Effects
- **Outbound Network Integrations**: SMTP email delivery (`POST /api/contact`), IndexNow submissions to `https://api.indexnow.org/indexnow` (`POST /api/indexnow`), Google Analytics (`gtag.js`), Google AdSense (`adsbygoogle.js`), and embedded Google Maps (`<iframe>` on `/iletisim`).
- **Third-Party External Links**: Direct `tel:`, `mailto:`, WhatsApp (`wa.me`), Instagram, and attribution links across UI components and pages.

## System Verification
- Run: `pnpm run build`
