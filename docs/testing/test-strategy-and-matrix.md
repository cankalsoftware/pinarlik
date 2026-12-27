# ISTQB Test Strategy & Requirement Traceability Matrix (`pinarlik.com`)

> **Last Verified**: 2026-12-27  
> **Standard Alignment**: **ISTQB CTFL v4.0** (Risk-Based Testing, 7-Layer Stage 7 Pyramid, Test Design Techniques, Bidirectional Traceability)  
> **Source of Truth**: `tests/*.test.ts`, `tests/e2e/*.spec.ts`, `scripts/.dependency-cruiser.mjs`, `tests/config/stryker.config.mjs`, `tests/config/playwright.config.ts`, `tests/config/lighthouserc.cjs`, `package.json`, `docs/adrs/`, and `docs/epic/`

---

## 1. System Under Test & Risk-Based Scope

`pinarlik.com` is a **stateless, zero-database Next.js `16.3.8` App Router storefront** (`tr-TR`) for **Pınarlık Doğal Gıda Ürünleri** and the **CevizIQ** mobile showcase (`/CevizIQ`). Because there is **no** customer login, database, online cart, checkout, or payment custody (`ADR-0002`, `ADR-0003`), testing effort prioritizes:

| Risk Priority | Risk Area | Traced ADRs / Epics | Primary Verification Layer |
| :---: | :--- | :--- | :--- |
| **P0** | Silent loss of inquiries/waitlist leads or PII leaked to server logs on SMTP failure | `ADR-0003`, `EPIC-02`, `EPIC-03` | `tests/contactService.test.ts` (`TC-01`–`TC-05`, `TC-20`–`TC-24`) + StrykerJS |
| **P0** | Unauthorized `/api/indexnow`, spam abuse, invalid redirects, or missing CSP/security headers | `ADR-0001`, `ADR-0003`, `EPIC-04`, `EPIC-05` | `tests/indexnowService.test.ts`, `tests/rateLimit.test.ts`, `tests/e2e/api-and-proxy.spec.ts` |
| **P0** | AI/developer architectural layer drift (e.g., UI importing `nodemailer` or `src/data/` importing React) | `ADR-0001`–`0003` | `scripts/.dependency-cruiser.mjs` (`AF-01`–`AF-06`) |
| **P1** | Broken Google Search Console structured data (`Product`/`Offer` without price) or canonical mismatch | `EPIC-04`, `US-401`, `US-402` | `tests/seo.test.ts` (`TC-18`–`TC-19`), `tests/e2e/api-and-proxy.spec.ts` |
| **P1** | Responsive layout overflow, modal `Escape` traps, WCAG AA contrast gaps, or mobile LCP regressions | `EPIC-01`, `EPIC-02`, `docs/ux/` | `tests/e2e/funnel-and-responsive.spec.ts`, `tests/e2e/accessibility.spec.ts`, Lighthouse CI |
| **P1** | Instagram Graph API outage or missing token crashing `/galeri`, or leaking token in query string | `EPIC-01`, `US-190`, `ADR-0003` | `tests/instagramService.test.ts` (`TC-11`–`TC-14`) |
| **P2** | CSS design token drift between UX spec (`docs/ux/web-tokens.css`) and runtime (`src/app/globals.css`) | `docs/ux/` | `tests/designTokens.test.ts` (`TC-06`–`TC-07`) |

---

## 2. 7-Layer Stage 7 Test Architecture & Status

| Layer | Tooling | Current Status | Notes |
| :-: | :--- | :---: | :--- |
| **1. Charter & Matrix** | `docs/testing/web-test-charter.md`, `test-strategy-and-matrix.md` | **Active** | EP/BVA partitions, SBTM charters (`CH-01`–`CH-06`), smoke vs. regression exit criteria |
| **2. Unit, Boundary, 5× Determinism & Mutation** | `node:test` (`24/24`), `scripts/run-determinism-loop.mjs` (`5/5`), `@stryker-mutator/core@10.2.0` | **Active** | `63.73%` mutation score on `src/lib/contactService.ts` (`239` killed / `136` survived; `60%` threshold met) |
| **3. Integration, Fuzz & Zero-PII Logs** | `tests/contactService.test.ts` (`TC-24` log spy) + `tests/e2e/api-and-proxy.spec.ts` | **Active** | Live `next start` checks for `308`, CSP, `400` fuzz, honeypot `200`, `401`/`503`, `404 /indexnow`, GEO feeds. Bruno kept optional (`Not Added`). |
| **4. GUI, Responsive Snapshots & Accessibility** | `@playwright/test@1.66.1` + `@axe-core/playwright@4.14.1` | **Active (`12/12`)** | Real CSS breakpoints (`360px`/`768px`/`1280px`), overflow `<= 2px`, PNG snapshots, **`0` critical & `0` serious WCAG violations** enforced |
| **5. Performance & Architectural Regression** | `@lhci/cli@0.18.0` (`tests/config/lighthouserc.cjs`) + `scripts/.dependency-cruiser.mjs` | **Active (`k6` N/A)** | All CWV budgets pass (**`/`** LCP **`928 ms`**, CLS **`0`**; **`/urunler`** LCP **`960 ms`**, CLS **`0`**; **`/iletisim`** LCP **`964 ms`**, CLS **`0.0824`**). **`k6` intentionally omitted**. |
| **6. ML Evaluation** | — | **`N/A`** | **Not applicable — `pinarlik.com` ships no ML model.** |
| **7. Reporting & Gate 05 Sign-Off** | `pnpm run test:all` (`test-results/test-run-YYYY-MM-DD-results.md` + `latest-results.md`) + Playwright HTML + `.lighthouseci/` + `iso-25010-audit.md` + `gate-05` | **Active** | Zero ReportPortal/Kiwi TCMS servers. Gate 05 currently **`Conditional Pass`** pending live Vercel SMTP & post-deploy GSC check. |

---

## 3. Automated Unit, Boundary, Fuzz & PII-Log Matrix (`24/24` Passing as of `2026-12-27`)

| ID | Test File | Exact `node:test` Case Title | ISTQB Design Technique | Traced Epic / Story / ADR | Status |
| :---: | :--- | :--- | :--- | :--- | :---: |
| `TC-01` | `tests/contactService.test.ts` | `escapeHtml and sanitizeHeaderValue neutralize HTML and CRLF injection` | Negative / Security Input Partitioning | `EPIC-05`, `US-503`, `ADR-0003` | Pass |
| `TC-02` | `tests/contactService.test.ts` | `validateContactPayload validates regular inquiries and ceviziq-waitlist payloads` | Equivalence Partitioning | `EPIC-02`, `EPIC-03`, `US-205`, `US-302` | Pass |
| `TC-03` | `tests/contactService.test.ts` | `checkContactBotSignals distinguishes honeypot, too_fast, and human timing` | Decision Table / Boundary Value Analysis | `EPIC-05`, `US-503`, `ADR-0003` | Pass |
| `TC-04` | `tests/contactService.test.ts` | `buildContactEmail skips tel anchor when phone has no digits and escapes HTML` | Boundary / Negative Testing | `EPIC-03`, `US-302`, `US-503` | Pass |
| `TC-05` | `tests/contactService.test.ts` | `processContactSubmission handles honeypot, unconfigured 503, SMTP success, and SMTP error` | State / Fail-Closed Decision Table | `EPIC-03`, `US-302`, `ADR-0003` | Pass |
| `TC-06` | `tests/designTokens.test.ts` | `every :root token in docs/ux/web-tokens.css matches src/app/globals.css verbatim` | Contract / Parity Verification | `docs/ux/web-tokens.css`, `EPIC-01` | Pass |
| `TC-07` | `tests/designTokens.test.ts` | `every :root custom property in src/app/globals.css is tracked in docs/ux/web-tokens.css` | Bidirectional Parity Verification | `docs/ux/web-tokens.css`, `EPIC-01` | Pass |
| `TC-08` | `tests/indexnowService.test.ts` | `verifyIndexNowAdminToken fails closed on missing config and rejects invalid tokens` | Auth Decision Table / Security Negative | `EPIC-04`, `US-403`, `ADR-0003` | Pass |
| `TC-09` | `tests/indexnowService.test.ts` | `resolveIndexNowUrls enforces exact SITE_URL origin match and falls back to INDEXNOW_URLS` | Equivalence Partitioning / Origin Validation | `EPIC-04`, `US-403`, `ADR-0003` | Pass |
| `TC-10` | `tests/indexnowService.test.ts` | `submitIndexNowUrls maps HTTP 202 as success and non-OK upstream as failure` | Equivalence Partitioning (HTTP Status) | `EPIC-04`, `US-403` | Pass |
| `TC-11` | `tests/instagramService.test.ts` | `extractHashtags and formatTurkishPostDate normalize captions and timestamps` | Equivalence Partitioning / Normalization | `EPIC-01`, `US-190` | Pass |
| `TC-12` | `tests/instagramService.test.ts` | `mapGraphMediaToPost uses thumbnail_url for VIDEO and rejects raw non-HTTPS images` | Negative / Fallback Partitioning | `EPIC-01`, `US-190`, `ADR-0003` | Pass |
| `TC-13` | `tests/instagramService.test.ts` | `getInstagramFeed returns curated fallback when token is missing or placeholder` | Fail-Safe / Degradation Testing | `EPIC-01`, `US-103`, `US-190` | Pass |
| `TC-14` | `tests/instagramService.test.ts` | `getInstagramFeed sends Bearer token for EAA account, caches, and respects cooldown` | State Transition / Time Boundary + Security | `EPIC-01`, `US-190`, `ADR-0003` | Pass |
| `TC-15` | `tests/rateLimit.test.ts` | `getClientIp extracts first x-forwarded-for address and falls back cleanly` | Equivalence Partitioning | `EPIC-05`, `US-502`, `ADR-0001` | Pass |
| `TC-16` | `tests/rateLimit.test.ts` | `checkRateLimit enforces cap within window and resets after window expires` | Boundary Value Analysis (Window & Cap) | `EPIC-05`, `US-502`, `ADR-0001` | Pass |
| `TC-17` | `tests/rateLimit.test.ts` | `checkRateLimit evicts expired or oldest buckets without throwing under burst keys` | Capacity / Eviction Boundary (`2050 > 2000`) | `EPIC-05`, `US-502`, `ADR-0001` | Pass |
| `TC-18` | `tests/seo.test.ts` | `buildPageMetadata aligns homepage canonical trailing slash with SITE_PAGES` | Contract / Canonical Parity | `EPIC-04`, `US-401`, `US-402` | Pass |
| `TC-19` | `tests/seo.test.ts` | `buildCatalogItemListJsonLd emits clean ListItem schema without bare Product or price-less Offer` | Schema Compliance / Negative Testing | `EPIC-04`, `US-401`, `ADR-0002` | Pass |
| `TC-20` | `tests/contactService.test.ts` | `validateContactPayload enforces exact EP/BVA max-length boundaries (max vs max+1)` | Boundary Value Analysis (`120`/`40`/`160`/`4000` vs `+1`) | `EPIC-02`, `EPIC-03`, `US-205`, `US-302` | Pass |
| `TC-21` | `tests/contactService.test.ts` | `checkContactBotSignals enforces exact MIN_HUMAN_SUBMIT_MS boundary` | Boundary Value Analysis (`1999ms` vs `2000ms`) | `EPIC-05`, `US-503`, `ADR-0003` | Pass |
| `TC-22` | `tests/contactService.test.ts` | `validateContactPayload handles pairwise optional emails and Turkish/English Unicode names` | Pairwise + Locale Unicode Partitioning | `EPIC-03`, `US-302`, `brand-and-copy.md` | Pass |
| `TC-23` | `tests/contactService.test.ts` | `validateContactPayload rejects negative fuzz payloads and whitespace-only fields` | Negative / Light Fuzz Testing | `EPIC-03`, `EPIC-05`, `US-503` | Pass |
| `TC-24` | `tests/contactService.test.ts` | `processContactSubmission logs zero PII on 503 unconfigured and 500 SMTP errors` | Security / Privacy Log Canary (`console.error` spy) | `ADR-0003`, `EPIC-03`, `EPIC-05` | Pass |

---

## 4. Playwright E2E, Accessibility & Lighthouse CI Matrix (`12/12` + `3/3` URLs)

| Suite / Tool | Coverage | Observed Result (`2026-12-27`) |
| :--- | :--- | :--- |
| `tests/e2e/api-and-proxy.spec.ts` | `308` redirects (`/ceviziq`, `/cevizIQ`, `/walnutIQ`, `/walnutiq`), prod CSP (no `'unsafe-eval'`) & headers, `POST /api/contact` fuzz/honeypot, `GET /api/instagram`, `POST /api/indexnow` (`401`/`503`), `404 /indexnow`, GEO feeds & sitemap | **`5/5` passed** |
| `tests/e2e/funnel-and-responsive.spec.ts` | `/` → `/urunler` → `ProductDetailModal` (`Escape`) → `/iletisim` honeypot submit; `/CevizIQ` waitlist modal auto-open + `Escape`; real CSS breakpoints (`360px`, `768px`, `1280px`), zero overflow, PNG snapshots (`test-results/snapshots/`) | **`3/3` passed** |
| `tests/e2e/accessibility.spec.ts` | `@axe-core/playwright` (`wcag2a`, `wcag2aa`) on `/`, `/urunler`, `/CevizIQ`, `/iletisim` | **`4/4` passed (`0` critical, `0` serious)** |
| `tests/config/lighthouserc.cjs` (`scripts/run-lighthouse.mjs`) | Real Chromium CWV & scores on `/`, `/urunler`, `/iletisim` | **All budgets passed (`0` errors, `0` warnings)** — **`/`**: Perf `93`, A11y `98`, SEO `100`, LCP `928 ms`, CLS `0` · **`/urunler`**: Perf `77` *(TBT spike)*, A11y `98`, SEO `100`, LCP `960 ms`, CLS `0` · **`/iletisim`**: Perf `68` *(TBT spike)*, A11y `100`, SEO `100`, LCP `964 ms`, CLS `0.0824` |
| `tests/config/stryker.config.mjs` | Targeted mutation spot-check on `src/lib/contactService.ts` | **`63.73%`** (`239` killed, `136` survived, `0` timeout, `0` errors; regular `contact` `MAX_FIELD_LENGTHS` `100%` killed) |

---

## 5. Architectural Fitness Function Matrix (`scripts/.dependency-cruiser.mjs`)

Run via `pnpm run arch:check` (verified `2026-12-27`: `68` modules, `221` dependencies, `0` violations).

| Rule ID | `dependency-cruiser` Rule Name | Constraint Enforced | Severity | Traced ADR | Status |
| :---: | :--- | :--- | :---: | :--- | :---: |
| `AF-01` | `no-circular` | Zero circular module imports anywhere in `src/` | `error` | `ADR-0002` | Pass |
| `AF-02` | `types-layer-pure` | `src/types/` must not import `data`, `lib`, `hooks`, `components`, `app`, `react`, `next`, or `nodemailer` | `error` | `ADR-0002` | Pass |
| `AF-03` | `data-layer-pure` | `src/data/` must not import `components`, `hooks`, `lib`, `app`, `react`, `next`, or `nodemailer` | `error` | `ADR-0002` | Pass |
| `AF-04` | `lib-no-ui-or-app` | `src/lib/` must not import `components`, `hooks`, `app`, or `react` | `error` | `ADR-0002` | Pass |
| `AF-05` | `ui-and-hooks-no-server-internals` | `src/components/` and `src/hooks/` must not import `src/app/api`, `nodemailer`, or server-only services (`contactService`, `indexnowService`, `instagramService`, `rateLimit`) | `error` | `ADR-0002`, `ADR-0003` | Pass |
| `AF-06` | `proxy-no-ui-or-smtp` | `src/proxy.ts` must not import `components`, `hooks`, `app`, or `nodemailer` | `error` | `ADR-0001` | Pass |

---

## 6. Remaining Open Gaps & Maintenance Notes

| Gap ID | Remaining Item | Notes |
| :---: | :--- | :--- |
| `GAP-06` | Live Vercel production SMTP delivery (`POST /api/contact`) & live Instagram token health | Cannot be tested safely inside local unit/E2E runs without real prod SMTP credentials; confirm post-deploy on `https://www.pinarlik.com`. |
| `GAP-08` | Automated banned-jargon / `src/data/site.ts` single-source check & `waitlist` `phone`/`message` `max+1` mutation check | `2` survived waitlist length lines (`contactService.ts:124-125`) are quick follow-ups to lift StrykerJS further. |
| `GAP-09` | Lab single-run TBT variance on `/iletisim` & `/urunler` under local AdSense iframe | Previous run measured `186–198 ms`; latest single-run spiked to `1099–4601 ms` — confirm via field CrUX `INP`. |
| `GAP-10` | Field `INP <= 200 ms` (CrUX / Real User Monitoring) | Lab Lighthouse reports `TBT` (`106–198 ms`) as a proxy; true `INP` requires real user telemetry on production. |
