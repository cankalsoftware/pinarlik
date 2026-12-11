# Project Scope, Epics & Developer Handover (`pinarlik.com`)

> **Last Verified**: 2026-12-10  
> **Lifecycle Mode**: As-Built Reverse-Mapped + Planned Future Phases  
> **Purpose**: Authoritative baseline for project boundaries, epics, user stories, scope-creep prevention, and developer handover.

## 1. Project Story & Problem Statement

`pinarlik.com` is the official digital storefront for **Pınarlık Doğal Gıda Ürünleri** (Denizli / Tavas) and the public showcase for the **CevizIQ** mobile application (`/CevizIQ`). Customers discover natural farm products (Chetner walnuts, butterfly walnut kernels, sun-dried plums, raw honey, seasonal greenhouse produce, and village pantry staples) and initiate purchases directly via telephone (`0532 373 96 05`), WhatsApp, or the `/iletisim` inquiry form — without any backend database, online cart, checkout, or fixed retail price display.

---

## 2. In-Scope vs. Explicitly Out-of-Scope

| Area / Capability | Status (`In Scope` / `Out of Scope` / `Deferred`) | Owner / Location | Notes |
| :--- | :--- | :--- | :--- |
| Brand storefront & agricultural catalog (no prices/cart) | In Scope (Shipped) | [EPIC-01](./EPIC-01-brand-storefront-and-catalog.md) | Static TypeScript catalog (`src/data/`) |
| Live Instagram Graph API post sync (`@pinarlik_dogal_gida_urunleri`) | In Scope (Shipped) | [US-190](./stories/US-190-live-instagram-graph-api-sync.md) | Server-side Meta Graph API fetch (`src/lib/instagramService.ts`) + safe fallback |
| CevizIQ mobile showcase + pre-release dev notice & waitlist modal | In Scope (Shipped) | [EPIC-02](./EPIC-02-ceviziq-mobile-showcase.md) | Explains app is in development; Google Play notify-me email form |
| Google Play / App Store links & store privacy subpaths (`/ceviziq/*`) | Planned (On Store Launch) | [US-290](./stories/US-290-ceviziq-store-launch-readiness.md) | Blocked until public Play Store / App Store release |
| Phone, WhatsApp & SMTP inquiry / waitlist delivery | In Scope (Shipped) | [EPIC-03](./EPIC-03-customer-inquiry-and-conversion.md) | Strict SMTP delivery (`503` when unconfigured, zero lead loss) |
| SEO, JSON-LD, sitemap, `llms*.txt` & auto-IndexNow on deploy | In Scope (Shipped) | [EPIC-04](./EPIC-04-seo-aeo-geo-and-indexnow.md) | Automated via Vercel `postbuild` (`scripts/submit-indexnow.mjs`); no `/indexnow` UI route |
| Runtime HTTP security headers, proxy redirects, rate limiting, anti-bot | In Scope (Shipped) | [EPIC-05](./EPIC-05-runtime-security-and-resilience.md) | Shipped runtime security controls only |
| Backend database / CMS / admin CRUD panel | Out of Scope | Logged in `docs/project-log.md` | Deferred to a future phase beyond static frontend |
| Online shopping cart, payment gateway & fixed product prices | Out of Scope | Logged in `docs/project-log.md` | Pure sales via phone/WhatsApp (`0532 373 96 05`) |
| Customer login / public links to any private or internal portal | Out of Scope | `.agents/rules/brand-and-copy.md` | Explicitly forbidden in public code and copy |
| Automated unit/E2E test runner (`vitest`, `playwright`, etc.) | Out of Scope (v1) | Confirmed in `concepts-brief.md` | Verified via ESLint, `next build`, hygiene scan & HTTP smoke checks |
| Internal technical jargon or English translations in Turkish UI | Out of Scope | `.agents/rules/brand-and-copy.md` | Never expose banned technical terms in public UI |

---

## 3. Shared Module Single-Owner Matrix

Cross-cutting runtime modules belong to **one primary Epic**; other Epics may consume their exports read-only and must coordinate changes with the owning Epic:

| Shared Module | Primary Owner | Read-Only Consumers | Guardrail / Invariant |
| :--- | :--- | :--- | :--- |
| `src/data/site.ts` (`SITE_CONTACT`, `buildWhatsAppUrl`) | [EPIC-01](./EPIC-01-brand-storefront-and-catalog.md) | `EPIC-02`, `EPIC-03`, `EPIC-04` | Single source of truth for phone, WhatsApp, email, and address |
| `src/lib/seo.ts` & `src/components/JsonLd.tsx` | [EPIC-04](./EPIC-04-seo-aeo-geo-and-indexnow.md) | `EPIC-01`, `EPIC-02`, `EPIC-03` | Canonical `SITE_PAGES` (7 public routes only; `/indexnow` excluded) |
| `src/lib/contactService.ts` & `POST /api/contact` | [EPIC-03](./EPIC-03-customer-inquiry-and-conversion.md) | `EPIC-02` (`US-205` waitlist) | Reuses rate limit, honeypot, timing check, HTML escape & strict SMTP |
| `src/proxy.ts` & `src/lib/rateLimit.ts` | [EPIC-05](./EPIC-05-runtime-security-and-resilience.md) | `EPIC-02`, `EPIC-03`, `EPIC-04` | All redirects live in `src/proxy.ts` (`ADR-0001`), never `next.config.ts` |

---

## 4. Epic Index

| Epic ID | Title | Status | Priority | Linked Stories |
| :--- | :--- | :--- | :--- | :--- |
| [EPIC-01](./EPIC-01-brand-storefront-and-catalog.md) | Brand Storefront, Harvest Identity & Natural Catalog | Done | P0 | [US-101](./stories/US-101-home-and-brand-pages.md), [US-102](./stories/US-102-product-catalog-and-modal.md), [US-103](./stories/US-103-gallery-and-curated-instagram.md), [US-190](./stories/US-190-live-instagram-graph-api-sync.md) |
| [EPIC-02](./EPIC-02-ceviziq-mobile-showcase.md) | CevizIQ Mobile Showcase & Pre-Launch Waitlist | In Progress | P0 | [US-201](./stories/US-201-ceviziq-showcase-and-screens.md), [US-202](./stories/US-202-ceviziq-personas-and-faq.md), [US-205](./stories/US-205-ceviziq-dev-notice-waitlist-modal.md), [US-290](./stories/US-290-ceviziq-store-launch-readiness.md) |
| [EPIC-03](./EPIC-03-customer-inquiry-and-conversion.md) | Direct Phone/WhatsApp Conversion & Reliable Inquiry Delivery | Done | P0 | [US-301](./stories/US-301-contact-page-and-direct-order-ctas.md), [US-302](./stories/US-302-contact-form-and-smtp-delivery.md) |
| [EPIC-04](./EPIC-04-seo-aeo-geo-and-indexnow.md) | Search, AI Answer Engine (AEO/GEO) & Hardened IndexNow | Done | P1 | [US-401](./stories/US-401-central-seo-metadata-and-jsonld.md), [US-402](./stories/US-402-sitemap-robots-and-llms-feeds.md), [US-403](./stories/US-403-indexnow-admin-submission-hardening.md) |
| [EPIC-05](./EPIC-05-runtime-security-and-resilience.md) | Runtime Security Hardening, Routing & Code Quality | In Progress | P0 | [US-501](./stories/US-501-security-headers-and-csp.md), [US-502](./stories/US-502-proxy-redirects-and-api-rate-limiting.md), [US-503](./stories/US-503-api-anti-bot-and-input-sanitization.md), [US-590](./stories/US-590-lint-and-rule-drift-cleanup.md) |

---

## 5. Scope-Creep Change Control Protocol

1. Do **not** implement unapproved features, databases, fixed product pricing, or UI/API additions outside the linked Epics and Stories.
2. Any new request must be checked against Section 2 (`Out of Scope`) first:
   - **Deferred / Future Idea**: Record in `docs/project-log.md` under `## Key Ideas & Backlog` without touching `src/`.
   - **Approved Scope Expansion**: Run `/grill-me` on impact & trade-offs, create or update the numbered Epic/Story in `docs/epic/`, and add or link an ADR in `docs/adrs/` before writing code.
3. Update story `status` (`Planned` -> `In Progress` -> `Done`) and affected `src/**/EGM.md` files in the same commit that ships the change.

---

## 6. Developer Handover Checklist & Reading Order

Developer governance and workflow documentation live here (separate from shipped runtime controls in `EPIC-05`):

1. Read [AGENTS.md](../../AGENTS.md) and `.agents/rules/` (`brand-and-copy.md`, `seo-and-geo.md`, `quality-and-security.md`, `governance-and-workflow.md`) for workspace rules and verification commands.
2. Read [docs/adrs/README.md](../adrs/README.md) (`## Agent Guardrails (Non-Negotiable)`) before modifying architecture, redirects, security gates, or shared constants.
3. Review [concepts-brief.md](./concepts-brief.md) to see the 7-lens EGM stress-test findings and `/grill-me` resolved decisions.
4. Review [.env.example](../../.env.example) for required runtime environment variables (`SMTP_*`, `INDEXNOW_ADMIN_TOKEN`, `NEXT_PUBLIC_INSTAGRAM_HANDLE`, `NEXT_PUBLIC_SITE_URL`) without ever committing `.env.local`.
5. Inspect root [EGM.md](../../EGM.md) and co-located `src/**/EGM.md` package contracts for current exported interfaces and invariants.
6. Check [docs/project-log.md](../project-log.md) for chronological decisions and backlog referrals.
