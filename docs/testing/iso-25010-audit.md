# ISO/IEC 25010:2023 Product Quality Audit (`pinarlik.com`)

> **Audit Date**: 2026-12-27  
> **Standard**: **ISO/IEC 25010:2023** (9 Characteristics)  
> **Posture**: Evidence-backed assessment combining static inspection, `24/24` `node:test` (`5×` determinism), StrykerJS `63.73%`, Playwright + `@axe-core/playwright` (`12/12`), Lighthouse CI (`3` routes), `arch:check`, `lint`, and `next build`.  
> **Companion Documents**: [test-strategy-and-matrix.md](./test-strategy-and-matrix.md) · [gate-05-quality-readiness-signoff.md](./gate-05-quality-readiness-signoff.md)

---

## 1. Project Profile
- **Application**: `pinarlik.com` (Pınarlık Doğal Gıda Ürünleri storefront & CevizIQ showcase)
- **Stack**: `Next.js 16.3.8` (App Router, Turbopack), `React 19.2.8`, `TypeScript 5`, `pnpm 10.5.2`, `nodemailer 10.0.13`, `lucide-react 1.49.0`, `dependency-cruiser 18.9.1`, `@stryker-mutator/core 10.2.0`, `@playwright/test 1.66.1`, `@axe-core/playwright 4.14.1`, `@lhci/cli 0.18.0`
- **App Type**: Stateless zero-database web storefront with `3` serverless API routes and `src/proxy.ts`

---

## 2. 9-Pillar ISO/IEC 25010:2023 Scorecard

| # | Characteristic (2023) | Status | Key Observed Evidence | Top Finding / Note |
| :-: | :--- | :---: | :--- | :--- |
| 1 | **Functional Suitability** *(incl. Documentation & Claim Grounding)* | **Pass** | `7` canonical public routes built cleanly, `24/24` unit tests (`5/5` determinism), `12/12` Playwright E2E, `SEO=100` across `/`, `/urunler`, `/iletisim`, clean `ItemList` JSON-LD (`TC-19`), `US-290` deferred | Zero dead routes or fabricated features observed. |
| 2 | **Performance Efficiency** | **Pass** | Lighthouse CI (`0` errors, `0` warnings): **`/`** LCP **`928 ms`**, CLS **`0`**, Perf `93` · **`/urunler`** LCP **`960 ms`**, CLS **`0`** · **`/iletisim`** LCP **`964 ms`**, CLS **`0.0824`** (`next/font/google` `display: "optional"`, deferred AdSense `lazyOnload`, slide-0 SSR `HeroCarousel`) | Homepage LCP improved `3167 ms` → `928 ms` (`3.4×` faster). Single-run lab `TBT` showed local variance (`328–4601 ms`) — verify field `INP` in CrUX post-deploy. |
| 3 | **Compatibility** | **Pass** | Responsive breakpoints verified in real Chromium (`360px`, `768px`, `1280px`, overflow `<= 2px`), `docs/ux/web-tokens.css` parity (`2/2` pass), CSP aligned with `remotePatterns` (`next.config.ts:5-59`), Graph API pinned `v22.0` | Windows PowerShell 5.1 `;` chaining documented; CI runs Ubuntu Linux. |
| 4 | **Interaction Capability** *(Accessibility & Usability)* | **Pass** | Lighthouse A11y: **`/` `98`**, **`/urunler` `98`**, **`/iletisim` `100`**; `@axe-core/playwright` (`wcag2a`, `wcag2aa`): **`0` critical & `0` serious violations** across all `4` routes (enforced by test assertions); modal `Escape` dismissal verified | Darkened `--primary-600`, `--accent-terracotta`, `--text-light`, `.badge-gold`, and footer copyright color resolved all `color-contrast` violations. |
| 5 | **Reliability** | **Pass** | Strict SMTP fail-closed `503`/`500` (`TC-05`, `TC-24`), StrykerJS `63.73%` (`239` killed / `136` survived) on `contactService.ts`, Instagram static fallback (`TC-13`), non-blocking `postbuild` skip | Zero silent lead drops. Live Vercel SMTP TLS handshake requires prod env verification (`G5-10`). |
| 6 | **Security** *(delegated to OWASP 2025/2026)* | **Pass** | Prod CSP verified live **without `'unsafe-eval'`**, HSTS/XFO/nosniff/Permissions-Policy verified via Playwright, `src/proxy.ts` rate limiting, honeypot + exact `2000ms` guard (`TC-21`), zero-PII error log spy (`TC-24`), `timingSafeEqual` admin token (`TC-08`), CI Semgrep OSS SAST | Production CSP retains `'unsafe-inline'` for Google scripts / `styled-jsx` compatibility — accepted trade-off. |
| 7 | **Maintainability** *(delegated to `code-standards`)* | **Pass** | `0` ESLint errors, `0` `dependency-cruiser` violations (`scripts/.dependency-cruiser.mjs`, `68` modules / `221` deps), `24/24` unit tests (`5/5` determinism), `4` boundary `EGM.md` files, `ADR-0001`–`0003`, CI `code-health.yml` + `pr-review.yml` | Pure service layers enable zero-mock-framework testing and fast StrykerJS mutation runs. |
| 8 | **Flexibility** *(Portability & Scalability)* | **Partial** | Env-driven `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_ADSENSE_PUB_ID` (`src/lib/seo.ts:6-34`), `INDEXNOW_KEY`, `SMTP_*`, `INSTAGRAM_ACCESS_TOKEN`; pinned `pnpm@10.5.2` + `pnpm-lock.yaml` | In-memory `Map` rate limiter (`src/lib/rateLimit.ts:19`) and `feedCache` (`src/lib/instagramService.ts:91`) are per-instance under multi-region serverless scaling. |
| 9 | **Safety** | **Pass** | Bounded `MAX_BUCKETS = 2000`, `429` + `Retry-After`, fail-closed `503`, TLS `rejectUnauthorized` default true (`src/lib/contactService.ts:295`), Bearer-only Graph API auth, zero PII in logs (`TC-24`), pre-release waitlist notice (`US-205`) | Zero private portal links or secrets committed. |

---

## 3. Detailed Findings (`Partial` Pillars Only)

### `PERF-01` — Resolved (Lab LCP `928 ms`, CLS `0`); Monitor Field `INP`
- **Status**: **Resolved locally (`G5-13`)** — `next/font/google` (`display: "optional"`), deferred AdSense (`lazyOnload`), and slide-0-only SSR in `HeroCarousel.tsx` brought homepage LCP from `3167 ms` to **`928 ms`** with **`CLS = 0`**. Monitor real user `INP` via Search Console CrUX after deploy (single-run lab TBT varied between `186–4601 ms` on `/iletisim`).

### `INT-01` — Resolved (`0` Critical, `0` Serious WCAG Violations)
- **Status**: **Resolved (`G5-14`)** — Updated `--primary-600`, `--accent-terracotta`, `--text-light` (synced in both `src/app/globals.css` and `docs/ux/web-tokens.css`), `.badge-gold`, and `Footer.tsx` copyright foreground. `@axe-core/playwright` now asserts **`0` critical and `0` serious** violations across `/`, `/urunler`, `/CevizIQ`, and `/iletisim` (Lighthouse A11y: **`98 / 98 / 100`**).

### `FLEX-01` — Process-Local Rate-Limit & Instagram Feed State
- **2023 Subcharacteristic**: Scalability
- **Location**: [`src/lib/rateLimit.ts`](../../src/lib/rateLimit.ts#L19), [`src/lib/instagramService.ts`](../../src/lib/instagramService.ts#L91)
- **Evidence**: `buckets` (`Map`) and `feedCache` reside in Node process memory.
- **Impact**: Acceptable for low-traffic v1 (`ADR-0002` zero-DB baseline); revisit only if traffic or bot volume grows significantly.

---

## 4. Prioritized Improvement Map

| Priority | Pillar | Actionable Improvement | Target Files | Effort |
| :---: | :--- | :--- | :--- | :---: |
| **P1** | Reliability / Safety | Confirm live Vercel `SMTP_HOST` / TLS certificate config so `/api/contact` succeeds end-to-end without weakening TLS defaults | Vercel Environment Variables | `S` |
| **P2** | Performance Efficiency | Monitor real-user field `INP` / `LCP` in Google Search Console CrUX after deploy (lab TBT showed single-run variance) | Search Console CrUX | `S` |
| **P2** | Maintainability / Mutation | Add `waitlist` `phone: 41` and `message: 4001` tests (`contactService.ts:124-125`) and banned-jargon check (`GAP-08`) | `tests/contactService.test.ts`, `tests/` | `S` |
| **P2** | Flexibility | Adopt shared edge KV / Upstash rate limiter only if serverless traffic scales beyond single-isolate tolerance | `src/lib/rateLimit.ts`, `src/proxy.ts` | `M` |
