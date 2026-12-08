# src/app

## Overview
Next.js 16 App Router root layout, homepage, metadata endpoints (`manifest.ts`, `robots.ts`, `sitemap.ts`, `icon.tsx`, `apple-icon.tsx`), and child route/API subtrees for the Pınarlık website.

## Interface
- `[layout.tsx:viewport]` - Global Next.js `Viewport` configuration (`themeColor: "#1b4332"`).
- `[layout.tsx:metadata]` - Global root `Metadata` (`metadataBase`, title template, OpenGraph, Twitter, geo tags, AdSense account meta).
- `[layout.tsx:RootLayout]` - Root HTML shell (`lang="tr"`) linking `/llms.txt`, Google Analytics (`next/script`), Google AdSense (`<script async>`), `<JsonLd />`, `<Navbar />`, `<main>`, `<Footer />`, `<ScrollToTop />`, and `<FloatingCallBar />`.
- `[page.tsx:metadata]` - Homepage `Metadata` via `buildPageMetadata`.
- `[page.tsx:HomePage]` - Homepage Server Component emitting `WebPage`, `ItemList`, and `FAQPage` JSON-LD plus hero carousel, flagship product cards, featured product grid, value pillars, timeline, Instagram feed, FAQ, and CTA banner.
- `[manifest.ts:manifest]` - Web app manifest (`MetadataRoute.Manifest`).
- `[robots.ts:robots]` - Crawler rules allowing `*`, Googlebot, Bingbot, and AI search/assistant bots while disallowing `/api/`, referencing `${SITE_URL}/sitemap.xml`.
- `[sitemap.ts:sitemap]` - Generates `MetadataRoute.Sitemap` directly from `SITE_PAGES` (`@/lib/seo`).
- `[icon.tsx:size]`, `[icon.tsx:contentType]`, `[icon.tsx:Icon]` - 48x48 PNG app icon via `next/og` `ImageResponse`.
- `[apple-icon.tsx:size]`, `[apple-icon.tsx:contentType]`, `[apple-icon.tsx:AppleIcon]` - 180x180 PNG Apple touch icon via `next/og` `ImageResponse`.
- Subdirectories:
  - `api`: [./api/EGM.md](./api/EGM.md) - Backend API routes (`/api/contact`, `/api/indexnow`, `/api/instagram`).
  - `CevizIQ`: [./CevizIQ/EGM.md](./CevizIQ/EGM.md) - CevizIQ mobile application showcase page (`/CevizIQ`).
  - `galeri`: [./galeri/EGM.md](./galeri/EGM.md) - Photo gallery and Instagram feed page (`/galeri`).
  - `hakkimizda`: [./hakkimizda/EGM.md](./hakkimizda/EGM.md) - Farm story and about page (`/hakkimizda`).
  - `iletisim`: [./iletisim/EGM.md](./iletisim/EGM.md) - Contact, map, and order inquiry page (`/iletisim`).
  - `indexnow`: [./indexnow/EGM.md](./indexnow/EGM.md) - IndexNow, SEO, AEO & GEO management center (`/indexnow`).
  - `urunler`: [./urunler/EGM.md](./urunler/EGM.md) - Full natural products catalog page (`/urunler`).
  - `zaman-cizelgesi`: [./zaman-cizelgesi/EGM.md](./zaman-cizelgesi/EGM.md) - 6-period annual harvest and orchard care timeline (`/zaman-cizelgesi`).

## Invariants
- `[layout.tsx:RootLayout]` - Must keep Google AdSense as a native `<script async>` tag in `<head>` (not `next/script`) to avoid `data-nscript` warnings.
- `[robots.ts:robots]` - Must disallow `/api/` and reference `${SITE_URL}/sitemap.xml`.
- `[sitemap.ts:sitemap]` - Must derive all sitemap entries from `SITE_PAGES` (`@/lib/seo`) so canonical URLs match IndexNow.

## Side Effects
- `[layout.tsx:RootLayout]` - Loads external third-party scripts (`googletagmanager.com/gtag/js` and `pagead2.googlesyndication.com/pagead/js/adsbygoogle.js`) and renders global client navigation/chrome.

## Verification
- Run: `pnpm exec eslint src/app/layout.tsx src/app/page.tsx src/app/manifest.ts src/app/robots.ts src/app/sitemap.ts src/app/icon.tsx src/app/apple-icon.tsx`
- Run: `pnpm run build`
