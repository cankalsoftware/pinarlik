# Deployment Summary — `pinarlik.com` (Tier 2 Lightweight, Stage 9)

**Branch:** `master` | **HEAD:** `a655dc7` *(baseline before Stage 9 files)* | **Target:** Web Preview → Production Promotion | **Approver:** Human-in-the-Loop Gate

## 1. Changed Modules
- `docs/deployment/stage-09-deploy.example.yml` — Added SHA-pinned workflow **reference example only** (inactive outside `.github/workflows/`; native Vercel Git push auto-deploy and existing `code-health.yml` / `security.yml` remain untouched).
- `infra/reference-coolify/` — Added non-production Docker Compose v2 / Coolify v4.7.x and Render reference blueprints (**no live VPS attached**).
- `docs/deployment/` — Added `README.md`, `rollback-drill-log.md`, and this release summary.
- `.agents/rules/governance-and-workflow.md` & `docs/project-log.md` — Registered Stage 9 deployment directories and logged decision.

## 2. Linked ADRs
- **ADR-0001:** Proxy `308` redirects, TR/UK `pinarlik_region` cookie routing, and bounded per-IP API rate limiting (`src/proxy.ts`).
- **ADR-0002:** Layered MVC services and `dependency-cruiser` architectural fitness gate (`pnpm run arch:check`).
- **ADR-0003:** Fail-closed IndexNow auth, strict SMTP TLS (`rejectUnauthorized: true`, no env bypass), and zero secret/PII leakage.

## 3. Operational Impacts
- **Env Keys (names only — never values):** No new runtime keys required. Existing keys mirrored as placeholders in `infra/reference-coolify/coolify.example.env`.
- **Hosting Tier / ToS Check:** Vercel Hobby is strictly dev/testing only; commercial GA requires **Vercel Pro**, a **Render Web Service** (for API routes/`src/proxy.ts`; Static Sites only if API-free), or a self-managed commercial VPS ([vps-reverse-proxy-guide.md](../security/vps-reverse-proxy-guide.md)). Zero Cloudflare dependency in current baseline.
- **Privacy / Security Continuity:** Inline Consent Mode v2 default-`denied`, TR (`KVKK` `/gizlilik-politikasi`) & UK (`UK GDPR & PECR` `/privacy-policy`) routing, CSP/HSTS headers, `poweredByHeader: false`, and `dangerouslyAllowSVG: false` preserved.
- **Licences / ML / DB / Mobile:** `0` restricted runtime licences ([licence-ip-register.md](../security/licence-ip-register.md)); ML export manifest, DB migrations, and mobile store halt are `N/A — web-only stateless storefront`.

## 4. Verification Evidence
- **Baseline Checks (HEAD `a655dc7`):** `pnpm run arch:check` (`73` modules, `245` deps, `0` violations), `pnpm test` (`31/31`), `pnpm run build` (`19/19` static + `3` dynamic API routes), threat model & EGM reports (`docs/security/threat-model.md`, `docs/egm-reports/`).
- **Stage 9 Local Checks:** Workflow YAML + 40-char SHA check, `docker compose config --quiet` (run in current session — see exact tool output), and zero-leak hygiene scan. `actionlint` / `checkov`: **Not Installed Locally**.
- **Preview Smoke Check & Rollback Drill:** **Pending Live Staging Execution** ([rollback-drill-log.md](../rollback-drill-log.md)).

## 5. Rollback Steps
1. **Kill Switch:** `N/A — no cloud-sync or billing feature flags` (leave `NEXT_PUBLIC_ADSENSE_PUB_ID` unset to keep AdSense off).
2. **Deployment Revert:** Run `vercel promote <previous-verified-deployment-url>` *(or `git revert <commit-sha>; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; git push origin master`)*.
3. **Database / Mobile Note:** `N/A` — stateless zero-DB web storefront (`/CevizIQ` is a showcase page only).
