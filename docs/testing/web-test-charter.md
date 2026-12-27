# Exploratory & EP/BVA Web Test Charter (`pinarlik.com`)

> **Last Verified**: 2026-12-27  
> **Method**: Hand-Worked **EP/BVA** Partitions + **SBTM** Exploratory Charters + Smoke vs. Regression Exit Criteria  
> **Traceability**: [docs/personas/README.md](../personas/README.md) (`P-01`–`P-08`), [docs/ux/README.md](../ux/README.md), [docs/epic/README.md](../epic/README.md), [docs/adrs/README.md](../adrs/README.md)

---

## 1. Charter Scope & Surface Map

- **Canonical Public Routes (`7`)**: `/`, `/urunler`, `/CevizIQ`, `/hakkimizda`, `/zaman-cizelgesi`, `/galeri`, `/iletisim`
- **Canonical Redirects (`4` via `src/proxy.ts`)**: `/ceviziq`, `/cevizIQ`, `/walnutIQ`, `/walnutiq` → HTTP `308 /CevizIQ`
- **API Endpoints (`3`)**: `POST /api/contact`, `GET /api/instagram`, `POST /api/indexnow`
- **Interactive Modals**: `ProductDetailModal` (`/urunler`), `CevizIQWaitlistModal` (`/CevizIQ`), Gallery/Instagram lightboxes
- **Observed Responsive Breakpoints**:
  - Compact Mobile (`360px`–`430px`): `.mobile-menu-btn` visible (`< 900px`), `.mobile-floating-bar` visible (`<= 768px`), `.desktop-nav` hidden
  - Medium Tablet (`768px`–`899px`): `.mobile-menu-btn` visible, `.mobile-floating-bar` visible at `<= 768px`
  - Expanded Desktop (`1280px+`): `.desktop-nav` visible (`>= 900px`), `.mobile-menu-btn` & `.mobile-floating-bar` hidden
- **Language & Brand Rules**: Turkish (`tr-TR`) farmer-friendly copy; **no** fixed prices, **no** shopping cart/login, **no** public links to any private/internal portal ([brand-and-copy.md](../../.agents/rules/brand-and-copy.md))

---

## 2. Hand-Worked EP / BVA Partition Table (`POST /api/contact` & Waitlist)

Grounded verbatim in `MAX_FIELD_LENGTHS` and `MIN_HUMAN_SUBMIT_MS` inside [`src/lib/contactService.ts`](../../src/lib/contactService.ts#L42-L54):

| Field / Input | Valid Partition (EP) | Invalid Partition (EP) | Exact Boundary Values (BVA) | Expected Outcome | Automated Test |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `fullName` | Non-empty trimmed string (`<= 120`) | Empty, whitespace `"   "`, non-string, `> 120` | `0`, `1`, `120`, `121` | `0`/`121` rejected (`400`); `1`/`120` accepted | `TC-02`, `TC-20`, `TC-23` |
| `phone` | Non-empty trimmed string (`<= 40`) | Empty, whitespace `"   "`, non-string, `> 40` | `0`, `1`, `40`, `41` | `0`/`41` rejected (`400`); `1`/`40` accepted | `TC-02`, `TC-20`, `TC-23` |
| `email` *(optional on `contact`; required on `ceviziq-waitlist`)* | Valid email (`<= 160`) or blank on `contact` | Missing `@`/domain, spaces, `> 160`, blank on `waitlist` | `""`, `"not-an-email"`, `160`, `161` | Invalid or `161` rejected (`400`) | `TC-02`, `TC-20`, `TC-22` |
| `productInterest` | Optional string (`<= 160`, defaults to `"Genel Bilgi"`) | `> 160` chars | `0`, `160`, `161` | `0` defaults cleanly; `161` rejected (`400`) | `TC-02`, `TC-20` |
| `message` | Non-empty trimmed string (`<= 4000`) | Empty, whitespace `"   "`, non-string, `> 4000` | `0`, `1`, `4000`, `4001` | `0`/`4001` rejected (`400`); `1`/`4000` accepted | `TC-02`, `TC-20`, `TC-23` |
| Unicode / CRLF | Turkish & English diacritics (`çğıİöşü`, `—`, `/`) | `\r\nBcc:` header injection, `<script>` HTML | `"Şükrü Çağlar — İğdır / Özgür Smith"`, `"x\r\nBcc:"` | Unicode preserved; CRLF stripped; HTML escaped | `TC-01`, `TC-04`, `TC-22` |
| `website` *(honeypot)* | Empty or whitespace `"   "` | Any non-empty URL/text | `""` vs `"http://spam.invalid"` | Bot silently absorbed (`200`), `0` SMTP calls | `TC-03`, `TC-05`, E2E |
| `formLoadedAt` | `>= 2000ms` elapsed (or absent/non-numeric) | `< 2000ms` elapsed | `1999ms` vs `2000ms` | `1999ms` → `too_fast` (`400`); `2000ms` → `ok` | `TC-03`, `TC-21`, E2E |

---

## 3. Smoke vs. Regression Exit Criteria

| Suite | Scope | Mandatory Exit Criteria |
| :--- | :--- | :--- |
| **Smoke Gate (Fast PR / Post-Deploy)** | `pnpm test`, `pnpm run arch:check`, `pnpm run lint`, `pnpm run build`, core `308` redirects & fail-closed API status | `24/24` unit tests pass, `0` `dependency-cruiser` violations, `0` ESLint errors, clean production build, `401`/`503` fail-closed verified |
| **Regression Gate (Release / Gate 05)** | Smoke + `pnpm run test:determinism` (`5×`), `pnpm run test:mutation` (targeted `contactService.ts`), `pnpm run test:e2e` (Playwright + `@axe-core/playwright` + snapshots), `pnpm run test:lighthouse` + live prod SMTP check | `5/5` determinism, mutation score `>= 60%`, `12/12` Playwright passing, `0` critical WCAG violations, CWV budgets reviewed, live prod SMTP verified |

---

## 4. Exploratory Test Charters (`CH-01`–`CH-06`)

### `CH-01` — Core Storefront, Catalog Browsing & `ProductDetailModal` Ergonomics
- **Personas**: `P-01`, `P-02`, `P-04` · **Scope**: `EPIC-01`, `US-101`, `US-102`, `ADR-0002` · **Timebox**: 20 min
- **Mission**: Verify `/`, `/urunler`, `/hakkimizda`, and `/zaman-cizelgesi` across `360px`, `768px`, and `1280px+` (zero fixed prices, zero cart UI, `ProductDetailModal` opens & dismisses via `Escape`, Turkish phone/WhatsApp CTAs visible).

### `CH-02` — Direct Conversion CTAs, `/iletisim` Form & Fail-Closed SMTP/Bot Guards
- **Personas**: `P-01`, `P-02`, `P-05`, `P-08` · **Scope**: `EPIC-03`, `EPIC-05`, `US-301`, `US-302`, `US-503`, `ADR-0003` · **Timebox**: 25 min
- **Mission**: Exercise `/iletisim` and `POST /api/contact` against EP/BVA table above, zero-PII error logs (`TC-24`), and fail-closed `503`/`500` fallback pointing to `0532 373 96 05`.

### `CH-03` — `/CevizIQ` Showcase, Case-Insensitive `308` Redirects & Pre-Launch Waitlist Modal
- **Personas**: `P-03`, `P-04` · **Scope**: `EPIC-02`, `US-201`, `US-202`, `US-205`, `ADR-0001`, `ADR-0003` · **Timebox**: 20 min
- **Mission**: Verify `/ceviziq`, `/cevizIQ`, `/walnutIQ`, `/walnutiq` → `308 /CevizIQ`, waitlist modal auto-open & `Escape` dismissal, and honest pre-release messaging (`US-290` deferred).

### `CH-04` — `/galeri` Live Instagram Sync vs. Curated Fallback & Video Handling
- **Personas**: `P-01`, `P-05` · **Scope**: `EPIC-01`, `US-103`, `US-190`, `ADR-0003` · **Timebox**: 15 min
- **Mission**: Exercise `/galeri` and `GET /api/instagram` under fallback and live token states; confirm HTTPS `thumbnail_url` for video posts, 60s refresh cooldown, and zero token exposure.

### `CH-05` — Security Headers, CSP, Rate Limiting & Fail-Closed `/api/indexnow`
- **Personas**: `P-06`, `P-08` · **Scope**: `EPIC-04`, `EPIC-05`, `US-403`, `US-501`, `US-502`, `ADR-0001`, `ADR-0003` · **Timebox**: 20 min
- **Mission**: Verify hardened prod headers (no `'unsafe-eval'`), `429` + `Retry-After` rate limiting, `401`/`503` fail-closed `/api/indexnow`, and `404` on removed `/indexnow` page.

### `CH-06` — SEO/AEO/GEO Feeds, Structured Data & Turkish Copy Hygiene
- **Personas**: `P-07`, `P-04` · **Scope**: `EPIC-04`, `US-401`, `US-402`, `brand-and-copy.md` · **Timebox**: 20 min
- **Mission**: Verify `/robots.txt`, `/sitemap.xml` (excludes `/indexnow`), `/llms.txt`, `/llms-full.txt`, clean `ItemList` JSON-LD (no bare `Product`/`Offer`), and farmer-friendly Turkish copy.

---

## 5. Session Execution Log

| Charter | Date | Environment / Viewport | Automated / Manual Result | Defects / Notes |
| :---: | :---: | :--- | :---: | :--- |
| `CH-01` | `2026-12-27` | Local `next start` (`360`/`768`/`1280px`) | **Automated Pass** *(Playwright)* | Funnel, `ProductDetailModal` `Escape`, zero overflow & PNG snapshots passed. Manual visual review recommended. |
| `CH-02` | `2026-12-27` | Local `node:test` + `next start` | **Partial (Local Pass; Live SMTP Pending)** | `TC-01`–`TC-05`, `TC-20`–`TC-24`, fuzz `400`, honeypot `200`, zero-PII logs passed; live Vercel SMTP check still pending (`G5-10`). |
| `CH-03` | `2026-12-27` | Local `next start` (`1280px`) | **Automated Pass** *(Playwright)* | All `4` `308` redirects + waitlist modal auto-open & `Escape` passed. |
| `CH-04` | `2026-12-27` | Local `node:test` + `next start` | **Automated Pass** | `TC-11`–`TC-14` + live `GET /api/instagram` `200` (`posts.length > 0`) passed. Live prod token refresh unverified locally. |
| `CH-05` | `2026-12-27` | Local prod `next start` | **Automated Pass** | CSP (no `'unsafe-eval'`), all security headers, `401`/`503` `/api/indexnow`, and `404 /indexnow` passed. |
| `CH-06` | `2026-12-27` | Local prod `next start` + Lighthouse | **Automated Pass** | `SEO=100` across `/`, `/urunler`, `/iletisim`; all GEO feeds `200`; sitemap excludes `/indexnow`. Re-verify GSC post-deploy. |
