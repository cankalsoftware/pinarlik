# src

## Overview
Primary application source directory for `pinarlik.com` (Next.js 16 App Router, TypeScript), containing the Next.js 16 proxy middleware (`src/proxy.ts`), routes/API handlers, reusable UI components, static domain catalogs, SEO/JSON-LD utilities, and shared TypeScript types.

## Interface
- `[proxy.ts:proxy]` - Next.js 16 request proxy handler redirecting `/ceviziq`, `/cevizIQ`, `/walnutIQ`, and `/walnutiq` (case-insensitive `/ceviziq` or `/walnutiq` when not exact `/CevizIQ`) to canonical `/CevizIQ` with HTTP `308`.
- `[proxy.ts:config]` - Route matcher configuration (`matcher: ["/ceviziq", "/cevizIQ", "/walnutIQ", "/walnutiq"]`).
- Subdirectories:
  - `app`: [./app/EGM.md](./app/EGM.md) - App Router layouts, pages, metadata routes, and `/api/*` endpoints.
  - `components`: [./components/EGM.md](./components/EGM.md) - 19 reusable client and server UI components.
  - `data`: [./data/EGM.md](./data/EGM.md) - Static TypeScript catalogs and single-source site constants (`site.ts`).
  - `hooks`: [./hooks/EGM.md](./hooks/EGM.md) - Reusable client-side React hooks (`useInstagramFeed`).
  - `lib`: [./lib/EGM.md](./lib/EGM.md) - SEO/JSON-LD builders (`seo.ts`), contact submission service (`contactService.ts`), and IndexNow submission adapter (`indexnowService.ts`).
  - `types`: [./types/EGM.md](./types/EGM.md) - Shared TypeScript domain interfaces (`Product`, `InstagramPost`, `TimelineMilestone`, `FAQItem`, `ContactFormData`).

## Invariants
- `[proxy.ts:proxy]` - Case-normalization and legacy slug redirects to `/CevizIQ` must live in `src/proxy.ts` with HTTP `308`, never in `next.config.ts` (prevents infinite redirect loops).

## Side Effects
- `[proxy.ts:proxy]` - Issues HTTP `308` permanent redirects on matched non-canonical `/CevizIQ` and legacy path requests.

## Verification
- Run: `pnpm exec eslint src/proxy.ts`
- Run: `pnpm run build`
