# Project Scope, Epics & Developer Handover (`pinarlik.com`)

> **Last Verified**: 2026-12-16  
> **Lifecycle Mode**: As-Built Reverse-Mapped + Planned Future Phases  
> **Purpose**: Authoritative baseline for project boundaries, Portfolio MoSCoW ceiling, WSJF Now–Next–Later horizons, PESTEL invariants, feasibility, risk management, delivery plan, epics, user stories, scope-creep prevention, and developer handover.

## 1. Project Story & Problem Statement

`pinarlik.com` is the official digital storefront for **Pınarlık Doğal Gıda Ürünleri** (Denizli / Tavas) and the public showcase for the **CevizIQ** mobile application (`/CevizIQ`). Customers discover natural farm products (Chetner walnuts, butterfly walnut kernels, sun-dried plums, raw honey, seasonal greenhouse produce, and village pantry staples) and initiate purchases directly via telephone (`0532 373 96 05`), WhatsApp, or the `/iletisim` inquiry form — without any backend database, online cart, checkout, or fixed retail price display.

---

## 2. In-Scope, Portfolio MoSCoW Boundaries (<= 60% Must Ceiling) & Negative Scope Fence

| Area / Capability | MoSCoW (`Must` / `Should` / `Could` / `Won't`) | Effort % | WSJF Horizon (`Now` / `Next` / `Later`) | Owner / Location | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Brand storefront & agricultural catalog (no prices/cart) | Must Have | `25%` | Now (Shipped) | [EPIC-01](./EPIC-01-brand-storefront-and-catalog.md) | Static TypeScript catalog (`src/data/`) |
| Phone, WhatsApp & SMTP inquiry / waitlist delivery | Must Have | `15%` | Now (Shipped) | [EPIC-03](./EPIC-03-customer-inquiry-and-conversion.md) | Strict SMTP delivery (`503` when unconfigured, zero lead loss) |
| Runtime HTTP security headers, proxy redirects, rate limiting, anti-bot | Must Have | `15%` | Now (Shipped) | [EPIC-05](./EPIC-05-runtime-security-and-resilience.md) | **Total Must Have = `55%` (`<= 60%` ceiling)** |
| CevizIQ mobile showcase + pre-release dev notice & waitlist modal | Should Have | `15%` | Now (Shipped) | [EPIC-02](./EPIC-02-ceviziq-mobile-showcase.md) | Explains app is in development; Google Play notify-me email form |
| SEO, JSON-LD, sitemap, `llms*.txt` & auto-IndexNow on deploy | Should Have | `15%` | Now (Shipped) | [EPIC-04](./EPIC-04-seo-aeo-geo-and-indexnow.md) | **Total Should Have = `30%`**; Vercel `postbuild` (`scripts/submit-indexnow.mjs`) |
| Live Instagram Graph API post sync (`@pinarlik_dogal_gida_urunleri`) | Could Have | `10%` | Now (Shipped) | [US-190](./stories/US-190-live-instagram-graph-api-sync.md) | Server-side Meta Graph API (`src/lib/instagramService.ts`) + safe fallback |
| Google Play / App Store links, store privacy subpaths (`/ceviziq/*`) & `llms*.txt` automation (`US-590`) | Could Have | `5%` | Next (Planned) | [US-290](./stories/US-290-ceviziq-store-launch-readiness.md), [US-590](./stories/US-590-lint-and-rule-drift-cleanup.md) | **Total Could Have = `15%`**; blocked until public store release |
| Backend database / CMS / admin CRUD panel | Won't Have (Phase 1) | `0%` | Later / Deferred | [docs/project-log.md](../project-log.md) | Deferred beyond static frontend (`ADR-0002`) |
| Online shopping cart, payment gateway & fixed product prices | Won't Have (Phase 1) | `0%` | Later / Negative Fence | [docs/project-log.md](../project-log.md) | Avoids payment/PCI custody; pure sales via `0532 373 96 05` |
| Customer login / public links to any private or internal portal | Won't Have (Phase 1) | `0%` | Negative Fence | [brand-and-copy.md](../../.agents/rules/brand-and-copy.md) | Explicitly forbidden in public code and copy (`ADR-0003`) |
| Zero-dependency unit tests (`node:test` for `src/lib/*`, boundary/fuzz/PII-log + `5×` determinism) | Must / Could | `Included` | Now (Shipped) | `tests/*.test.ts`, `scripts/run-determinism-loop.mjs` | Zero extra runtime packages; `24/24` passing (`5/5` determinism runs) + targeted StrykerJS (`63.73%` on `contactService.ts`) |
| Browser E2E, `@axe-core/playwright`, responsive snapshots & Lighthouse CI (`@lhci/cli`) | Could Have | `Included` | Now (Shipped) | `tests/e2e/*.spec.ts`, `tests/config/playwright.config.ts`, `tests/config/lighthouserc.cjs` | `12/12` Playwright passing; real CWV measured via Lighthouse CI (`k6` remains `Won't Have` to avoid overlapping Playwright + Lighthouse on a static rate-limited site) |
| Internal technical jargon or English translations in Turkish UI | Won't Have (Phase 1) | `0%` | Negative Fence | [brand-and-copy.md](../../.agents/rules/brand-and-copy.md) | Never expose banned technical terms in public UI |

> **PESTEL Invariants Summary (`docs/adrs/`):**
> - **Political / Legal**: Privacy-minimal zero-database storefront (no persistent customer DB storage or KVKK/GDPR compliance portal bloat, no payment/PCI custody, no unapproved medical claims, no private portal exposure — enforced by `ADR-0003`).
> - **Economic**: Low-cost serverless/static Vercel deployment without paid SaaS CMS/DB subscriptions; fluctuating farm harvest prices handled directly over phone/WhatsApp (`0532 373 96 05`) instead of static online price tags (`ADR-0002`).
> - **Social**: 100% farmer-friendly Turkish copy free of internal developer acronyms (`IoT`, `SQLite`, `Tuya`, `YZ`, `AR`, `B2B`, `offline-first`) or English parenthetical translations.
> - **Technological**: Next.js 16 App Router using `src/proxy.ts` (`ADR-0001`), strict production CSP & security headers (`next.config.ts`), fail-closed `INDEXNOW_ADMIN_TOKEN` + automatic `postbuild` IndexNow (`ADR-0003`), and Bearer-only Meta Graph API reads with curated static fallback.
> - **Environmental / Geographic**: Grounded in Denizli / Tavas (`Pınarlık Mahallesi`) seasonal walnut, plum, and honey harvest cycles and reliable on-the-go mobile usability for rural growers and wholesale buyers.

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

| Epic ID | Title | MoSCoW | Horizon | Status | Priority | Required ADRs | Linked Stories |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [EPIC-01](./EPIC-01-brand-storefront-and-catalog.md) | Brand Storefront, Harvest Identity & Natural Catalog | Must / Could | Now | Done | P0 | `ADR-0002` | [US-101](./stories/US-101-home-and-brand-pages.md), [US-102](./stories/US-102-product-catalog-and-modal.md), [US-103](./stories/US-103-gallery-and-curated-instagram.md), [US-190](./stories/US-190-live-instagram-graph-api-sync.md) |
| [EPIC-02](./EPIC-02-ceviziq-mobile-showcase.md) | CevizIQ Mobile Showcase & Pre-Launch Waitlist | Should / Could | Now / Next | In Progress | P0 | `ADR-0001`, `ADR-0002`, `ADR-0003` | [US-201](./stories/US-201-ceviziq-showcase-and-screens.md), [US-202](./stories/US-202-ceviziq-personas-and-faq.md), [US-205](./stories/US-205-ceviziq-dev-notice-waitlist-modal.md), [US-290](./stories/US-290-ceviziq-store-launch-readiness.md) |
| [EPIC-03](./EPIC-03-customer-inquiry-and-conversion.md) | Direct Phone/WhatsApp Conversion & Reliable Inquiry Delivery | Must | Now | Done | P0 | `ADR-0002`, `ADR-0003` | [US-301](./stories/US-301-contact-page-and-direct-order-ctas.md), [US-302](./stories/US-302-contact-form-and-smtp-delivery.md) |
| [EPIC-04](./EPIC-04-seo-aeo-geo-and-indexnow.md) | Search, AI Answer Engine (AEO/GEO) & Hardened IndexNow | Should | Now | Done | P1 | `ADR-0002`, `ADR-0003` | [US-401](./stories/US-401-central-seo-metadata-and-jsonld.md), [US-402](./stories/US-402-sitemap-robots-and-llms-feeds.md), [US-403](./stories/US-403-indexnow-admin-submission-hardening.md) |
| [EPIC-05](./EPIC-05-runtime-security-and-resilience.md) | Runtime Security Hardening, Routing & Code Quality | Must / Could | Now / Next | In Progress | P0 | `ADR-0001`, `ADR-0003` | [US-501](./stories/US-501-security-headers-and-csp.md), [US-502](./stories/US-502-proxy-redirects-and-api-rate-limiting.md), [US-503](./stories/US-503-api-anti-bot-and-input-sanitization.md), [US-590](./stories/US-590-lint-and-rule-drift-cleanup.md) |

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
3. Review [concepts-brief.md](./concepts-brief.md), [feasibility-study.md](./feasibility-study.md), [swot-risk-register.md](./swot-risk-register.md), and [delivery-plan.md](./delivery-plan.md) to understand stress-tested risks, technical/unit-economic feasibility, ISO 31000 mitigations, PERT/Monte Carlo schedules, and *why* `Won't Have` scope items were cut.
4. Review [.env.example](../../.env.example) for required runtime environment variables (`SMTP_*`, `INDEXNOW_ADMIN_TOKEN`, `NEXT_PUBLIC_INSTAGRAM_HANDLE`, `NEXT_PUBLIC_SITE_URL`) without ever committing `.env.local`.
5. Inspect the 4 boundary `EGM.md` contracts ([EGM.md](../../EGM.md), [src/lib/EGM.md](../../src/lib/EGM.md), [src/app/api/EGM.md](../../src/app/api/EGM.md), [src/components/EGM.md](../../src/components/EGM.md)), [Project Personas](../personas/README.md), [UX/UI Blueprints](../ux/README.md), [Architecture Diagrams](../architecture/diagrams/README.md), [YAML Contracts](../architecture/contracts/README.md), and [Testing & Quality Docs](../testing/README.md) for audience profiles, UX journeys/wireframes, exported interfaces, visual flows, machine-enforceable schemas, and quality gates.
6. Check [docs/project-log.md](../project-log.md) for chronological decisions and backlog referrals.
