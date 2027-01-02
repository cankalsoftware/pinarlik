# Project Ideas, Requests & Decision Log (`pinarlik.com`)

Version-controlled history of key product ideas, architectural decisions, user requests, referrals, and future references for **Pınarlık Doğal Gıda Ürünleri** (`pinarlik.com`).

## Entry Template

```markdown
### YYYY-MM-DD — <Short Title>
- **Type**: Idea | Request | Decision | Referral
- **Status**: Planned | In Progress | Implemented | Reference
- **Summary**: Concise description of the idea, request, or referral.
- **Outcome / Next Step**: What was decided or what remains.
- **Related**: Relevant file paths, routes, or public links.
```

---

## Key Ideas & Backlog

### 2026-12-28 — Commercial Hosting Migration Plan: Vercel Dev/Testing → VPS
- **Type**: Decision
- **Status**: Planned
- **Summary**: Current Vercel deployment is strictly for early-stage development and testing. Before commercial scaling/monetization rollout, plan a migration to a self-managed commercial VPS (ensuring full commercial hosting compliance without Vercel Hobby tier restrictions).
- **Outcome / Next Step**: Track VPS provider selection, reverse-proxy TLS, and automated deployment pipeline when moving out of early testing.
- **Related**: `docs/security-results/security-run-2026-12-28-results.md`, `docs/security/vps-reverse-proxy-guide.md`, `next.config.ts`, `src/proxy.ts`

### 2026-12-18 — Stage 6 Book Reminder: Fitness Functions & Zero-Overlap Discipline
- **Type**: Idea
- **Status**: Planned
- **Summary**: Remind author in Book Stage 6 (Development & Testing) to expand on Architectural Fitness Functions, why only **one** boundary checker (`dependency-cruiser` alone, never overlapping `ArchUnitTS`) is wired in `pinarlik.com`, and how `pnpm run arch:check` / `arch:graph` prevent silent AI layer drift.
- **Outcome / Next Step**: Revisit when drafting Stage 6 book content alongside `tests/*.test.ts` and `scripts/.dependency-cruiser.mjs`.
- **Related**: `scripts/.dependency-cruiser.mjs`, `docs/adrs/0002-layered-mvc-services-and-single-source-constants.md`, `package.json`

### 2026-12-10 — CevizIQ Google Play / App Store Launch & Policy Subpaths (`US-290`)
- **Type**: Request
- **Status**: Planned
- **Summary**: Add live Google Play / App Store badges, restore production `softwareVersion` in `SoftwareApplication` JSON-LD, and expose `/ceviziq/gizlilik` / `/ceviziq/veri-silme` policy routes once the CevizIQ mobile app is released publicly.
- **Outcome / Next Step**: Tracked in `docs/epic/stories/US-290-ceviziq-store-launch-readiness.md` until store release.
- **Related**: `docs/epic/EPIC-02-ceviziq-mobile-showcase.md`, `src/app/CevizIQ/page.tsx`, `src/proxy.ts`

---

## Implemented Requests & Decisions

### 2027-01-02 — Chapter 16 Prompt & Context Audit Gate (`scripts/audit-prompt-assets.mjs`, `docs/prompts/`, `docs/context/`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Implemented Option B for Book Chapter 16: added zero-dependency `scripts/audit-prompt-assets.mjs` (5 deterministic invariants: YAML frontmatter + unexpired `review_date`, banned deprecated model ID `gemini-4-argon`, zero `{{...}}` before `<!-- STATIC PREFIX END -->`, fixture schema + zero GPS/EXIF/email/PII keys/values, and zero committed `.agents/mcp_config.json`) plus app-side `validateSeoMetaCandidate()` enforcing flat JSON Schema `minLength`/`maxLength` limits (since provider constrained decoding ignores them), wired `pnpm run audit:prompts` into `package.json` and `.github/workflows/code-health.yml`, added durable prompts (`docs/prompts/product-catalog-copy.prompt.md`, `docs/prompts/seo-meta-brief.prompt.md`) and sanitized fixtures (`sample-walnut-product.json`, `sample-seo-meta-brief.json`), added `tests/auditPromptAssets.test.ts`, aligned `.pr_agent.toml` + `.github/workflows/pr-review.yml` to `gemini/gemini-4-neon` (`reasoning_effort = "high"`, fallback `gemini/gemini-4-hydrogen`), and added `docs/context/context-budget.md` + `docs/context/web-context-map.md`. Created generic global skill `prompt-context-audit` (`README.txt` updated to 15 roles).
- **Outcome / Next Step**: Review `docs/prompts/*.prompt.md` before `2027-07-01` and update `docs/context/context-budget.md` / `docs/context/web-context-map.md` whenever `AGENTS.md` or `.agents/rules/*.md` grows materially.
- **Related**: `scripts/audit-prompt-assets.mjs`, `tests/auditPromptAssets.test.ts`, `docs/prompts/product-catalog-copy.prompt.md`, `docs/prompts/seo-meta-brief.prompt.md`, `docs/prompts/fixtures/sample-walnut-product.json`, `docs/prompts/fixtures/sample-seo-meta-brief.json`, `docs/context/context-budget.md`, `docs/context/web-context-map.md`, `.pr_agent.toml`, `.github/workflows/pr-review.yml`, `.github/workflows/code-health.yml`, `package.json`, `.agents/rules/governance-and-workflow.md`

### 2027-01-01 — Stage 12 Evolution, Retirement & HITL Gate 5 Suite (`docs/evolution/`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Added the lean 2-file Stage 12 evolution & retirement suite for `pinarlik.com` (Tier 2 Lightweight, omitting WalnutIQ-only mobile/ML/Convex/Play Console files as explicit `N/A`): `docs/evolution/web-evolution-and-sunset.md` (Cycle-01 retrospective, Cycle-02 Stage 1 loop, feature-flag expiry policy, decommissioning & monthly FinOps sweep, zero-DB retention/erasure summary with legal review flags, and HITL Gate 5 autonomy ceilings) and `docs/evolution/gate-10-evolution-and-retirement-signoff.md` (`Pending Human Sign-Off`, carrying forward all 5 open pre-GA conditions). Registered `docs/evolution/` in `.agents/rules/governance-and-workflow.md`.
- **Outcome / Next Step**: Complete the 5 open conditions (commercial hosting migration + Hobby retirement, external uptime monitor, live preview rollback drill, local ZAP re-run, qualified human legal review) before sealing Gate 10 / HITL Gate 5; run the Tier 1 Full Stage 12 suite separately inside `walnutiq`.
- **Related**: `docs/evolution/web-evolution-and-sunset.md`, `docs/evolution/gate-10-evolution-and-retirement-signoff.md`, `.agents/rules/governance-and-workflow.md`, `docs/operations/gate-09-live-operations-signoff.md`

### 2026-12-31 — Stage 11 Live Operations Suite (`docs/operations/`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Added the lean 6-file Stage 11 operations suite for `pinarlik.com` (Tier 2 Lightweight, zero duplication with `docs/transition/` and omitting WalnutIQ-only runbooks/BI warehouse): `docs/operations/README.md`, `web-observability-spec.md` (CWV baselines, non-PII logs, synthetic probes, minimal conversion KPIs), `slo-catalog.md` (4 SLIs/SLOs with honest `[ESTIMATE / ASSUMPTION — NOT SIMULATED]` labels), `alert-routing.md` (`SEV-1`–`SEV-3` routing + read-only governed AI triage rules), `telemetry-schema.md` (dual-mode zero-PII event schema), and `gate-09-live-operations-signoff.md` (`Pending Human Sign-Off`, HITL Gate 5 reserved for Chapter 15). Registered `docs/operations/` in `.agents/rules/governance-and-workflow.md`.
- **Outcome / Next Step**: Complete open pre-commercial conditions (commercial hosting tier, external uptime probe, live preview rollback drill, ZAP re-run, legal review) to seal Gate 09; run Chapter 14 Tier 1 Full separately inside `walnutiq`.
- **Related**: `docs/operations/README.md`, `docs/operations/web-observability-spec.md`, `docs/operations/slo-catalog.md`, `docs/operations/alert-routing.md`, `docs/operations/telemetry-schema.md`, `docs/operations/gate-09-live-operations-signoff.md`, `.agents/rules/governance-and-workflow.md`

### 2026-12-31 — Dual-Mode First-Party Click Telemetry (Live Collector + Local-Only Admin Dashboard)
- **Type**: Request
- **Status**: Implemented
- **Summary**: Added dual-mode first-party Supabase analytics mirroring `cankalsoftware`'s latest pattern: **without consent / rejected**, `trackEvent` records strictly cookieless daily aggregate button/page totals only (`analytics_daily_element_counts`, zero cookies/storage/`flow_id`/IP/PII, no GA4); **with Analytics consent**, it also records ephemeral per-tab `sessionStorage` `flow_id` + `step_index` transitions (`analytics_events`) and mirrors custom events to GA4 (`skipAggregate` prevents double-counting on mid-page opt-in). Kept `/api/analytics/collect`, client tracking, `supabaseServer.ts`, `analyticsService.ts`, privacy notices, and `dependency-cruiser` guardrails committed for live collection; gitignored local-only admin UI/API/setup guide (`/src/app/admin/`, `/src/app/api/admin/`, `/src/components/AdminAnalyticsDashboard.tsx`, `/docs/analytics-admin-supabase-setup.md`) so the dashboard runs locally via `pnpm dev` without deploying to GitHub/Vercel.
- **Outcome / Next Step**: Populate `SUPABASE_*` + `ADMIN_ALLOWED_EMAILS` in `.env.local` and hosting env vars (never commit secrets) and run the SQL migration locally.
- **Related**: `src/lib/analytics.ts`, `src/lib/analyticsService.ts`, `src/lib/supabaseServer.ts`, `src/app/api/analytics/collect/route.ts`, `src/components/PageViewTracker.tsx`, `src/components/PublicChrome.tsx`, `tests/analyticsService.test.ts`, `.gitignore`

### 2026-12-30 — Stage 10 Transition Documentation & Dead-Infra Audit (`docs/transition/`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Executed the global `transition-runbooks` skill for `pinarlik.com` (documentation-only; zero `src/` or `public/` edits pending Step 6 user selection): created `docs/transition/README.md`, `onboarding/README.md` (TNA across `P-01`–`P-06`, WCAG 2.2 AA notes, Diátaxis + KCS v6 Docs-as-Code map), `orr-checklist.md` (ORR/PRR Go/No-Go marked `Pending Human Sign-Off`), `cutover-plan.md` (preview atomic + planned VPS parallel run, back-out triggers, legacy retirement, ELS/hypercare), `runbooks/01–03`, and `adoption-and-handoff.md` (read-only dead-infra ledger confirming `14/14` `.env.example` keys active and `0` deletion candidates, RACI matrix, triage macros, complaints intake flagged for legal review, and ADKAR/Kotter/Bridges plan).
- **Outcome / Next Step**: Confirm which optional Step 6 End-User Help & In-Product Guidance recommendations (in-page Q&A/FAQ, end-user quick-start manuals, help/KVKK intake menu links, live Q&A session script) to implement.
- **Related**: `docs/transition/README.md`, `docs/transition/onboarding/README.md`, `docs/transition/orr-checklist.md`, `docs/transition/cutover-plan.md`, `docs/transition/runbooks/`, `docs/transition/adoption-and-handoff.md`, `.agents/rules/governance-and-workflow.md`

### 2026-12-30 — Stage 9 Tier 2 Lightweight Deployment Suite (`stage-09-deploy.example.yml`, `infra/reference-coolify/`, `docs/deployment/`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Added right-sized Stage 9 deployment reference artefacts for `pinarlik.com` (omitting WalnutIQ-only ML/Convex/mobile artefacts) without altering Vercel's native Git push auto-deploy or active CI: inactive SHA-pinned `docs/deployment/stage-09-deploy.example.yml` (stored outside `.github/workflows/` to avoid clashing with Vercel or duplicating `code-health.yml` / `security.yml`); non-production portable blueprints under `infra/reference-coolify/` (`docker-compose.yml`, `coolify.example.env`, `render.example.yaml`, `README.md` — no live VPS attached); and `docs/deployment/` (`README.md`, `rollback-drill-log.md`, `release-summaries/web-release-summary.md`). Registered both directories in `.agents/rules/governance-and-workflow.md`.
- **Outcome / Next Step**: Run the live preview smoke check and `vercel promote` rollback rehearsal against a staging preview URL to complete `docs/deployment/rollback-drill-log.md`; implement Tier 1 Full separately inside the `walnutiq` workspace.
- **Related**: `docs/deployment/stage-09-deploy.example.yml`, `infra/reference-coolify/README.md`, `docs/deployment/README.md`, `docs/deployment/rollback-drill-log.md`, `docs/deployment/release-summaries/web-release-summary.md`, `docs/security/vps-reverse-proxy-guide.md`, `.agents/rules/governance-and-workflow.md`

### 2026-12-29 — Close Remaining EGM Review Decisions (`B-01`, `B-02`, `M-03`, `M-07`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Closed the final 4 decisions from `docs/egm-reports/2026-12-29_CONSOLIDATED_REVIEW_REPORT.md`: **`B-01`** locked SMTP TLS certificate verification (`tls: { rejectUnauthorized: true }`, keeping `secure: true` on port `465` and adding `requireTLS: true` on non-`465` ports, removing `SMTP_TLS_REJECT_UNAUTHORIZED` from `contactService.ts`, `.env.example`, and `ADR-0003`); **`B-02`** kept current `/api/contact` anti-bot controls (`website` honeypot, optional `formLoadedAt`, `5/10m` IP rate limit) and marked `Open (Accepted)`; **`M-03`** removed `?refresh=1` / `forceRefresh` completely from `/api/instagram`, `instagramService.ts`, `useInstagramFeed.ts`, `openapi.yaml`, `12-dfd-level-0-and-1.mmd`, and `EGM.md` files, relying strictly on the 15-minute cache plus a new `60s` failure backoff (`INSTAGRAM_FAILURE_BACKOFF_MS`) verified in `tests/instagramService.test.ts`; and **`M-07`** added `docs/security/vps-reverse-proxy-guide.md` with copy-ready Nginx & Caddy header-stripping (`X-Forwarded-For`, `X-Real-IP`, `X-Vercel-*`, `CF-*`) and IP-masked 7-day log configs for the future VPS migration.
- **Outcome / Next Step**: All EGM review items are now resolved or explicitly accepted; restart local port `3000` server and re-run local OWASP ZAP check whenever convenient.
- **Related**: `src/lib/contactService.ts`, `.env.example`, `docs/adrs/0003-public-api-security-and-public-repo-safety.md`, `src/app/api/instagram/route.ts`, `src/lib/instagramService.ts`, `src/hooks/useInstagramFeed.ts`, `tests/instagramService.test.ts`, `docs/architecture/contracts/openapi.yaml`, `docs/architecture/diagrams/12-dfd-level-0-and-1.mmd`, `docs/security/vps-reverse-proxy-guide.md`, `docs/security/threat-model.md`, `docs/security/pinarlik-threat-dragon.json`, `docs/instagram_link_setup.md`

### 2026-12-29 — EGM Review Remediation (`M-01`, `M-02`, `M-04`–`M-06`, `M-08`, `M-09`, `N-01`–`N-06`) & `EGM.md` Drift Refresh
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Executed approved EGM Goldfish review & drift-report fixes: moved Google Consent Mode v2 default-`denied` bootstrap into a synchronous inline `<head>` script before `gtag.js` (`M-01`); added `redactPiiFromErrorMessage()` scrubbing email/phone values from SMTP error logs with regression test (`M-02`); added `TB4` row, CI `PR-Agent` row, `Repudiation (R)` row, Owner/Review column, and acronym/status legend to authoritative `docs/security/threat-model.md`, synced `12-dfd-level-0-and-1.mmd` (`P0`–`P5`) & `pinarlik-threat-dragon.json` (`FEEDS`, flows `1–12`) (`M-04`, `M-05`, `M-09`, `N-01`, `N-05`); updated `scripts/submit-indexnow.mjs` (all 9 URLs + `INDEXNOW_AUTO_SUBMIT=true` support), added dedupe/`50`-URL cap in `indexnowService.ts`, and returned `400` on malformed JSON in `POST /api/indexnow` (`M-06`); opened `docs/security/` & `docs/egm-reports/` carve-out in `brand-and-copy.md` & `ADR-0003` (removing stale `IndexNowClient` refs) (`M-08`); gated AdSense CSP hosts on `NEXT_PUBLIC_ADSENSE_PUB_ID`, set explicit `dangerouslyAllowSVG: false`, and removed deprecated `interest-cohort=()` (`N-02`); refreshed `licence-ip-register.md` (`66` runtime / `590` dev, `0` restricted + CI tools row) (`N-03`); pinned Instagram `postUrl` to `instagram.com` hosts (`N-04`); fixed stale `docs/security-results/` links (`N-06`); and refreshed all 4 drifted `EGM.md` boundary contracts. Left `B-01`, `B-02`, `M-03`, and `M-07` open pending owner decision.
- **Outcome / Next Step**: Review answers for `B-01` (port 465 SSL vs 587 STARTTLS), `B-02` (`formLoadedAt`/Turnstile), `M-03` (`?refresh=1`), and `M-07` (VPS access logs).
- **Related**: `src/app/layout.tsx`, `src/lib/contactService.ts`, `src/lib/indexnowService.ts`, `src/app/api/indexnow/route.ts`, `scripts/submit-indexnow.mjs`, `next.config.ts`, `src/lib/instagramService.ts`, `docs/security/threat-model.md`, `docs/security/pinarlik-threat-dragon.json`, `docs/security/licence-ip-register.md`, `EGM.md`, `src/app/api/EGM.md`, `src/components/EGM.md`, `src/lib/EGM.md`

### 2026-12-29 — Stateless EGM Review, Drift Report (`docs/egm-reports/`) & Report Folder Housekeeping
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Ran stateless Goldfish `/egm-review` (`egm-zoom-out`, `egm-comprehension`, `egm-design`, `egm-codebase-details`) against `docs/security/threat-model.md` and `/egm-drift-report` across all `EGM.md` boundary contracts, `12-dfd-level-0-and-1.mmd`, `openapi.yaml`, and `licence-ip-register.md`, storing outputs under `docs/egm-reports/`. Moved `playwright-report/`, `test-results/`, and `security-results/` into `docs/` with `.gitkeep` placeholders (folder names tracked, contents gitignored via `.gitignore`) and updated `tests/config/playwright.config.ts`, `tests/e2e/funnel-and-responsive.spec.ts`, `scripts/run-all-tests.mjs`, and `docs/OWASP-ZAP_Install-run.md`.
- **Outcome / Next Step**: Triage `B-01` (SMTP `requireTLS` / `SMTP_TLS_REJECT_UNAUTHORIZED` bypass), `B-02` (fail-open `formLoadedAt` + VPS proxy header trust), and `M-01`–`M-09` from `docs/egm-reports/2026-12-29_CONSOLIDATED_REVIEW_REPORT.md` and refresh drifted `EGM.md` files.
- **Related**: `docs/egm-reports/README.md`, `docs/egm-reports/2026-12-29_CONSOLIDATED_REVIEW_REPORT.md`, `docs/egm-reports/2026-12-29_DRIFT_REPORT.md`, `.gitignore`, `tests/config/playwright.config.ts`, `scripts/run-all-tests.mjs`

### 2026-12-29 — SHA-Pinned `.github/workflows/security.yml` (Trivy + `pnpm audit`) & Full Workflow Digest Pinning
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Added `.github/workflows/security.yml` (`permissions: contents: read`, weekly cron + push/PR) running Trivy filesystem scan (`vuln,secret,misconfig`, `HIGH,CRITICAL`, `ignore-unfixed: true`) and `pnpm audit --prod --audit-level=high` (omitted `setup-python` since `pinarlik` is pure TypeScript/Next.js). Pinned 100% of `uses:` entries across all 3 workflows (`code-health.yml`, `security.yml`, `pr-review.yml`) to exact 40-char commit SHAs and pinned `semgrep/semgrep:1.190.0` to its `@sha256` digest. Reinforced `AGENTS.md` bullet 1 with explicit IDE `/permissions` Deny note for `read_file`.
- **Outcome / Next Step**: Verify `walnutiq` separately in its own workspace (`dpia-walnutiq.md`, Ultralytics `AGPL-3.0`, and `actions/setup-python@a26af69be951a213d495a4c3e4e4022e16d87065`).
- **Related**: `.github/workflows/security.yml`, `.github/workflows/code-health.yml`, `.github/workflows/pr-review.yml`, `AGENTS.md`

### 2026-12-29 — Book-Companion Threat Models (`threat-model.md` & Threat Dragon v2.2)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Derived two Git-tracked threat-model artifacts directly from `docs/architecture/diagrams/12-dfd-level-0-and-1.mmd` (zero shadow diagrams): `docs/security/threat-model.md` (updated post-fix STRIDE + LINDDUN-lite table) and `docs/security/pinarlik-threat-dragon.json` (OWASP Threat Dragon v2.2 visual JSON). Omitted `docs/security/threat_model.py` (`OWASP pytm`) because `pinarlik.com` is a pure TypeScript/Next.js repo with no Python runtime (prevents `Pyrefly[missing-import]` IDE noise). Updated global `owasp-security` (`stride-dfd-threat-modelling.md` + `SKILL.md`) to generate Threat Dragon on non-Python repos and `pytm` only when Python/ML/AI-agent code is present.
- **Outcome / Next Step**: Re-sync both files whenever trust boundaries or API routes change in `12-dfd-level-0-and-1.mmd`.
- **Related**: `docs/security/threat-model.md`, `docs/security/pinarlik-threat-dragon.json`, `docs/architecture/diagrams/12-dfd-level-0-and-1.mmd`

### 2026-12-29 — Stage 8 Security & Compliance Guardrails (`AGENTS.md`, `.gitignore`, Licence Register & Global Skills)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Added the 6 mandatory Stage 8 Security & Compliance Guardrails directly into `AGENTS.md` (secrets/signing keys, SHA/digest CI pinning, EXIF/GPS & `DPA 2018 s. 171` dataset checks, `AGPL-3.0`/`GPL-*`/`SSPL`/`BSL` human-decision gate, legal/ICO human-verification rule, and zero committed `.agents/mcp_config.json`). Added `*.keystore`, `*.jks`, `google-services.json`, and `.agents/mcp_config.json` to `.gitignore`, created `docs/security/licence-ip-register.md` grounded in the verified `pnpm licenses list` output (`0` restricted packages), fixed the stale `owasp-security` pointer in `.agents/rules/quality-and-security.md`, and mirrored these rules into global `bootstrap-project-agents` and `owasp-security` skills.
- **Outcome / Next Step**: Re-run `pnpm licenses list` and update `docs/security/licence-ip-register.md` whenever dependencies are added or upgraded.
- **Related**: `AGENTS.md`, `.gitignore`, `.agents/rules/quality-and-security.md`, `docs/security/licence-ip-register.md`, `docs/security-results/security-run-2026-12-28-results.md`

### 2026-12-29 — Smart Hybrid TR (KVKK) / UK (UK GDPR & PECR) Region Cookies, Opt-In AdSense & ZAP Fixes
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Added `src/lib/region.ts` and edge country-header routing (`x-vercel-ip-country` / `cf-ipcountry`, zero IP storage, testable via `?region=uk|tr`) in `src/proxy.ts` setting non-tracking `pinarlik_region` (`tr` | `uk`). Made Google AdSense strictly opt-in (`normalizeAdSenseClientId` returns `null` when unset/placeholder in `src/lib/seo.ts`, conditional meta/script in `src/app/layout.tsx`, no-op guard in `AdSenseBanner.tsx`), and wired `NEXT_PUBLIC_ADSENSE_MANAGES_UK_CMP=true` handoff so future AdSense UK/EEA CMP suppresses our custom UK popup automatically. Created English `/privacy-policy` (UK GDPR & PECR + ICO rights), cross-linked with Turkish `/gizlilik-politikasi` and Footer switcher, added legal carve-out to `.agents/rules/brand-and-copy.md` & `ADR-0003`, synced `llms*.txt` and `12-dfd-level-0-and-1.mmd`, and added `poweredByHeader: false` + `method="post"` on forms per OWASP ZAP scan findings.
- **Outcome / Next Step**: Remove `NEXT_PUBLIC_ADSENSE_PUB_ID` from `.env.local` / Vercel env vars if AdSense should stay disabled in production; restart local port `3000` server before re-running ZAP/Playwright E2E.
- **Related**: `src/lib/region.ts`, `src/proxy.ts`, `src/lib/seo.ts`, `src/components/CookieConsentBanner.tsx`, `src/components/AdSenseBanner.tsx`, `src/app/privacy-policy/page.tsx`, `src/app/gizlilik-politikasi/page.tsx`, `src/components/Footer.tsx`, `.agents/rules/brand-and-copy.md`, `docs/adrs/0003-public-api-security-and-public-repo-safety.md`, `tests/region.test.ts`

### 2026-12-28 — OWASP Audit Remediation (`SEC-01`–`SEC-11`), KVKK Policy & Consent Mode v2
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Remediated findings from the 2026-12-28 OWASP security audit: upgraded `next` & `eslint-config-next` (`16.5.3`), `nodemailer` (`10.6.11`), and added `pnpm.overrides` for transitive dev CVEs (`cross-spawn`, `zod`, `qs`, `semver`); removed unused `images.unsplash.com` from `next.config.ts` CSP/`remotePatterns`; tightened `EMAIL_PATTERN` in `contactService.ts`; added `serializeJsonLd()` (`<` → `\u003c`) across `JsonLd.tsx` and all App Router pages; enforced `16 KB` (`/api/contact`) and `32 KB` (`/api/indexnow`) body caps returning `413`; hardened `getClientIp()` to prefer platform headers before `x-forwarded-for`; sanitized `indexnow` error logging to `error.message`; pinned `pr-agent` commit SHA in `pr-review.yml` and `semgrep/semgrep:1.190.0` (optional `continue-on-error: true`) in `code-health.yml` while removing piped `curl | sh` CodeScene installer. Added Turkish `/gizlilik-politikasi` KVKK & Cookie Policy page, fixed-bottom Google Consent Mode v2 `CookieConsentBanner.tsx`, Footer link, `llms*.txt` sync, `openapi.yaml` `413` responses, and `12-dfd-level-0-and-1.mmd` GA4/AdSense flow.
- **Outcome / Next Step**: Run local OWASP ZAP Docker baseline/OpenAPI scan when ready; execute Vercel → VPS migration ahead of full commercial rollout.
- **Related**: `package.json`, `next.config.ts`, `src/lib/contactService.ts`, `src/lib/rateLimit.ts`, `src/lib/seo.ts`, `src/app/api/contact/route.ts`, `src/app/api/indexnow/route.ts`, `src/app/gizlilik-politikasi/page.tsx`, `src/components/CookieConsentBanner.tsx`, `src/components/Footer.tsx`, `src/app/layout.tsx`, `.github/workflows/code-health.yml`, `.github/workflows/pr-review.yml`, `docs/architecture/contracts/openapi.yaml`, `docs/architecture/diagrams/12-dfd-level-0-and-1.mmd`

### 2026-12-27 — Resolved `G5-13` (LCP `928 ms`, CLS `0`), `G5-14` (`0` Serious WCAG) & Unified `test:all` Report
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Fixed `G5-13` via `next/font/google` (`display: "optional"` in `src/app/layout.tsx`, removed render-blocking CSS `@import`), deferred AdSense (`lazyOnload`), slide-0 SSR `HeroCarousel.tsx` (`useSyncExternalStore`, `fetchPriority="high"`, `quality={70}`), and GPU-composited `FloatingCallBar.tsx` — cutting `/` LCP from `3167 ms` to **`928 ms`** with **`CLS = 0`**. Fixed `G5-14` by darkening `--primary-600`, `--accent-terracotta`, `--text-light` (synced in `src/app/globals.css` & `docs/ux/web-tokens.css`), `.badge-gold`, and `Footer.tsx` copyright text — achieving **`0` critical & `0` serious** `@axe-core/playwright` violations across all `4` routes (Lighthouse A11y **`98 / 98 / 100`**). Added `scripts/run-all-tests.mjs` (`pnpm run test:all`) writing consolidated reports to `test-results/test-run-YYYY-MM-DD-results.md` and `test-results/latest-results.md` and mirrored this template in the global `test` skill.
- **Outcome / Next Step**: Verify `G5-12` (live Vercel SMTP) and `G5-15` (post-deploy GSC Rich Results) to seal Gate 05 `Full Pass`.
- **Related**: `src/app/layout.tsx`, `src/app/globals.css`, `docs/ux/web-tokens.css`, `src/components/HeroCarousel.tsx`, `src/components/FloatingCallBar.tsx`, `src/components/Footer.tsx`, `tests/e2e/accessibility.spec.ts`, `scripts/run-all-tests.mjs`, `docs/testing/gate-05-quality-readiness-signoff.md`

### 2026-12-27 — Stage 7 Option B Testing Implementation & Global `test` Skill
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Created global `test` skill (`SKILL.md` + `references/testing-templates.md`, registered as #7 in global `README.txt`) covering all 7 testing layers with Pre-Flight checks. Applied Option B in `pinarlik`: expanded `tests/contactService.test.ts` (`24/24` total tests incl. EP/BVA `max`/`max+1`, exact `2000ms` bot timing, pairwise/Turkish Unicode, negative fuzz, and zero-PII `console.error` canary), added `scripts/run-determinism-loop.mjs` (`5/5` pass), `tests/config/stryker.config.mjs` (`@stryker-mutator/core@10.2.0` → `63.73%`, `239` killed), `tests/config/playwright.config.ts` + `3` E2E/a11y/snapshot specs (`@playwright/test@1.66.1`, `@axe-core/playwright@4.14.1` → `12/12` pass, `0` critical WCAG), and `tests/config/lighthouserc.cjs` + `scripts/run-lighthouse.mjs` (`@lhci/cli@0.18.0` → `/` LCP `3167 ms` warn, `/urunler` `960 ms`, `/iletisim` `974 ms`, `SEO=100`). Skipped `k6` and ReportPortal/Kiwi to avoid overlap/bloat. Updated `docs/epic/README.md` and all `docs/testing/*.md` files with exact observed outputs.
- **Outcome / Next Step**: Address `color-contrast` serious axe-core nodes, `/` LCP `3167 ms` warning, and live Vercel SMTP check (`G5-12`–`G5-15`) to upgrade Gate 05 from `Conditional Pass` to `Full Pass`.
- **Related**: `tests/contactService.test.ts`, `tests/e2e/`, `scripts/run-determinism-loop.mjs`, `scripts/run-lighthouse.mjs`, `tests/config/stryker.config.mjs`, `tests/config/playwright.config.ts`, `tests/config/lighthouserc.cjs`, `docs/testing/README.md`, `docs/epic/README.md`

### 2026-12-27 — Stage 7 Testing & Quality Documentation Suite (`docs/testing/`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Created `docs/testing/` aligned strictly with the real `pinarlik.com` repository (`19/19` `node:test` cases, `6` `scripts/.dependency-cruiser.mjs` rules, `0` ESLint errors, `17/17` static pages): `README.md`, `test-strategy-and-matrix.md` (ISTQB CTFL v4.0 + `TC-01`–`TC-19`, `AF-01`–`AF-06`, and `GAP-01`–`GAP-08`), `web-test-charter.md` (`CH-01`–`CH-06` exploratory charters marked `Pending Execution`), `iso-25010-audit.md` (9-pillar ISO/IEC 25010:2023 baseline with `Not Measured Locally` honesty), and `gate-05-quality-readiness-signoff.md` (`Conditional Pass`). Registered `docs/testing/` in `.agents/rules/governance-and-workflow.md` and `docs/epic/README.md`.
- **Outcome / Next Step**: Upgrade Gate 05 to `Full Pass` after implementing HTTP/proxy smoke tests, running `CH-01`–`CH-06`, measuring live Lighthouse scores, and verifying live Vercel SMTP delivery.
- **Related**: `docs/testing/README.md`, `docs/testing/test-strategy-and-matrix.md`, `docs/testing/web-test-charter.md`, `docs/testing/iso-25010-audit.md`, `docs/testing/gate-05-quality-readiness-signoff.md`, `.agents/rules/governance-and-workflow.md`, `docs/epic/README.md`

### 2026-12-22 — PR-Agent Lean Review-Only Workflow (`GEMINI_API_KEY` + `.pr_agent.toml`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Added PR-Agent lean review-only mode to the global `code-standards` skill template (`references/ci-code-health-template.md`, zero new global skill) and scaffolded `.github/workflows/pr-review.yml` (isolated from read-only `code-health.yml`, zero `pull_request_target`, same-repo non-draft PRs & `OWNER`/`MEMBER`/`COLLABORATOR` `/review`/`/improve` comments only, step-gated on `GEMINI_API_KEY`) plus `.pr_agent.toml` (`gemini/gemini-2.5-flash`, `auto_describe = false`, `ADR-0001`–`0003` & `brand-and-copy.md` rules) and a 1-line boundary rule in `.agents/rules/quality-and-security.md`.
- **Outcome / Next Step**: Add `GEMINI_API_KEY` in GitHub Repository Secrets (`Settings → Secrets and variables → Actions`) to activate automatic reviews on future PRs (skips cleanly until configured).
- **Related**: `.github/workflows/pr-review.yml`, `.pr_agent.toml`, `.agents/rules/quality-and-security.md`, `.github/workflows/code-health.yml`

### 2026-12-22 — CI Code-Health Workflow (Semgrep, SonarCloud & CodeScene) & Skill Update
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Updated the global `code-standards` skill to audit `.github/workflows/` for deterministic checks, Semgrep OSS SAST, and optional SonarCloud/CodeScene Git-history gates (`fetch-depth: 0`) with a reusable template. Added `.github/workflows/code-health.yml` (always-on `quality-and-arch` + zero-token `semgrep-sast`, plus cleanly skipped secret-gated `sonarcloud` and `codescene-history` jobs) and `sonar-project.properties` in `pinarlik`.
- **Outcome / Next Step**: Push to trigger `quality-and-arch` and `semgrep-sast` immediately; optionally add `SONAR_TOKEN` or install the CodeScene GitHub App / `CS_ACCESS_TOKEN` later.
- **Related**: `.github/workflows/code-health.yml`, `sonar-project.properties`, `.dependency-cruiser.mjs`

### 2026-12-19 — Stage 5 UX/UI Blueprints, Web Spec/Tokens & Five-State Wireframes (`docs/ux/`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Created `docs/ux/` matching `pinarlik.com`'s shipped storefront and `/CevizIQ` showcase: `README.md`, `web-ux-spec.md` (locked Flat + Linear Enquiry topology and explicit HTML5 semantic page anatomy), `web-tokens.css` (canonical mirror of all 37 `:root` CSS vars in `src/app/globals.css` + breakpoints & WCAG comments, replacing `design-tokens.json` per single-platform web convention), `user-journeys.md` (4 end-to-end journeys with Nielsen heuristics `H1`–`H10`), `ia-and-page-anatomy.md` (Mermaid route topology, HTML5 landmarks, mobile 4-zone anatomy, desktop keyboard traversal), `persona-device-matrix.md` (adaptive breakpoints + 15-field `Product` pruning ledger), and 3 Git-tracked five-state `.drawio.svg` wireframes under `docs/ux/wireframes/`. Added bidirectional PR drift test `tests/designTokens.test.ts` (`web-tokens.css` ↔ `globals.css`), updated the global `ux-wireframes` skill, and registered `docs/ux/` in `.agents/rules/governance-and-workflow.md` and `docs/epic/README.md`.
- **Outcome / Next Step**: Maintain `docs/ux/` when routes, modals, breakpoints, CSS tokens, or `Product` fields evolve; implement Stage 6 WCAG AA polish (skip-link, `:focus-visible` ring token, `tabIndex={-1}` on hidden honeypot inputs).
- **Related**: `docs/ux/README.md`, `docs/ux/web-ux-spec.md`, `docs/ux/web-tokens.css`, `tests/designTokens.test.ts`, `docs/ux/user-journeys.md`, `docs/ux/ia-and-page-anatomy.md`, `docs/ux/persona-device-matrix.md`, `docs/ux/wireframes/README.md`, `docs/personas/README.md`, `.agents/rules/governance-and-workflow.md`

### 2026-12-18 — Project Personas Registry & Dossiers (`docs/personas/`, `P-01`–`P-08`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Created `docs/personas/README.md` and `docs/personas/personas.md` using the global `personas` skill, synthesizing 8 grounded personas (`P-01`–`P-08`) across retail buyers, wholesale buyers, CevizIQ growers/traders, mobile/rural accessibility visitors, farm sales operators, handover/CI maintainers, search/AI crawlers, and adversarial/bot anti-personas traced to `docs/epic/`, `docs/adrs/`, and Stage 4 `docs/architecture/diagrams/`, and registered `docs/personas/` in `.agents/rules/governance-and-workflow.md` and `docs/epic/README.md`.
- **Outcome / Next Step**: Maintain `docs/personas/` alongside `docs/epic/` whenever new user roles or store launch channels (`US-290`) ship.
- **Related**: `docs/personas/README.md`, `docs/personas/personas.md`, `docs/epic/README.md`, `docs/architecture/diagrams/README.md`, `.agents/rules/governance-and-workflow.md`

### 2026-12-18 — Architectural Fitness Functions (`dependency-cruiser`) & Skill Step 5
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Added Step 5 (`Deterministic Fitness Functions & CI Gate`) using `dependency-cruiser` only (zero overlap with `ArchUnitTS`) to the global `architecture-diagrams-contracts` skill, installed `dependency-cruiser` in `pinarlik`, added `.dependency-cruiser.mjs` enforcing `ADR-0001`–`0003` layer boundaries and circular-import prevention, and wired `arch:check` / `arch:graph` in `package.json`.
- **Outcome / Next Step**: Run `pnpm run arch:check` alongside `pnpm run lint`, `pnpm test`, and `pnpm run build` during Stage 6/7 verification; use `pnpm run arch:graph` to compare live imports with `08-uml-component.mmd`.
- **Related**: `.dependency-cruiser.mjs`, `package.json`, `docs/architecture/diagrams/README.md`, `docs/architecture/diagrams/08-uml-component.mmd`, `docs/adrs/0002-layered-mvc-services-and-single-source-constants.md`

### 2026-12-18 — Fix Google Search Console Product / Merchant Structured Data & Canonical Slash
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Replaced bare `Product` / price-less `Offer` JSON-LD blocks in `src/lib/seo.ts` (`buildCatalogItemListJsonLd`), `src/components/JsonLd.tsx`, `src/app/page.tsx`, and `src/app/urunler/page.tsx` with clean Schema.org `ItemList` / `ListItem` entries so quote-only products (`0532 373 96 05`) do not trigger Google Search Console critical `Missing field "price"` or `offers/review/aggregateRating` errors; aligned homepage `buildPageMetadata` canonical URL trailing slash (`${SITE_URL}/`) with `sitemap.xml` (`SITE_PAGES[0].url`) and added `tests/seo.test.ts`.
- **Outcome / Next Step**: Re-deploy and click "Validate Fix" in Google Search Console for Merchant Listings / Product Snippets and re-submit `https://www.pinarlik.com/sitemap.xml` (do not submit `http://` or non-`www` URLs, which intentionally 308-redirect at Vercel DNS/edge).
- **Related**: `src/lib/seo.ts`, `src/components/JsonLd.tsx`, `src/app/page.tsx`, `src/app/urunler/page.tsx`, `tests/seo.test.ts`, `src/lib/EGM.md`, `docs/architecture/contracts/catalog-ai-feed.odcs.yaml`

### 2026-12-18 — Expand Architecture Diagrams to Full Stage 4 Suite (`01`–`12` + `13`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Expanded `docs/architecture/diagrams/` from the initial 5 diagrams to the full Stage 4 architecture suite (`01-c4-system-context.mmd`, `02-c4-container.mmd`, `03-c4-component.mmd`, `04-uml-use-case.mmd`, `05-uml-activity.mmd`, `06-uml-sequence.mmd`, `07-uml-class.mmd`, `08-uml-component.mmd`, `09-uml-deployment.mmd`, `11-bpmn-swimlane.mmd`, `12-dfd-level-0-and-1.mmd`, and `13-epic-dependency-roadmap.mmd`), cross-checked field-for-field against `src/types/index.ts` and `docs/architecture/contracts/`, with `10-erd.mmd` intentionally omitted for the zero-DB storefront.
- **Outcome / Next Step**: Legacy 5-file diagram names removed; maintain the full suite alongside `docs/architecture/contracts/` whenever ADRs, routes, types, or Epics change.
- **Related**: `docs/architecture/diagrams/README.md`, `docs/architecture/contracts/openapi.yaml`, `docs/architecture/contracts/catalog-ai-feed.odcs.yaml`, `docs/adrs/README.md`

### 2026-12-17 — Architecture Folder Restructuring & OpenAPI / ODCS YAML Contracts
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Reorganized architecture artifacts under `docs/architecture/diagrams/` (moving `docs/diagram/*` and updating traceability links) and `docs/architecture/contracts/` (adding machine-readable `openapi.yaml` [OpenAPI 3.1.0], `catalog-ai-feed.odcs.yaml` [ODCS v3.2.0], and `README.md` explaining intentional omission of `asyncapi.yaml`), and upgraded the global `architecture-diagrams-contracts` skill.
- **Outcome / Next Step**: Contracts and Mermaid diagrams trace directly to `ADR-0001`–`0003`, `tests/*.test.ts` (`pnpm test`), and shipped services under `src/lib/`.
- **Related**: `docs/architecture/diagrams/README.md`, `docs/architecture/contracts/README.md`, `docs/architecture/contracts/openapi.yaml`, `docs/architecture/contracts/catalog-ai-feed.odcs.yaml`, `.agents/rules/governance-and-workflow.md`

### 2026-12-17 — Architecture & Design Mermaid Diagrams (`docs/diagram/`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Created `docs/diagram/README.md` and five standalone raw Mermaid `.mmd` files (`01-system-context.mmd`, `02-container-architecture.mmd`, `03-core-user-flows.mmd`, `04-domain-data-model.mmd`, `05-epic-dependency-roadmap.mmd`) grounded directly in `docs/adrs/`, `docs/epic/`, boundary `EGM.md` contracts, and shipped modules under `src/`, and registered `docs/diagram/` in `.agents/rules/governance-and-workflow.md`.
- **Outcome / Next Step**: Maintain affected `.mmd` files whenever ADRs, proxy routes, APIs/services, or Epic milestones evolve.
- **Related**: `docs/diagram/README.md`, `docs/diagram/01-system-context.mmd`, `docs/diagram/02-container-architecture.mmd`, `docs/diagram/03-core-user-flows.mmd`, `docs/diagram/04-domain-data-model.mmd`, `docs/diagram/05-epic-dependency-roadmap.mmd`, `.agents/rules/governance-and-workflow.md`

### 2026-12-16 — Project Feasibility Study, ISO 31000 SWOT Risk Register & PERT/Monte Carlo Delivery Plan
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Added `docs/epic/feasibility-study.md` (`FEAS-PINARLIK-001`), `docs/epic/swot-risk-register.md` (`RISK-PINARLIK-001` with `RSK-001`–`RSK-007`), and `docs/epic/delivery-plan.md` (`PLAN-PINARLIK-001` covering vertical slices `SL-01`–`SL-05`, 20,000-trial Monte Carlo bounds, Mermaid DAG/Gantt, and WIP-limited Kanban), and linked them in `docs/epic/README.md`.
- **Outcome / Next Step**: Next-horizon delivery slices (`US-290`, `US-590`) follow the Kanban exit gates and PERT/Monte Carlo buffers.
- **Related**: `docs/epic/feasibility-study.md`, `docs/epic/swot-risk-register.md`, `docs/epic/delivery-plan.md`, `docs/epic/README.md`

### 2026-12-14 — ISO/IEC 25010:2023 `P1` & `P2` Quality, Accessibility, Config & Unit Test Improvements
- **Type**: Request
- **Status**: Implemented
- **Summary**: Executed all `P1` and `P2` improvements from the read-only ISO/IEC 25010:2023 audit: fixed `Navbar.tsx` React 19 `useEffect` lint error (`aria-expanded`, link-click & `Escape` drawer close) and removed unused icon imports (`Footer.tsx`, `ProductDetailModal.tsx`) so full `pnpm run lint` passes with `0` errors/warnings; added `role="dialog"`, `aria-modal="true"`, `Escape`-key close, keyboard-accessible card triggers, and modal `<Image fill>` `sizes` across `ProductDetailModal.tsx`, `GalleryClient.tsx`, and `InstagramFeed.tsx`; tracked `.env.example` via `!.env.example` and wired `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_ADSENSE_PUB_ID`, and `NEXT_PUBLIC_SITE_URL` cleanly through `src/lib/seo.ts`, `src/app/layout.tsx`, `src/components/AdSenseBanner.tsx`, and `scripts/submit-indexnow.mjs`; and added a zero-dependency Node `node:test` unit suite (`pnpm test`, `tests/*.test.ts`) for all core services and rate limiting.
- **Outcome / Next Step**: Implemented and verified (`pnpm run lint`, `pnpm test`, and `pnpm run build` all pass cleanly); add `NEXT_PUBLIC_GA_MEASUREMENT_ID` / `NEXT_PUBLIC_ADSENSE_PUB_ID` / `NEXT_PUBLIC_SITE_URL` to Vercel Environment Variables if customizing per environment.
- **Related**: `.gitignore`, `.env.example`, `package.json`, `scripts/ts-alias-loader.mjs`, `scripts/submit-indexnow.mjs`, `src/lib/seo.ts`, `src/app/layout.tsx`, `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/components/ProductDetailModal.tsx`, `src/components/GalleryClient.tsx`, `src/components/InstagramFeed.tsx`, `src/components/AdSenseBanner.tsx`, `tests/*.test.ts`

### 2026-12-14 — Zero-Overlap Governance Cleanup (`AGENTS.md`, `.agents/`, `EGM.md`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Pruned overlapping AI specification and history layers down to the lean Essential Core: removed unused Spec Kit (`.specify/`, 9 `speckit-*` skills), OpenSpec (`openspec/`, 6 `openspec-*` skills), duplicate local `pinarlik-release-checklist` skill (folded release hygiene into `.agents/rules/quality-and-security.md` and standardized commit drafts on global `github-deploy-summary`), obsolete `docs/2026-12-08_DRIFT_REPORT.md` & `docs/update_coding_standards.md`, and 15 redundant leaf `EGM.md` files (retaining strictly 4 boundary `EGM.md` contracts: root `EGM.md`, `src/lib/EGM.md`, `src/app/api/EGM.md`, `src/components/EGM.md`). Also reverted `.specify/` and `openspec/` defaults from global `bootstrap-project-agents`.
- **Outcome / Next Step**: `docs/project-log.md` serves as the single canonical project history & decision log alongside `docs/epic/` scope, `docs/adrs/` guardrails, and boundary `EGM.md` contracts.
- **Related**: `AGENTS.md`, `.agents/rules/governance-and-workflow.md`, `.agents/rules/quality-and-security.md`, `EGM.md`, `src/lib/EGM.md`, `src/app/api/EGM.md`, `src/components/EGM.md`, `docs/epic/README.md`

### 2026-12-11 — Implement Live Instagram Graph API Sync (`US-190`) & Setup Guide
- **Type**: Request
- **Status**: Implemented
- **Summary**: Implemented official Meta/Instagram Graph API synchronization in `src/lib/instagramService.ts` (supporting `EAA...` System-User/Unified Login tokens and `IG...` tokens via Bearer auth, 15-minute cache, 60-second refresh cooldown, video `thumbnail_url` mapping, and automatic fallback to curated `INSTAGRAM_POSTS`), updated `/api/instagram`, `useInstagramFeed.ts`, `InstagramFeed.tsx`, and `next.config.ts` (`*.fbcdn.net` CSP + image patterns), and added the reusable `docs/instagram_link_setup.md` blueprint.
- **Outcome / Next Step**: Implemented and verified; verify live feed at `/api/instagram` with local `pnpm dev` and ensure `INSTAGRAM_ACCESS_TOKEN` is set in Vercel Production & Preview Environment Variables.
- **Related**: `src/lib/instagramService.ts`, `src/app/api/instagram/route.ts`, `next.config.ts`, `src/hooks/useInstagramFeed.ts`, `src/components/InstagramFeed.tsx`, `docs/instagram_link_setup.md`, `docs/epic/stories/US-190-live-instagram-graph-api-sync.md`

### 2026-12-11 — Remove `/indexnow` Web Page & Automate Vercel Post-Deploy IndexNow Push
- **Type**: Request
- **Status**: Implemented
- **Summary**: Deleted `src/app/indexnow/` and `src/components/IndexNowClient.tsx` so no public/manual `/indexnow` web page exists, and added `scripts/submit-indexnow.mjs` triggered via `postbuild` in `package.json` to push all canonical `sitemap.xml` URLs to IndexNow automatically during Vercel production deploys (`VERCEL=1` + `VERCEL_ENV=production`) without blocking builds on transient upstream errors.
- **Outcome / Next Step**: Verified clean `17`-page build after clearing `.next`, `pnpm run indexnow:dry-run`, and HTTP `404` on `/indexnow`; configure `INSTAGRAM_ACCESS_TOKEN` when ready to implement `US-190` live Instagram Graph API sync.
- **Related**: `scripts/submit-indexnow.mjs`, `package.json`, `.agents/rules/seo-and-geo.md`, `docs/epic/stories/US-403-indexnow-admin-submission-hardening.md`

### 2026-12-10 — Project Plan Epics/Stories, SMTP Strict Error, IndexNow Hardening & CevizIQ Waitlist Modal
- **Type**: Request
- **Status**: Implemented
- **Summary**: Executed `project-plan` + 7-lens EGM stress-test (`docs/epic/concepts-brief.md`) to scaffold `docs/epic/` (`README.md`, `EPIC-01..05`, `stories/US-101..590`), separating runtime security (`EPIC-05`) from handover governance (`docs/epic/README.md`). Removed the silent HTTP `200` SMTP fallback (`src/lib/contactService.ts` now fails closed with `503`), added `.env.example`, excluded `/indexnow` from `SITE_PAGES`/`sitemap.xml`/`llms.txt` with `noindex` + strict `URL.origin` check + upstream error propagation, and added an interactive CevizIQ development-notice & Google Play waitlist modal (`CevizIQWaitlistModal`) routed through hardened `POST /api/contact`.
- **Outcome / Next Step**: Implemented and verified; review any remaining Structural Scope Mixing details in `docs/epic/`.
- **Related**: `docs/epic/README.md`, `.env.example`, `src/lib/contactService.ts`, `src/lib/seo.ts`, `src/lib/indexnowService.ts`, `src/app/api/indexnow/route.ts`, `src/app/indexnow/page.tsx`, `src/app/CevizIQ/page.tsx`, `src/components/ceviziq/CevizIQWaitlistModal.tsx`

### 2026-12-10 — ADRs as Machine-Readable AI Context (`docs/adrs/`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Added `docs/adrs/` (`README.md`, `0000-template.md`, `ADR-0001`, `ADR-0002`, `ADR-0003`) with `applies_to` YAML frontmatter and `## Agent Guardrails (Non-Negotiable)` sections, linked them in `AGENTS.md` and `.agents/rules/governance-and-workflow.md`, and updated the global `bootstrap-project-agents` skill (`SKILL.md` + `references/adr-template.md`) so future projects scaffold `docs/adrs/` automatically.
- **Outcome / Next Step**: Future architectural shifts append a new numbered ADR (`000N-*.md`) with `supersedes` rather than overwriting accepted history.
- **Related**: `docs/adrs/README.md`, `docs/adrs/0000-template.md`, `AGENTS.md`, `.agents/rules/governance-and-workflow.md`

### 2026-12-10 — OWASP Security Hardening Follow-Ups
- **Type**: Request
- **Status**: Implemented
- **Summary**: Hardened public API endpoints and HTTP responses: gated `POST /api/indexnow` behind constant-time `INDEXNOW_ADMIN_TOKEN` header verification + UI token prompt (`IndexNowClient`), configured baseline security headers (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`) in `next.config.ts`, and added bounded per-IP `POST` rate limiting in `src/proxy.ts` (`src/lib/rateLimit.ts`) plus a `website` honeypot and `formLoadedAt` timing challenge on `/api/contact`.
- **Outcome / Next Step**: Implemented and verified against ESLint, `pnpm run build`, and local HTTP runtime smoke tests; configure `INDEXNOW_ADMIN_TOKEN` in production environment variables before invoking `POST /api/indexnow`.
- **Related**: `next.config.ts`, `src/proxy.ts`, `src/lib/rateLimit.ts`, `src/lib/indexnowService.ts`, `src/lib/contactService.ts`, `src/app/api/indexnow/route.ts`, `src/components/IndexNowClient.tsx`, `src/components/ContactForm.tsx`

### 2026-12-10 — Coding Standards Refactoring ([STD-01]–[STD-06])
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Standardized the codebase against MVC layer separation, SOLID, and DRY across five incremental phases: centralized contact/navigation constants (`src/data/site.ts`), thinned `/api/contact` into `src/lib/contactService.ts` with HTML escaping and header sanitization, extracted `src/lib/indexnowService.ts` and lifted `ProductDetailModal` out of `ProductCard`, unified `/api/instagram` fetching into `src/hooks/useInstagramFeed.ts`, and split `/CevizIQ` data models and section components (`src/data/cevizIQ.ts`, `src/components/ceviziq/`).
- **Outcome / Next Step**: Phases 1–5 committed cleanly (`8781128`, `a45b61c`, `aaa62d5`, `0dc93c4`, `e732990`); Phase 6 ESLint, production build, hygiene scans, HTTP smoke gate, and OWASP review verified.
- **Related**: `commits 8781128..e732990`, `src/data/site.ts`, `src/lib/contactService.ts`, `src/lib/indexnowService.ts`, `src/hooks/useInstagramFeed.ts`, `src/data/cevizIQ.ts`, `src/components/ceviziq/`

---

## References & Referrals

- [Architecture Diagrams](./architecture/diagrams/README.md) & [YAML Interface & Data Contracts](./architecture/contracts/README.md)
- [Instagram Live Feed Setup Blueprint](./instagram_link_setup.md)
- [Architecture Decision Records (ADRs)](./adrs/README.md)
- [MCP Architecture Guide](./mcp-guide.md) & [Example MCP Config](./mcp_config.example.json)
- [Antigravity Toolset Guide](./Antigravity_toolset.md)
- [AI Customizations Guide](./ai-customizations-guide.md)
- [AI Tooling Setup](./ai-tooling-setup.md)
