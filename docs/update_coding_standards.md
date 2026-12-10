# Coding Standards Refactoring Plan (`pinarlik.com`)

> **Status**: Completed (2026-12-10 — Phases 1–5 implemented in commits `8781128`, `a45b61c`, `aaa62d5`, `0dc93c4`, `e732990`; Phase 6 verification & OWASP gate completed).

This plan addresses all six findings (`[STD-01]`–`[STD-06]`) from the **MVC, SOLID & DRY** coding standards audit. Work is organized into five small-batch, independently verifiable implementation phases plus a final verification and governance gate so every step preserves visual parity, Turkish brand copy, SEO/JSON-LD output, and public-repository safety.

---

## Summary Roadmap

| Phase | Findings Covered | Principles Improved | Primary Files Created / Modified |
| :--- | :--- | :--- | :--- |
| **Phase 1** | `[STD-02]`, `[STD-05]` | `DRY`, `OCP` | New `src/data/site.ts`; update 24 `src/` files referencing contact strings, nav links, or hardcoded product lists |
| **Phase 2** | `[STD-01]` | `MVC`, `SRP`, `DIP` | New `src/lib/contactService.ts`; refactor `src/app/api/contact/route.ts` |
| **Phase 3** | `[STD-06]` | `DIP`, `ISP` | New `src/lib/indexnowService.ts`; refactor `src/app/api/indexnow/route.ts`, `ProductCard.tsx`, `ProductsCatalogClient.tsx`, `src/app/page.tsx` |
| **Phase 4** | `[STD-04]` | `MVC`, `DRY`, `SRP` | New `src/hooks/useInstagramFeed.ts`; refactor `GalleryClient.tsx`, `InstagramFeed.tsx`, `src/app/api/instagram/route.ts` |
| **Phase 5** | `[STD-03]` | `MVC`, `SRP` | Expand `src/data/cevizIQ.ts`; new `src/components/ceviziq/*` sections; slim down `src/app/CevizIQ/page.tsx` |
| **Phase 6** | All (`[STD-01]`–`[STD-06]`) | Quality & Security Gate | Targeted ESLint, `pnpm run build`, local HTTP smoke gate, brand/copy scan, `Check OWASP`, `EGM.md` & `docs/project-log.md` sync |

---

## Phase 1 — Centralize Contact, Brand & Navigation Constants (`[STD-02]` + `[STD-05]`)

**Goal**: Establish a single source of truth for business contact details, WhatsApp URL generation, primary navigation routes, and product dropdown/footer lists (currently duplicated 53+ times across 24 files).

### Changes
1. **Create `src/data/site.ts`** (pure Model/config module — zero React/UI imports):
   - Export `SITE_CONTACT`:
     - `phoneDisplay`: `"0532 373 96 05"`
     - `phoneHref`: `"tel:05323739605"`
     - `phoneE164`: `"+905323739605"`
     - `whatsappDigits`: `"905323739605"`
     - `email`: `"bilgi@pinarlik.com"`
     - `emailHref`: `"mailto:bilgi@pinarlik.com"`
     - `address`: structured Denizli / Tavas / Pınarlık fields matching `JsonLd.tsx`
   - Export `buildWhatsAppUrl(message?: string): string` so every WhatsApp CTA uses one canonical formatter.
   - Export `PRIMARY_NAV_LINKS` (single ordered list of `{ href, label, footerLabel }` for `/`, `/urunler`, `/hakkimizda`, `/zaman-cizelgesi`, `/galeri`, `/CevizIQ`, `/iletisim`) synchronized with `SITE_PAGES` in `src/lib/seo.ts`.
   - Export `CONTACT_EXTRA_INQUIRY_OPTIONS` (`Toptan Alım ve Ticari Satış`, `Genel Bilgi`) for non-product contact options.
2. **Migrate hardcoded contact & WhatsApp strings** across all 24 affected files in `src/`:
   - `src/lib/seo.ts`, `src/data/faq.ts`, `src/data/instagram.ts`
   - `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/CevizIQ/page.tsx`, `src/app/hakkimizda/page.tsx`, `src/app/iletisim/page.tsx`, `src/app/urunler/page.tsx`, `src/app/zaman-cizelgesi/page.tsx`, `src/app/api/contact/route.ts`
   - `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/components/FloatingCallBar.tsx`, `src/components/ContactForm.tsx`, `src/components/FAQSection.tsx`, `src/components/GalleryClient.tsx`, `src/components/GrowthTimeline.tsx`, `src/components/HeroCarousel.tsx`, `src/components/InstagramFeed.tsx`, `src/components/JsonLd.tsx`, `src/components/ProductCard.tsx`, `src/components/ProductDetailModal.tsx`, `src/components/ProductsCatalogClient.tsx`
3. **Eliminate duplicated route & product lists**:
   - Update `src/components/Navbar.tsx` and `src/components/Footer.tsx` to map over `PRIMARY_NAV_LINKS`.
   - Update `src/components/Footer.tsx` featured product links to derive from `PRODUCTS.filter((p) => p.isFeatured)`.
   - Update `src/components/ContactForm.tsx` `<select>` options to derive from `PRODUCTS` + `CONTACT_EXTRA_INQUIRY_OPTIONS`.
4. **Contract Sync**: Update `src/data/EGM.md` and `src/components/EGM.md`.

### Phase 1 Acceptance Criteria
- Hardcoded phone/email literals exist **only** in `src/data/site.ts` (zero duplicates elsewhere in `src/`).
- `Navbar` and `Footer` render identical navigation destinations from `PRIMARY_NAV_LINKS`.
- Adding a product to `src/data/products.ts` automatically surfaces it in `ContactForm` and featured `Footer` links.

---

## Phase 2 — Thin Out `/api/contact` Controller & Add Contact Service (`[STD-01]`)

**Goal**: Separate HTTP controller concerns from domain validation, HTML email rendering, and SMTP transport (MVC + SRP + DIP), while closing raw-HTML interpolation and silent SMTP failure risks.

### Changes
1. **Create `src/lib/contactService.ts`**:
   - Export `validateContactPayload(raw: unknown)`: validates required fields (`fullName`, `phone`, `message`), trims whitespace, enforces reasonable max lengths, and validates optional `email` format. Returns a discriminated union `{ ok: true; data: ContactFormData } | { ok: false; error: string }`.
   - Export pure `escapeHtml(input: string): string` and `buildContactEmail(data: ContactFormData, recipientEmail: string, senderEmail: string)` returning `{ from, to, replyTo, subject, text, html }` with all user-supplied fields HTML-escaped.
   - Define `ContactMailer` interface (`sendMail(mail: ContactEmailMessage): Promise<void>`) and a default `createSmtpMailerFromEnv()` factory that reads `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (using `SITE_CONTACT.email` as recipient fallback) and rejects placeholder passwords cleanly.
   - Export `processContactSubmission(rawBody: unknown, deps?: { mailer?: ContactMailer | null })`:
     - Validates payload first.
     - If an active mailer is configured, invokes `mailer.sendMail(...)` and propagates delivery failure cleanly (returning failure instead of falsely reporting `success: true`).
     - If SMTP is intentionally unconfigured (local dev mode), logs a redacted metadata summary (never credentials or raw SMTP config) and returns accepted status.
2. **Refactor `src/app/api/contact/route.ts`**:
   - Slim `POST` handler down to ~25–35 lines: parse JSON body safely, call `processContactSubmission(body)`, and map the result to `200`, `400`, or `500` `NextResponse.json(...)` using `SITE_CONTACT.phoneDisplay` in the fallback error message.
3. **Contract Sync**: Update `src/lib/EGM.md` and `src/app/api/contact/EGM.md`.

### Phase 2 Acceptance Criteria
- `src/app/api/contact/route.ts` has zero direct `nodemailer` imports and zero inline HTML template strings.
- `validateContactPayload` and `buildContactEmail` are pure functions with zero I/O dependencies.
- Invalid payloads return HTTP `400`; user inputs are HTML-escaped in email HTML.

---

## Phase 3 — IndexNow Service Adapter & `ProductCard` Decoupling (`[STD-06]`)

**Goal**: Invert external HTTP dependency in `/api/indexnow` with an explicit timeout (`DIP`), and narrow `ProductCard` props so presentational cards do not embed modal ownership (`ISP` + `SRP`).

### Changes
1. **Create `src/lib/indexnowService.ts`**:
   - Export `resolveIndexNowUrls(rawUrls: unknown): string[]` (filters valid `SITE_URL`-prefixed strings and falls back to `INDEXNOW_URLS`).
   - Export `IndexNowFetcher` type and `submitIndexNowUrls(urls: string[], fetcher: IndexNowFetcher = fetch)` which sends the IndexNow payload with `AbortSignal.timeout(10000)` and returns structured status/success metadata.
2. **Refactor `src/app/api/indexnow/route.ts`**:
   - Delegate URL resolution and outbound submission in `POST` to `src/lib/indexnowService.ts`; keep `GET` metadata response unchanged.
3. **Narrow `ProductCard` Interface & Lift Modal Ownership**:
   - Define `ProductCardSummary = Pick<Product, "id" | "name" | "categoryLabel" | "badge" | "shortDescription" | "images" | "features" | "harvestTime" | "packagingTypes">` in `src/components/ProductCard.tsx`.
   - Update `ProductCard` props to `{ product: ProductCardSummary; onInspect: (productId: string) => void }` and remove its internal `isModalOpen` state and `ProductDetailModal` import.
   - Lift single shared `selectedProduct` state + one `<ProductDetailModal>` instance into:
     - `src/components/ProductsCatalogClient.tsx` (for `/urunler`)
     - A small client wrapper `src/components/FeaturedProductsGrid.tsx` rendered by `src/app/page.tsx` (preserving `src/app/page.tsx` as a Server Component!).
4. **Contract Sync**: Update `src/lib/EGM.md`, `src/app/api/indexnow/EGM.md`, and `src/components/EGM.md`.

### Phase 3 Acceptance Criteria
- `src/app/api/indexnow/route.ts` delegates network calls to `src/lib/indexnowService.ts` with a 10-second timeout.
- `ProductCard` no longer imports `ProductDetailModal` and accepts only the narrow `ProductCardSummary` slice + `onInspect` callback.
- Clicking "Detayları Gör" on both `/` and `/urunler` opens `ProductDetailModal` identically to before.

---

## Phase 4 — Unify Instagram Feed Fetching via Custom Hook (`[STD-04]`)

**Goal**: Remove duplicated `/api/instagram` fetch/loading/cancellation orchestration from View components and remove dead code from `/api/instagram`.

### Changes
1. **Create `src/hooks/useInstagramFeed.ts`**:
   - Encapsulate `fetch("/api/instagram")`, `AbortController` cleanup on unmount, `posts`, `isLoading`, `lastSyncTime`, and a memoized `refresh()` callback, initialized with `INSTAGRAM_POSTS` for instant SSR/first-paint fallback.
2. **Refactor `src/components/GalleryClient.tsx`**:
   - Replace the duplicated `syncInstagramFeed` callback and `useEffect` fetch block (lines 41–75) with `useInstagramFeed()` + `useMemo(() => mergeInstagramFeed(posts), [posts])`.
3. **Refactor `src/components/InstagramFeed.tsx`**:
   - Replace inline `fetchLatestFeed` + `useEffect` (lines 15–32) with `useInstagramFeed()`.
   - Also keep changes tightly scoped to the fetch refactor (avoid unrelated churn unless ESLint requires fixing the hook usage).
4. **Clean up `src/app/api/instagram/route.ts`**:
   - Remove the unused `instagramUrl` variable on line 9.
5. **Contract Sync**: Create `src/hooks/EGM.md` and update `src/components/EGM.md` and `src/app/api/instagram/EGM.md`.

### Phase 4 Acceptance Criteria
- `/api/instagram` fetch logic exists in exactly one place (`src/hooks/useInstagramFeed.ts`).
- `GalleryClient` and `InstagramFeed` both refresh cleanly without duplicate fetch implementations or unmount state updates.

---

## Phase 5 — Modularize `CevizIQ` Data Models & Page Sections (`[STD-03]`)

**Goal**: Separate pure CevizIQ content models from presentation and break the 1,129-line `src/app/CevizIQ/page.tsx` into cohesive, readable section components without altering a single visible sentence, style, or JSON-LD field.

### Changes
1. **Expand `src/data/cevizIQ.ts`** (pure Model layer — no JSX or `lucide-react` imports):
   - Add typed exports:
     - `CevizIQIconKey` union type (`"camera" | "search" | "calendar" | "radio" | "wifiOff" | "store" | "sprout"`)
     - `CEVIZIQ_FEATURES` (moved from `page.tsx` lines 58–107, using `iconKey`)
     - `CEVIZIQ_WORKFLOW_STEPS` (moved from `page.tsx` lines 109–134)
     - `CEVIZIQ_USER_PERSONAS` (moved from `page.tsx` lines 136–164, using `iconKey`)
     - `CEVIZIQ_FAQ` (moved from `page.tsx` lines 166–183)
2. **Extract presentational section components under `src/components/ceviziq/`**:
   - `src/components/ceviziq/iconMap.ts`: small `Record<CevizIQIconKey, LucideIcon>` lookup keeping icon rendering strictly in the View layer.
   - `src/components/ceviziq/CevizIQHero.tsx`: Section 1 (Hero copy, CTAs, KPI pills, Dual Phone Preview).
   - `src/components/ceviziq/CevizIQFeaturesSection.tsx`: Sections 3 & 4 (6 Core Features + 4-Step Orchard Workflow).
   - `src/components/ceviziq/CevizIQAudiencesSection.tsx`: Sections 5 & 6 (Growers & Wholesalers Dual Role Cards + Trust & Privacy Strip).
   - `src/components/ceviziq/CevizIQFaqAndCta.tsx`: Sections 7 & 8 (3-Persona "Kimler İçin?" Card, FAQ list, Bottom CTA Banner).
3. **Slim down `src/app/CevizIQ/page.tsx`**:
   - Retain `metadata`, JSON-LD assembly (`SoftwareApplication`, `BreadcrumbList`, `WebPage`, `FAQPage`), and top-level composition of the 8 sections (~120–150 lines total).
4. **Contract Sync**: Update `src/data/EGM.md`, `src/app/CevizIQ/EGM.md`, and `src/components/EGM.md` (plus `src/components/ceviziq/EGM.md`).

### Phase 5 Acceptance Criteria
- `src/app/CevizIQ/page.tsx` is under 160 lines with zero inline content arrays.
- `src/data/cevizIQ.ts` contains zero React/icon imports (pure serializable data).
- All Turkish copy, persona cards, FAQ schema, and `SoftwareApplication` JSON-LD match existing output verbatim; zero technical jargon (`IoT`, `SQLite`, `Tuya`, `YZ`, `B2B`, `offline-first`, `GDPR`) and zero private portal links.

---

## Phase 6 — Verification, Security Gate & Governance Sync

Run after each phase (and comprehensively after Phase 5):

1. **Targeted ESLint** on all new and modified `.ts`/`.tsx` files:
   ```powershell
   pnpm exec eslint <modified-and-new-files>
   ```
2. **Production Build**:
   ```powershell
   pnpm run build
   ```
   Confirm `0` TypeScript errors and all `18/18` static/dynamic routes build cleanly.
3. **Brand, Copy & Public-Safety Hygiene Scans** (per `.agents/rules/brand-and-copy.md` and `pinarlik-release-checklist`):
   ```powershell
   Get-ChildItem -Path src,public -Recurse -Include *.ts,*.tsx,*.txt | Select-String -Pattern "\bIoT\b|offline-first|GDPR|Light Walnut Green|SQLite|Tuya"
   Get-ChildItem -Path src,public -Recurse -Include *.ts,*.tsx,*.txt | Select-String -CaseSensitive -Pattern "\bYZ\b|\bAR\b|\bB2B\b"
   ```
   Confirm `0` matches.
4. **Local Runtime HTTP Smoke Gate** (per `.agents/rules/quality-and-security.md`, without triggering live SMTP or live external IndexNow):
   - Start `pnpm run start` briefly in a single command and verify HTTP `200` on `/`, `/urunler`, `/CevizIQ`, `/galeri`, `/iletisim`, `GET /api/instagram`, `GET /api/indexnow`, and HTTP `400` validation rejection on empty `POST /api/contact`.
5. **OWASP Security Gate**:
   - Run read-only `"Check OWASP"` (via `bootstrap-project-agents`) because `/api/contact` and `/api/indexnow` were refactored.
6. **Governance & Project Log**:
   - Verify all modified directory `EGM.md` contracts match exported symbols and invariants.
   - Add a concise architectural decision entry to `docs/project-log.md`.

---

## Execution Strategy & Risks to Watch
- **Small-Batch Commits**: Implement and verify one phase at a time (or Phases 1–2, then 3–4, then 5–6) so diffs stay reviewable and rollbacks are trivial.
- **Server vs. Client Component Boundaries**: Keep `src/app/page.tsx` and `src/app/CevizIQ/page.tsx` as Server Components; only leaf interactive islands (`FeaturedProductsGrid`, `CevizIQShowcase`, `ContactForm`, `GalleryClient`, `InstagramFeed`, `IndexNowClient`) should carry `"use client"`.
- **No Premature Over-Abstraction**: Keep each new helper (`site.ts`, `contactService.ts`, `indexnowService.ts`, `useInstagramFeed.ts`) focused and flat — avoid generic frameworks or base classes where plain TypeScript functions/interfaces suffice.
