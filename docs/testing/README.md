# Stage 7 Testing & Quality Documentation (`pinarlik.com`)

> **Last Verified**: 2026-12-27  
> **Project Profile**: Zero-database Next.js `16.3.8` App Router storefront (`React 19.2.8`, `TypeScript 5`, `pnpm 10.5.2`, Turkish `tr-TR` UI) with `3` API routes (`POST /api/contact`, `GET /api/instagram`, `POST /api/indexnow`) and `src/proxy.ts`.  
> **Source of Truth**: Grounded directly in `tests/*.test.ts`, `tests/e2e/*.spec.ts`, `scripts/.dependency-cruiser.mjs`, `tests/config/stryker.config.mjs`, `tests/config/playwright.config.ts`, `tests/config/lighthouserc.cjs`, `docs/adrs/`, `docs/epic/`, `docs/personas/`, and `.github/workflows/`.

## 1. Document Index

| Document | Standard / Method | Purpose | Current Status |
| :--- | :--- | :--- | :---: |
| [test-strategy-and-matrix.md](./test-strategy-and-matrix.md) | **ISTQB CTFL v4.0** | 7-layer test strategy, `24`-test matrix (`TC-01`–`TC-24`), `6` fitness rules (`AF-01`–`AF-06`), StrykerJS mutation, Playwright E2E, Lighthouse CI, and explicit `ML Evaluation: N/A` | Active (`24/24` Unit, `12/12` E2E) |
| [web-test-charter.md](./web-test-charter.md) | **SBTM + EP/BVA** | EP/BVA partition table, Smoke vs. Regression exit criteria, and `6` exploratory charters (`CH-01`–`CH-06`) updated with Playwright + `@axe-core/playwright` results | Active (`Automated Pass; Manual Live SMTP Pending`) |
| [iso-25010-audit.md](./iso-25010-audit.md) | **ISO/IEC 25010:2023** | 9-pillar product quality scorecard with exact `file:line` evidence, real Lighthouse CI metrics, and real `@axe-core/playwright` `color-contrast` findings | Active (`6 Pass / 3 Partial`) |
| [gate-05-quality-readiness-signoff.md](./gate-05-quality-readiness-signoff.md) | **Gate 05 Sign-Off** | Release readiness checklist, all automated & browser gate outputs, remaining live-prod items, and ADR / Negative Scope Fence attestation | `Conditional Pass` |

## 2. Verified Baseline Snapshot (`2026-12-27`)

| Check | Command | Observed Result |
| :--- | :--- | :--- |
| **Unit, Boundary, Fuzz & PII-Log Tests** | `pnpm test` | **`24/24` passing** (`6` files in `tests/*.test.ts` via `node:test`) |
| **5× Determinism Loop** | `pnpm run test:determinism` | **`5/5` consecutive runs passing** (`120/120` assertions green) |
| **Targeted Mutation Test** | `pnpm run test:mutation` | **`63.73%` mutation score** on `src/lib/contactService.ts` (`239` killed, `136` survived, `0` timeouts, `0` errors; `60%` break threshold met) |
| **Playwright E2E + `@axe-core/playwright`** | `pnpm run test:e2e` | **`12/12` passing** (`308` redirects, CSP, API fuzz, funnels, `360`/`768`/`1280` snapshots, **`0` critical & `0` serious WCAG**) |
| **Lighthouse CI (CWV)** | `pnpm run test:lighthouse` | **All assertions pass (`0` errors, `0` warnings)** — **`/`**: Perf `93`, A11y `98`, SEO `100`, LCP **`928 ms`**, CLS **`0`** · **`/urunler`**: A11y `98`, SEO `100`, LCP **`960 ms`**, CLS **`0`** · **`/iletisim`**: A11y **`100`**, SEO `100`, LCP **`964 ms`**, CLS **`0.0824`** *(single-run lab TBT spiked on `/iletisim` due to local CPU/AdSense variance)* |
| **Architectural Fitness Functions** | `pnpm run arch:check` | **`0` violations** (`69` modules, `222` dependencies via `scripts/.dependency-cruiser.mjs`) |
| **ESLint** | `pnpm run lint` | **`0` errors, `0` warnings** |
| **Production Build** | `pnpm run build` | **`17/17` static pages compiled cleanly** (`next/font/google` self-hosted fonts; `postbuild` IndexNow skipped outside Vercel prod) |
| **Consolidated Single-File Report** | `pnpm run test:all` | **`PASS`** → writes `test-results/test-run-YYYY-MM-DD-results.md` and `test-results/latest-results.md` |

## 3. Quick Verification Commands (Windows PowerShell 5.1)

```powershell
# Run all gates and generate one consolidated Markdown report under test-results/
pnpm run test:all

# Include targeted StrykerJS mutation spot-check as well
pnpm run test:all -- --with-mutation
```

## 4. Related Governance Links
- [AGENTS.md](../../AGENTS.md)
- [docs/adrs/README.md](../adrs/README.md) (`ADR-0001`–`0003`)
- [docs/epic/README.md](../epic/README.md) (`EPIC-01`–`05`)
- [docs/personas/README.md](../personas/README.md) (`P-01`–`P-08`)
- [docs/ux/README.md](../ux/README.md) (`web-ux-spec.md`, `web-tokens.css`, wireframes)
- [docs/architecture/diagrams/README.md](../architecture/diagrams/README.md) & [docs/architecture/contracts/README.md](../architecture/contracts/README.md)
