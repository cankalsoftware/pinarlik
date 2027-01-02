# Stage 12 — Web Evolution, Continuous Improvement & Sunset (`pinarlik.com`)

Right-sized **Stage 12 (Evolution & Retirement)** document for **Pınarlık Doğal Gıda Ürünleri** (`pinarlik.com`, Tier 2 Lightweight Next.js 16 App Router storefront including `/CevizIQ`). Pairs lightweight lifecycle learning, monthly FinOps hygiene, decommissioning readiness, and **HITL Gate 5 (Autonomy, Cost & Decommissioning)** ceilings — closing into [gate-10-evolution-and-retirement-signoff.md](./gate-10-evolution-and-retirement-signoff.md).

## Tier 2 Right-Sizing (Zero Bloat vs. Tier 1 Full)

`pinarlik.com` consolidates Stage 12 into two lean documents (`web-evolution-and-sunset.md` and `gate-10-evolution-and-retirement-signoff.md`). Mobile, database-sync, billing, and ML-specific artefacts from the Tier 1 Full companion template are omitted intentionally:

| Tier 1 Full Companion Artefact | `pinarlik.com` Disposition |
| :--- | :--- |
| `retrospective-cycle-01.md` | Consolidated inline in **Section 1** below |
| `evolution-to-vision-loop.md` | Consolidated inline in **Section 1** below |
| `experiments/exp-01-batch-triage-hints.md` | `N/A — no mobile app, batch workflow, or ML triage in pinarlik.com` (lightweight rule in **Section 2**) |
| `decommissioning/legacy-prototype-and-model-sunset.md` | `N/A — no legacy prototype runtime or ML model ships in pinarlik.com` |
| `ADR-008` (model / mobile sunset ADR) | `N/A — ADR-0001–ADR-0003 remain sufficient for current static-first scope` ([docs/adrs/](../adrs/README.md)) |
| `play-console-sunset-plan.md` | `N/A — web-only repo (/CevizIQ is a showcase page, not a Play Store binary)` |
| `finops-decommission-log.md` | Consolidated inline in **Section 3** below |
| `retention-and-erasure-matrix.md` | Consolidated inline in **Section 4** below |

---

## 1. Cycle-01 Retrospective & Evolution-to-Vision Feedback Loop

### What Worked (Observed Evidence)
- **Deterministic Quality Baseline:** `pnpm test` (`36/36` passing), `pnpm run arch:check` (`91` modules, `283` deps, `0` violations), Playwright E2E (`12/12` passing, `0` critical / `0` serious `@axe-core/playwright` violations), and Lighthouse `/` (`928 ms` LCP, `0` CLS).
- **Supply-Chain & CI Discipline:** All 3 active workflows (`code-health.yml`, `security.yml`, `pr-review.yml`) are pinned to immutable 40-character commit SHAs (`permissions: contents: read`). Moving the Stage 9 example (`stage-09-deploy.example.yml`) outside `.github/workflows/` preserved native Vercel Git push auto-deploy with zero conflict.
- **Privacy-Minimal Regional Consent:** Smart Hybrid TR (`KVKK`) / UK (`UK GDPR & PECR`) edge-header routing (`src/lib/region.ts`, `src/proxy.ts`), opt-in-only AdSense (`normalizeAdSenseClientId`), and dual-mode zero-PII first-party click telemetry (`src/lib/analyticsService.ts`).
- **Focused Security Hardening:** Removed `/api/instagram?refresh=1` cache-bypass flag (replaced with 15-minute cache + `60s` failure backoff), locked SMTP TLS certificate verification (`rejectUnauthorized: true`, removed `SMTP_TLS_REJECT_UNAUTHORIZED`), and added `redactPiiFromErrorMessage()`.

### Cycle-02 Backlog Loop Back to Stage 1 (`docs/epic/` & `docs/project-log.md`)

All future improvements re-enter Stage 1 governance through [docs/epic/README.md](../epic/README.md) and [docs/project-log.md](../project-log.md) while keeping the **Negative Scope Fence** intact (no premature online cart, checkout, fixed retail prices, or customer accounts):

1. **Commercial Hosting Migration (`Planned`):** Transition off Vercel Hobby (dev/testing only) to Vercel Pro, Render Web Service, or a self-managed commercial VPS using [vps-reverse-proxy-guide.md](../security/vps-reverse-proxy-guide.md).
2. **`US-290` — CevizIQ Store Launch Readiness (`Planned`):** Add live Google Play / App Store badges, restore production `softwareVersion` in `SoftwareApplication` JSON-LD, and expose `/ceviziq/gizlilik` & `/ceviziq/veri-silme` once the separate mobile app reaches public GA ([US-290](../epic/stories/US-290-ceviziq-store-launch-readiness.md)).
3. **Seasonal Catalog & Harvest Updates (`Recurring`):** Refresh cultivars, packaging, and harvest timing through the repeatable `add-or-update-product` workflow without hardcoding contact strings outside `src/data/site.ts`.
4. **Scheduled Read-Only Hygiene Sweeps (`Recurring`):** Run periodic `Knip` unused-file/export/dependency sweeps, `pnpm licenses list` reviews, CI SHA-pin currency checks, and monthly read-only FinOps idle-resource checks (below).

---

## 2. Lightweight Experimentation & Feature-Flag Expiry Policy

- **Current State:** `0` active A/B tests and `0` live feature flags inside `pinarlik.com`.
- **Policy for Future UI / Copy Experiments:**
  - Default to zero-PII `aggregate` telemetry ([telemetry-schema.md](../operations/telemetry-schema.md)); never introduce cross-site tracking or non-consented cookies.
  - Every temporary flag or experiment branch must declare an explicit `expires_at` sunset date in code comments or [docs/project-log.md](../project-log.md).
  - Remove losing or graduated dead branches within `14` days of decision so dormant code does not accumulate.

---

## 3. Decommissioning, Sunset & Monthly FinOps Ledger

### Active, Scheduled & Retired Surfaces

| Surface | Current State | Disposition / Action |
| :--- | :--- | :--- |
| **Vercel Hobby Tier** (dev/testing) | `Active (Temporary)` | **Scheduled Retirement Post-Cutover:** Retire only after Vercel Pro / Render / VPS cutover completes Early-Life Support ([cutover-plan.md](../transition/cutover-plan.md)). Revoke obsolete deploy hooks/tokens and verify live TLS + CSP/HSTS via read-only `curl.exe -sI`. |
| **Legacy Redirects** (`/ceviziq`, `/walnutiq` → `/CevizIQ`) | `Active` | **Keep Permanently:** `308` redirects in `src/proxy.ts` (`ADR-0001`). |
| **`images.unsplash.com` remote host** | `Retired` | Removed from `next.config.ts` image allowlist. |
| **`/api/instagram?refresh=1` bypass** | `Retired` | Removed completely; relies on 15-minute cache + `60s` failure backoff. |
| **`SMTP_TLS_REJECT_UNAUTHORIZED`** | `Retired` | Removed; TLS certificate validation locked to `rejectUnauthorized: true`. |
| **`.env.example` Orphans** | `Clean (0)` | `14/14` keys verified active on `2026-12-30` ([adoption-and-handoff.md](../transition/adoption-and-handoff.md)). |

### Monthly Read-Only FinOps & Idle-Resource Sweep

| Check | Cadence | Signal / Guardrail | Observed Status |
| :--- | :---: | :--- | :--- |
| **Zero-traffic endpoints** | Monthly | Unused API routes over `30` days (`4` public APIs currently shipped) | `Not Measured Locally` |
| **Stale preview deployments** | Monthly | Prune inactive Vercel preview deployments past retention window | `Not Measured Locally` |
| **Idle storage buckets** | Monthly | Unreferenced cloud object storage buckets | `N/A — no cloud object storage buckets in pinarlik.com` |
| **Monthly hosting budget ceiling** | Monthly | `<= £15/month` target `[ESTIMATE / ASSUMPTION — NOT SIMULATED]` | `Not Measured Locally` *(re-check on commercial tier)* |

### Full Site / Domain Sunset Protocol (Contingency)
If `pinarlik.com` is ever retired permanently:
1. Publish a `30`-day advance retirement notice on `/` and `/iletisim` (preserving phone/WhatsApp continuity at `0532 373 96 05`).
2. Create an immutable tagged Git archive (`git tag` + clean `pnpm run build` check) stored safely offline.
3. Configure a clean retirement notice page or permanent redirect for the domain.
4. Revoke `SMTP_PASS`, `INSTAGRAM_ACCESS_TOKEN`, `INDEXNOW_ADMIN_TOKEN`, and Supabase collector credentials after confirming no dependent service uses them.
5. Delete obsolete hosting projects/preview environments and record the signed retirement date in [docs/project-log.md](../project-log.md).

---

## 4. Data Retention & Erasure Summary (Zero-Database Storefront)

| Data Touchpoint | System / Mechanism | Stored Data | Erasure / Stop Mechanism | Legal / Verification Flag |
| :--- | :--- | :--- | :--- | :--- |
| **`/iletisim` & `/CevizIQ` Waitlist Forms** | `POST /api/contact` → SMTP to `bilgi@pinarlik.com` (no website DB) | Form fields forwarded by email only (`fullName`, `phone`, `email`, `productInterest`, `message`) | Manual mailbox review & deletion by Farm Owner (`P-05`) upon request to `bilgi@pinarlik.com` | *Flag TR `KVKK` and UK `UK GDPR` retention & response deadlines for qualified human legal verification.* |
| **First-Party Click Telemetry** | `POST /api/analytics/collect` ([telemetry-schema.md](../operations/telemetry-schema.md)) | **`aggregate`:** daily integer totals only (`0` cookies/storage/IP/PII). **`consented`:** ephemeral per-tab `sessionStorage` flow keys (zero IP/email/phone/name) | Instant stop via `ANALYTICS_ENABLED=false`; `sessionStorage` clears on tab close or consent withdrawal | *Confirm retention window & privacy-notice wording with qualified human legal reviewer.* |
| **Server Error Logs** | Runtime stdout/stderr (`[contact]`, `[instagram]`, `IndexNow`) | Status codes & scrubbed error messages (`redactPiiFromErrorMessage()`) | Transient host log rotation; zero PII written | None expected (zero-PII design) |
| **Future VPS Access Logs** | Reverse proxy ([vps-reverse-proxy-guide.md](../security/vps-reverse-proxy-guide.md)) | `/24` IPv4 / `/48` IPv6 masked IPs only | Rolling `7`-day log rotation target | *Flag final retention window for qualified human legal verification.* |
| **Client Cookies / Storage** | Browser (`src/proxy.ts`, `CookieConsentBanner.tsx`) | Non-tracking `pinarlik_region` (`tr`/`uk`), `pinarlik_cookie_consent`, opt-in GA4, opt-in AdSense (currently disabled) | User can reject/withdraw consent anytime via footer preference control | *Flag TR `KVKK` / UK `PECR` disclosures for qualified human legal verification.* |

> *Legal Notice:* This document intentionally avoids citing statutory deadlines, commencement dates, or fine ceilings from memory. Confirm all TR `KVKK`, UK `UK GDPR`, and `PECR` obligations with qualified legal counsel.

---

## 5. HITL Gate 5 — Autonomy Ceilings

| Allowed (Read-Only / Assisted AI) | Human-Only (Explicit HITL Approval Required) |
| :--- | :--- |
| Running local checks (`pnpm test`, `pnpm run arch:check`, `pnpm run lint`, `pnpm run build`) | Changing hosting tiers, billing plans, or commercial vendor contracts |
| Read-only inventory sweeps (`Knip`, `pnpm licenses list`, SHA-pin checks) | Modifying DNS records, domain redirects, or SSL/domain ownership |
| Read-only live HTTP/header probes (`curl.exe -sI`) | Deleting deployments, email mailboxes, telemetry data, or hosting projects |
| Drafting documentation updates, PR fixes, and Cycle-02 Epic proposals | Rotating, revoking, or reading production secrets / `.env*` files |
| Flagging legal, privacy, or licence review items | Editing published legal privacy disclosures or crossing `Won't Have` scope fences |
