# SEO, AEO, GEO & Metadata Sync Rules

## 1. Keep Central Registry & AI Feeds Synchronized
Whenever a route, product, or major FAQ changes, verify and update:
- `src/lib/seo.ts` (`SITE_PAGES`, `INDEXNOW_URLS`, metadata/JSON-LD builders)
- `src/components/JsonLd.tsx` (`Organization` / `AgriculturalBusiness` + `WebSite` `@graph`)
- `public/llms.txt` and `public/llms-full.txt`
- Page-level `FAQPage` JSON-LD (for example, keep `faqSchema` in `src/app/CevizIQ/page.tsx` matched to all visible FAQ cards, including `#kimler-icin`)

## 2. Next.js 16 Technical Conventions
- **Redirects**: Put case-normalization and legacy slug redirects in `src/proxy.ts` (`proxy` export), never in `next.config.ts`.
- **Google AdSense**: Keep the AdSense script in `src/app/layout.tsx` as a native `<script async>` tag inside `<head>` (do not switch to `next/script`, which emits a `data-nscript` warning).
- **IndexNow**: Vercel production deploys automatically submit all canonical sitemap URLs (`postbuild` -> `scripts/submit-indexnow.mjs`). The manual `/indexnow` web page has been removed; `/api/indexnow` (`src/app/api/indexnow/route.ts`) remains available behind `INDEXNOW_ADMIN_TOKEN`. Always keep `SITE_PAGES` accurate so `sitemap.xml` and `INDEXNOW_URLS` stay synchronized.
