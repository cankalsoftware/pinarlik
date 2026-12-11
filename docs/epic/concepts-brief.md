# Concepts Brief & EGM Stress-Test Record (`pinarlik.com`)

- **Project**: `pinarlik.com` (Pınarlık Doğal Gıda Ürünleri + CevizIQ Showcase)
- **Date**: 2026-12-10
- **Stage**: Aligned via EGM Brainstorm + `/grill-me` — Epics & Stories Generated
- **Target File Scope Guardrail**: Pure frontend storefront (sale by phone/WhatsApp `0532 373 96 05`, no DB/CMS/cart/payments/auth), while CevizIQ mobile app remains in development.

---

## 1. Anchored Project Hypothesis

`pinarlik.com` serves as Pınarlık's zero-database Next.js 16 showcase storefront for Denizli/Tavas natural agricultural products (sale strictly by phone/WhatsApp and contact inquiry) alongside a pre-launch public showcase for the **CevizIQ** mobile application (`/CevizIQ`). Because future enhancements (live Instagram syncing, CevizIQ app store launch, and optional future commerce) risk introducing hidden operational failures, expectation mismatches, and scope creep on developer handover, all work must be decomposed into strictly bounded, ADR-aligned Epics with explicit `Out of Scope` locks.

---

## 2. Target Personas

- **Retail Direct Buyers (Perakende Alıcılar)**: Families and health-conscious consumers browsing Chetner walnuts, sun-dried plums, and honey who order via phone/WhatsApp (`0532 373 96 05`).
- **Wholesale Buyers (Toptan Alıcılar)**: Restaurants, bakeries, patisseries, and bulk buyers requesting sack/box quotes via phone or `/iletisim`.
- **CevizIQ Prospective Users (Yetiştiriciler & Toptancılar)**: Walnut growers (beginner to expert) and wholesale buyers evaluating `/CevizIQ` before public Google Play / App Store release.
- **Handover Developer / Maintainer**: Next engineer or AI coding agent onboarding onto `pinarlik.com` who needs zero-ambiguity scope limits, env var requirements, and security/copy guardrails.

---

## 3. EGM 7-Lens Brainstorm Reviewer Status & Deduplicated Risk Matrix

### Reviewer Status

| Goldfish Lens | Subagent Type | Status |
| :--- | :--- | :--- |
| **1. Contrarian / YAGNI** | `egm-zoom-out` | `completed` |
| **2 & 5. Cost, Quota Economics & SRE** | `egm-design` | `completed` |
| **3. UX & Handover Comprehension** | `egm-comprehension` | `completed` |
| **4. Codebase & Migration Grounding** | `egm-codebase-details` | `completed` |
| **6. Tech Debt & Implementation Readiness** | `egm-implementation-readiness` | `completed` |
| **Structural Scope Decomposition** | `egm-structural` | `completed` |
| **7. Inventive Catalyst (TRIZ)** | `egm-inventive-catalyst` | `completed` |

### Deduplicated Prioritized Findings (`Blocker` → `Major` → `Nit`)

#### 🔴 `[EGM-01]` Fake "Live" Instagram Sync Misleads Both Owner & Visitors (`Blocker`)
- **Raised By**: Contrarian/YAGNI, Cost & SRE, UX/Handover, Codebase/Migration, Inventive Catalyst
- **Observed Evidence**:
  - `src/app/api/instagram/route.ts` sets `export const dynamic = "force-dynamic"` yet executes **zero** network calls — it returns static `INSTAGRAM_POSTS` from `src/data/instagram.ts` (containing hardcoded counts, future labels like `"Eylül 2026"`, and 8/10 `postUrl` values pointing to the profile root).
  - `src/hooks/useInstagramFeed.ts` fires `fetch("/api/instagram")` on every client mount despite already initializing state with `INSTAGRAM_POSTS`, burning dynamic serverless invocations for static data.
  - `src/components/InstagramFeed.tsx` and `src/components/GalleryClient.tsx` advertise *"Dinamik Canlı Instagram Akışı"*, *"Canlı Bağlantılı"*, *"Instagram ile canlı senkronize"*, and render Refresh buttons that re-fetch identical static JSON.
  - Meanwhile, `.env.local` has a stale `NEXT_PUBLIC_INSTAGRAM_HANDLE=pinarlikdogalgida` that does not match `INSTAGRAM_HANDLE = "pinarlik_dogal_gida_urunleri"` in `src/data/instagram.ts`, while `Navbar.tsx` and `src/data/faq.ts` hardcode the handle directly.
- **v2 Trap**: Unauthenticated Instagram scraping gets blocked by Meta; official Graph API URLs (`scontent-*.cdninstagram.com`) expire and won't match local `/images/...` paths in `GalleryClient.tsx:mergeInstagramFeed`.

#### 🔴 `[EGM-02]` Silent Customer Lead Loss When SMTP Is Unconfigured (`Blocker`)
- **Raised By**: Cost & SRE, UX/Handover, Codebase/Migration
- **Observed Evidence**:
  - In `src/lib/contactService.ts`, when `SMTP_HOST`/`SMTP_USER`/`SMTP_PASS` are absent or placeholder, `processContactSubmission` returns HTTP `200` (`deliveredVia: "fallback"`) and `src/app/api/contact/route.ts` tells the visitor their inquiry succeeded — while `contactService.ts` only logs `{ timestamp, productInterest, hasEmail }` and discards the customer's name, phone, and message.
  - No `.env.example` exists in the repository to tell a handover engineer which `SMTP_*` variables or `INDEXNOW_ADMIN_TOKEN` are mandatory in production.

#### 🔴 `[EGM-03]` Proposed `EPIC-05` Blurs Product Scope with Non-Shipping Governance & Shared Modules Lack Single Owners (`Blocker`)
- **Raised By**: Structural, Tech Debt/Readiness
- **Observed Evidence**:
  - Including `AGENTS.md`, `.agents/rules/`, `EGM.md`, and `docs/adrs/` inside a product Epic (`EPIC-05`) mixes non-shipping developer workflow rules into customer-facing Epics alongside shipped CSP/rate-limit security.
  - Five overlapping documentation trees (`AGENTS.md`, `EGM.md`, `docs/adrs/`, `openspec/`, `.specify/`) compete unless `docs/epic/README.md` is designated the single scope authority and registered in `.agents/rules/governance-and-workflow.md`.
  - Cross-cutting modules (`src/proxy.ts`, `src/lib/seo.ts`, `src/components/JsonLd.tsx`, `src/data/site.ts`) need a single primary-owner Epic plus read-only consumer rules, and flat `US-001` IDs will collide during updates unless prefixed per Epic (`US-101`, `US-201`, etc.).

#### 🟡 `[EGM-04]` Public `/indexnow` Page Exposes Admin Auth Prompt & Pollutes Sitemap (`Major`)
- **Raised By**: Contrarian/YAGNI, Cost & SRE, UX/Handover, Codebase/Migration
- **Observed Evidence**:
  - `src/lib/seo.ts` includes `/indexnow` inside `SITE_PAGES`, which puts an internal operator dashboard (`src/components/IndexNowClient.tsx` asking for `INDEXNOW_ADMIN_TOKEN`) into `sitemap.xml`, `INDEXNOW_URLS`, and `public/llms.txt`.
  - `src/app/api/indexnow/route.ts` `POST` returns HTTP `200` even when upstream `api.indexnow.org` returns non-OK (`result.success === false`), and exposes raw `error.message` on thrown exceptions.
  - `src/lib/indexnowService.ts:resolveIndexNowUrls` uses `item.startsWith(SITE_URL)`, which would allow `https://www.pinarlik.com.evil.tld/...`.

#### 🟡 `[EGM-05]` CevizIQ Showcase Signals Store-Ready Release Without Store Links or Subpath Redirects (`Major`)
- **Raised By**: Contrarian/YAGNI, UX/Handover, Codebase/Migration, Structural
- **Observed Evidence**:
  - `/CevizIQ` (`src/app/CevizIQ/page.tsx`) emits `SoftwareApplication` JSON-LD (`softwareVersion: "1.0.0"`, `operatingSystem: "Android, iOS"`, `price: "0"`) without download URLs, while UI buttons route only to `#arayuz-galerisi` and WhatsApp *"Erken Erişim & Bilgi"*. No clear pre-release FAQ explains when/how users can install it.
  - `src/proxy.ts` matches only 4 exact paths (`/ceviziq`, `/cevizIQ`, `/walnutIQ`, `/walnutiq`); future App Store / Play Store privacy or account-deletion subpaths (e.g., `/ceviziq/gizlilik`) would 404.

#### 🟡 `[EGM-06]` Per-Instance Rate Limiter Bypassable & Serverless Cold-Start Reset (`Major`)
- **Raised By**: Contrarian/YAGNI, Cost & SRE, Codebase/Migration
- **Observed Evidence**:
  - `src/lib/rateLimit.ts` stores fixed-window counters in an in-process `Map` (`MAX_BUCKETS = 2000` with FIFO key eviction) and `getClientIp()` trusts raw `x-forwarded-for`, allowing header spoofing and serverless isolate resets. Either accept it explicitly as single-instance friction backed by platform WAF/Cloudflare, or upgrade when multi-instance scaling demands shared state.

#### 🟡 `[EGM-07]` Drift Risk Between `src/data/*`, `page.tsx` Flagship Cards, and Static `public/llms*.txt` (`Major`)
- **Raised By**: Contrarian/YAGNI, Codebase/Migration, Tech Debt/Readiness, Inventive Catalyst
- **Observed Evidence**:
  - `public/llms.txt` and `public/llms-full.txt` duplicate product catalogs, contact numbers, and CevizIQ summaries manually (missing newer `CEVIZIQ_FAQ` items like `Hartley`/`Tulare`/`Serr` and sensor-optional details).
  - `src/app/page.tsx` lines 100–261 hardcode 2 flagship product cards instead of reading from `src/data/products.ts`, and emits the full `ItemList` schema already emitted by `/urunler`.

#### 🟡 `[EGM-08]` Unresolved `Navbar.tsx` ESLint Failure, Stale Rules, Zero Tests & Unconditional Global AdSense (`Major`)
- **Raised By**: Contrarian/YAGNI, Cost & SRE, UX/Handover, Codebase/Migration, Tech Debt/Readiness
- **Observed Evidence**:
  - `src/components/Navbar.tsx` lines 24–26 fail full `pnpm run lint` (`react-hooks/set-state-in-effect`), while `.agents/rules/quality-and-security.md` and `.agents/rules/lessons-learned.md` still list the already-fixed `InstagramFeed.tsx` issue.
  - `package.json` has zero automated tests even though `contactService.ts`, `indexnowService.ts`, and `rateLimit.ts` already expose DI interfaces built for testing.
  - `src/app/layout.tsx` loads AdSense globally on all routes, broadening CSP (`'unsafe-inline'`, ad-network domains) and risking CLS/conversion interference on direct-call sales pages.
  - Copy hygiene drift: `"senkronize"` appears in `GalleryClient.tsx` and parenthetical English translations appear on `/indexnow`.

---

## 4. Inventive Resolutions (TRIZ Contradiction Eliminations)

1. **Fresh Instagram Farm Photos Without Fragile Scraping or Backend DB**:
   - *Option A (TRIZ Extraction + Preliminary Action)*: Run a scheduled GitHub Action (or local/CI script) using the official **Instagram Graph API** (or curated batch import) that downloads images to `public/images/instagram/` and updates `src/data/instagram.ts` before deploy — eliminating dynamic lambda cost, expired `cdninstagram.com` links, and Meta blocking.
   - *Option B (TRIZ Honesty / YAGNI Now)*: Until Graph API credentials exist, delete `/api/instagram` + `useInstagramFeed.ts` and reword UI copy honestly as curated bahçe/Instagram highlights (*"Bahçemizden Seçili Kareler"*).
2. **Zero-Framework Bloat vs. Security Regression Safety (`no testing` vs. `reliability`)**:
   - Even if v1 excludes Jest/Vitest/Playwright dependencies, built-in `node:test` contract checks or a scripted ephemeral HTTP smoke script can verify `proxy.ts`, `contactService.ts`, and `indexnowService.ts` in seconds with zero `package.json` runtime dependencies (or stay explicitly `Out of Scope` in v1 by user choice and logged as `Deferred`).
3. **Static Crawler-Ready `llms*.txt` Without Manual Drift**:
   - Either replace hand-edited `public/llms*.txt` with build-time static route handlers (`src/app/llms.txt/route.ts` + `llms-full.txt/route.ts` with `dynamic = "force-static"`) OR a `prebuild` script syncing `public/llms*.txt` directly from `src/data/*`.

---

## 5. `/grill-me` Resolved Decision Log

| # | Decision Branch / Trade-Off | Resolved Choice | Rationale & Resulting Action |
| :--- | :--- | :--- | :--- |
| 1 | **Instagram Feed Strategy (`[EGM-01]`)** | Option A: Plan real **Instagram Graph API** integration in `.env.local` (`NEXT_PUBLIC_INSTAGRAM_HANDLE=pinarlik_dogal_gida_urunleri` updated) | Keep shipped curated photos static in v1 without fragile scraping; track official Meta Business Graph API + build/ISR snapshot sync as `Planned` story `US-190` in `EPIC-01`. |
| 2 | **SMTP Unconfigured Behavior (`[EGM-02]`)** | Remove silent HTTP `200` fallback; fail explicitly with `503` when SMTP is unconfigured and add `.env.example` | Prevents silent customer lead loss in production while guiding visitors to call/WhatsApp `0532 373 96 05`; `SMTP_*` variables verified active in local env. |
| 3 | **Structural Scope Mixing & Shared Module Ownership (`[EGM-03]`)** | Review structure immediately after creating `docs/epic/` files | Shared modules (`src/data/site.ts`, `src/lib/seo.ts`, `src/proxy.ts`, `src/lib/contactService.ts`) assigned single primary Epic owners in `docs/epic/README.md`; all stories prefixed by Epic (`US-1xx..US-5xx`). |
| 4 | **`/indexnow` Admin Surface & Sitemap Pollution (`[EGM-04]`)** | Exclude `/indexnow` from `SITE_PAGES`/`sitemap.xml`/`llms.txt`, mark `noindex`, enforce exact `URL.origin`, propagate upstream errors | Prevents search crawlers from indexing operator auth forms and stops host-prefix spoofing or false HTTP `200` on failed IndexNow submissions. |
| 5 | **CevizIQ Pre-Release Clarity (`[EGM-05]`)** | Add CevizIQ development-notice & Google Play waitlist pop-up modal; remove `softwareVersion: "1.0.0"` until release | Keeps visitors informed that CevizIQ is actively under development while capturing Google Play launch notification emails via hardened `POST /api/contact`. |
| 6 | **Shipped Runtime Security vs. Handover Governance (`[EGM-03]`)** | Separate shipped runtime controls into `EPIC-05`; anchor handover docs in `docs/epic/README.md` | Keeps `EPIC-05` strictly tied to runtime HTTP/API security & code quality (`US-501..590`), while developer governance rules live in the Handover Hub. |

---

## 6. Confirmed v1 Out-of-Scope Boundaries (Pre-Locked)

- No backend database or external CMS (static TypeScript catalogs in `src/data/`).
- No online shopping cart, checkout, payment gateway, or fixed product retail prices (orders strictly via phone/WhatsApp `0532 373 96 05` and `/iletisim` form).
- No customer user accounts, login, or public links to any private/internal portal.
- No automated unit/E2E test suite in v1 (`pnpm exec eslint` + `pnpm run build` + HTTP smoke gate).
- Turkish-only customer-facing UI (zero internal technical jargon or English translations in public copy).
