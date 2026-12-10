---
id: ADR-0002
title: Layered MVC Services, Custom Hooks, and Single-Source Constants
status: Accepted
date: 2026-12-10
applies_to:
  - src/data/
  - src/lib/
  - src/hooks/
  - src/app/api/
  - src/components/
supersedes: null
---

# ADR-0002: Layered MVC Services, Custom Hooks, and Single-Source Constants

## Context
During early rapid iteration, contact numbers/emails were duplicated over 50 times across 24 files, `POST /api/contact` mixed HTTP handling with inline HTML templating and direct Nodemailer transport, gallery/Instagram views duplicated client fetch effects, and `/CevizIQ/page.tsx` grew above 1,100 lines with inline content arrays. A disciplined MVC/SOLID/DRY boundary prevents drift and keeps components testable.

## Decision
Organize `src/` into clear one-way layers (`View -> Hook/Controller -> Service/Data`):
1. **Single-Source Site Constants (`src/data/site.ts`)**: Canonical `SITE_CONTACT`, `buildWhatsAppUrl`, `PRIMARY_NAV_LINKS`, and `CONTACT_EXTRA_INQUIRY_OPTIONS`.
2. **Pure Data Models (`src/data/*`)**: Serializable domain catalogs (`products.ts`, `cevizIQ.ts`, `faq.ts`, `gallery.ts`, `instagram.ts`, `timeline.ts`) without React or icon library imports; UI icon lookup (`src/components/ceviziq/iconMap.ts`) stays in the View layer.
3. **Thin API Controllers (`src/app/api/*/route.ts`) & Injectable Services (`src/lib/*Service.ts`)**: Route handlers only parse/map HTTP requests and delegate validation, formatting, timeouts, and external adapters to `src/lib/contactService.ts` and `src/lib/indexnowService.ts`.
4. **Shared Client Hooks (`src/hooks/`) & Server-First Pages**: Shared `/api/instagram` syncing lives in `useInstagramFeed`; App Router pages (`page.tsx`, `CevizIQ/page.tsx`) remain Server Components composing smaller leaf `"use client"` islands (`FeaturedProductsGrid`, `CevizIQShowcase`, `ContactForm`, `GalleryClient`, `InstagramFeed`, `IndexNowClient`).

## Consequences
- **Positive**: Updating contact details, navigation links, or products propagates cleanly without multi-file edits; pure validation/email logic is decoupled from HTTP and SMTP transport.
- **Trade-offs**: Changes to exports or invariants must update the directory's co-located `EGM.md`.

## Agent Guardrails (Non-Negotiable)
- **MUST NOT**: Hardcode business phone (`0532 373 96 05` / `+905323739605`), email (`bilgi@pinarlik.com`), or `https://wa.me/...` strings outside `src/data/site.ts`.
- **MUST NOT**: Import React, JSX, or `lucide-react` inside `src/data/*`, or import View components from `src/lib/*` / `src/data/*`.
- **MUST**: Keep `src/app/api/*/route.ts` thin; place payload validation, external HTTP fetch adapters (with explicit timeouts), and templating inside `src/lib/*`.
- **MUST NOT**: Add `"use client"` to top-level App Router page files (`src/app/**/page.tsx`) or nest `ProductDetailModal` inside `ProductCard`.
- **MUST**: Update affected co-located `EGM.md` files whenever exported symbols, props, or side effects change.

## Verification
- `Select-String` duplication check outside `src/data/site.ts` returns `0` matches for hardcoded phone, email, or `wa.me` literals.
- Targeted ESLint across modified files and `pnpm run build` exit `0`.
