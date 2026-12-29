# Consolidated Stateless Goldfish Review Report — `docs/security/threat-model.md`

- **Date**: `2026-12-29`
- **Target Document**: `docs/security/threat-model.md`
- **GoldfishContext Passed** *(omitted for `egm-comprehension` per Step 6)*: `docs/architecture/diagrams/12-dfd-level-0-and-1.mmd`, `docs/security/licence-ip-register.md`, `docs/adrs/0003-public-api-security-and-public-repo-safety.md`, `AGENTS.md`
- **Reviewers Invoked (Fresh Context)**: `egm-zoom-out`, `egm-comprehension`, `egm-design`, `egm-codebase-details`
- **Scope**: Read-only review. No application code or target document edits were applied during this run.

---

## What This Document Says

This document is a living threat model for `pinarlik.com` as of `2026-12-29`, derived from a Data Flow Diagram (`12-dfd-level-0-and-1.mmd`) and paired with an OWASP Threat Dragon JSON file (`pinarlik-threat-dragon.json`). It describes a stateless Next.js web storefront with no database and no end-user accounts, organized into five trust boundaries:

- **TB0 (Untrusted Public Internet)**: End users (buyers, CevizIQ visitors, bots), search/AI crawlers, and external Google scripts (GA4 analytics and opt-in AdSense).
- **TB1 (Edge & App Router)**: HTTP headers (`next.config.ts`), `src/proxy.ts` (308 redirects, IP rate limiting, non-PII `pinarlik_region` cookie), and three API routes (`/api/contact`, `/api/indexnow`, `/api/instagram`).
- **TB2 (Transient PII Isolation Zone)**: `src/lib/contactService.ts`, which relays contact submissions over encrypted SMTP TLS without writing to a database.
- **TB3 (Server-Only Secret & Admin Token Boundary)**: `src/lib/indexnowService.ts` and `src/lib/instagramService.ts`, which talk to `api.indexnow.org` and Meta Graph API `v22.0`.
- **TB4 (Zero-PII Public Feed Gate)**: Static catalog data (`src/data/*`) filtered by `src/lib/seo.ts` to emit public `JSON-LD`, `sitemap.xml`, and `llms*.txt`.

The document then lists 10 post-fix threats/risks across STRIDE, privacy (LINDDUN-lite), supply chain, and hosting-tier compliance, alongside explicit out-of-scope (`N/A`) areas and instructions for opening the Threat Dragon visual file.

## Key Operational Takeaways

- **Mitigated (7 items)**: Next.js upgrade (`next@16.5.3`) and image/header hardening; form POST methods and JSON-LD `<` escaping; `nodemailer@10.6.11` upgrade, validation, escaping, TLS verification, and `16 KB` cap on `/api/contact`; constant-time SHA-256 auth, origin filtering, `32 KB` cap, and `10/15m` limit on `/api/indexnow`; cooldown, cache TTL, Bearer auth, and curated fallback on `/api/instagram?refresh=1`; Google Consent Mode v2 defaulting to `denied`, TR/UK privacy notices, and opt-in AdSense; pinned CI actions/container versions, removed `curl | sh`, licence register check, and repository security guardrails.
- **Open (Accepted) (2 items)**: (1) In-memory rate limits on `POST /api/contact` reset on serverless cold starts, leaving residual spam/quota risk (Turnstile/Redis deferred unless spam spikes). (2) `script-src 'unsafe-inline'` weakens strict CSP/XSS defence-in-depth because Next.js hydration and Google Analytics require it (nonce middleware deferred unless AdSense stays permanently off).
- **Open (Planned) (1 item)**: The site currently runs on a non-commercial "Hobby" hosting tier for early development/testing only and must migrate to a commercial VPS before commercial rollout.
- **Explicitly N/A**: Persistent customer database / SQLite / user accounts / sessions / JWT / OAuth; on-device ML / LLM / autonomous agent runtime / MCP server in `src/` (only a CI `pr-agent` workflow exists); and OWASP `pytm` (`threat_model.py`), since the repo is pure TypeScript/Next.js with no Python runtime.
- **Concrete follow-up actions noted**: Re-verify ZAP findings after restarting local port `3000`; keep `pnpm audit` checked (noting 2 dev-only Moderate `minimatch@10.2.6` advisories under `@stryker-mutator/core@10.2.0`); remove `NEXT_PUBLIC_ADSENSE_PUB_ID` from `.env.local` and Vercel env vars if keeping AdSense off; monitor spam spikes and AdSense status; and complete the commercial VPS migration before launch.

---

## Prioritized Consolidated Action Items

### 🔴 Blocker

1. **B-01 — SMTP TLS is not enforced on default port `587` and retains a fail-open env flag**
   - **Sources**: `egm-design`, `egm-codebase-details`, `egm-zoom-out`
   - **Evidence**: `src/lib/contactService.ts:285-296` sets `secure: smtpPort === 465` without `requireTLS: true`, so port `587` allows opportunistic plaintext fallback if `STARTTLS` is stripped. Line 295 also retains `SMTP_TLS_REJECT_UNAUTHORIZED !== "false"`, an undocumented kill-switch that silently disables certificate verification if misconfigured.
   - **Action**: Add `requireTLS: smtpPort !== 465` (or enforce `465`), remove or block the `SMTP_TLS_REJECT_UNAUTHORIZED=false` bypass when `NODE_ENV === "production"`, and reflect the exact transport contract in `threat-model.md`.

2. **B-02 — `POST /api/contact` anti-bot timing check is fail-open and proxy IP headers depend on edge stripping**
   - **Sources**: `egm-design`, `egm-codebase-details`, `egm-zoom-out`
   - **Evidence**: `src/lib/contactService.ts:324-332` returns `"ok"` whenever `formLoadedAt` is omitted or non-numeric, so direct API bots skip the `>=2000ms` delay trivially (and client-supplied timestamps are unsigned). Meanwhile, `getClientIp()` trusts `x-vercel-forwarded-for`, `cf-connecting-ip`, `x-real-ip`, and `x-forwarded-for` in order — safe behind Vercel/Cloudflare, spoofable on a direct VPS connection.
   - **Action**: Fail closed or add an HMAC-signed form token / Turnstile trigger threshold for `POST /api/contact`, document SPF/DKIM/DMARC and a daily SMTP circuit breaker, and add explicit proxy header-stripping rules to the VPS migration checklist.

---

### 🟡 Major

3. **M-01 — GA4 script loads before Consent Mode v2 default-`denied` ordering is structurally locked**
   - **Sources**: `egm-codebase-details`, `egm-design`
   - **Evidence**: `src/app/layout.tsx:129-158` loads `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}` in a separate `<Script strategy="afterInteractive">` tag from the inline `gtag('consent', 'default', ...)` snippet, and `src/lib/seo.ts:31-34` defaults `GA_MEASUREMENT_ID` to a hardcoded ID instead of making it opt-in.
   - **Action**: Emit `gtag('consent', 'default', ...)` unconditionally inline before `gtag/js` loads, and document GA4 cookieless-ping behaviour for human legal review.

4. **M-02 — `"Zero IP storage"` and `"Zero persistence"` claims overstate actual data lifecycle**
   - **Sources**: `egm-codebase-details`, `egm-zoom-out`, `egm-comprehension`
   - **Evidence**: `src/lib/rateLimit.ts:18,74-89` stores raw IP strings transiently in memory as `Map` keys (`MAX_BUCKETS = 2000`). `contactService.ts` -> SMTP persists customer inquiries inside the recipient mailbox and SMTP relay infrastructure (not in a website DB). `contactService.ts:402` logs raw `error.message`, which can echo rejected recipient emails (`550 <user@domain>`); `tests/contactService.test.ts:328` only tests a generic `"Simulated transport failure"` string.
   - **Action**: Clarify transient in-memory IP keys and mailbox/relay retention in `threat-model.md`, scrub email addresses from logged SMTP `error.message` strings, and add a unit test asserting SMTP-echoed addresses do not leak into logs.

5. **M-03 — `GET /api/instagram?refresh=1` cooldown is bypassed on cold starts, failures, and un-throttled requests**
   - **Sources**: `egm-codebase-details`, `egm-design`
   - **Evidence**: `src/lib/instagramService.ts:378-399` enforces the `60s` cooldown and `15m` TTL only after a *successful* live fetch populates `feedCache`; cold starts and repeated upstream failures bypass cooldowns completely. `src/app/api/instagram/route.ts:13-17` sets `Cache-Control: no-store` on `?refresh=1`, and `src/proxy.ts:6-9` omits `/api/instagram` from `API_RATE_LIMITS`. `threat-model.md` also omits `graph.instagram.com/v22.0/me/media` used for `IG...` tokens (`src/lib/instagramService.ts:310-312`).
   - **Action**: Rate-limit or remove unauthenticated `?refresh=1`, add failure backoff / negative caching, document `graph.instagram.com`, and verify whether remote Meta image URLs hit Meta servers prior to consent.

6. **M-04 — `TB4` (Zero-PII Public Feed Gate) and `CRAWL` have zero threat-table rows and overstate `seo.ts` enforcement**
   - **Sources**: `egm-codebase-details`, `egm-design`, `egm-comprehension`
   - **Evidence**: `TB4` appears in Section 1 and `12-dfd-level-0-and-1.mmd` but has no rows in Section 2. `src/lib/seo.ts` builds JSON-LD/metadata and escapes `<`, but performs no runtime validation against `docs/architecture/contracts/catalog-ai-feed.odcs.yaml` and does not generate or filter `public/llms*.txt`.
   - **Action**: Add `TB4` rows covering contract/hygiene checks in CI (zero PII, zero fixed retail prices, zero private URLs) and clarify that `seo.ts` is a static builder rather than a runtime validator.

7. **M-05 — Dual threat-model drift between `threat-model.md`, `pinarlik-threat-dragon.json`, and `12-dfd-level-0-and-1.mmd`**
   - **Sources**: `egm-zoom-out`, `egm-design`, `egm-codebase-details`
   - **Evidence**: Mermaid node IDs `P0`–`P5` disagree with rendered labels `P1`–`P6`. `pinarlik-threat-dragon.json` marks bot submissions `Mitigated` while `threat-model.md` marks them `Open (Accepted)`, drops the `FEEDS` node, numbers flows `1–11` vs `1–12`, and omits Instagram refresh, CI/supply-chain, `method="post"`, and Hosting Platform ToS rows.
   - **Action**: Designate one artifact authoritative (or sync labels, `FEEDS`, flow numbers, and threat statuses in a single pass), and flip Row 2 status from `Mitigated` to `Pending Re-verification` until ZAP is re-run on the restarted local server.

8. **M-06 — `POST /api/indexnow` duplicates `postbuild`, is mislabeled as SSRF, and `ADR-0003` references missing `IndexNowClient`**
   - **Sources**: `egm-zoom-out`, `egm-design`, `egm-comprehension`
   - **Evidence**: `scripts/submit-indexnow.mjs` already runs in `postbuild` on Vercel deploys. `POST /api/indexnow` only sends POST requests to the hardcoded `https://api.indexnow.org/indexnow` endpoint (so it is not classic SSRF, though `resolveIndexNowUrls` does not deduplicate or cap array length within `32 KB`). `ADR-0003` still mentions `IndexNowClient` even though the `/indexnow` page was removed (`404`).
   - **Action**: Either retire the public `POST /api/indexnow` route if `postbuild` suffices, or cap/dedupe `urlList`, return `400` on malformed JSON (currently falls back to `INDEXNOW_URLS` at `src/app/api/indexnow/route.ts:55-61`), clarify `503` vs `401`, and remove stale `IndexNowClient` mentions from `ADR-0003`.

9. **M-07 — Pre-launch self-managed VPS migration lacks a concrete security boundary checklist**
   - **Sources**: `egm-design`, `egm-zoom-out`, `egm-comprehension`
   - **Evidence**: Hosting migration from Vercel Hobby to a commercial VPS is logged as `Open (Planned)`, but the entire model assumes Vercel Edge protections (`x-vercel-forwarded-for`, CDN shielding, serverless isolation).
   - **Action**: Add a pre-launch VPS gate covering OS/container patching, reverse-proxy header sanitization, TLS renewal, on-disk secrets, firewall/rate-limit rules, `next/image` resource caps, and access-log IP retention.

10. **M-08 — `ADR-0003` copy-boundary conflict & unmodeled CI `PR-Agent` LLM diff egress**
    - **Sources**: `egm-design`, `egm-codebase-details`, `egm-zoom-out`, `egm-comprehension`
    - **Evidence**: `ADR-0003` bans `UK GDPR`, `PECR`, and `SQLite` across `docs/` with carve-outs only for `/privacy-policy` and `CookieConsentBanner.tsx`, yet `threat-model.md` cites them. Section 3 marks LLM/agent runtime `N/A` while `.github/workflows/pr-review.yml` sends public-PR diffs to Gemini with `issues: write` and `pull-requests: write`.
    - **Action**: Clarify `ADR-0003` to scope banned-jargon rules to customer-facing copy rather than internal security docs under `docs/security/`, and add one explicit CI `PR-Agent` threat row documenting trigger safety, token scope, and API spend limits.

11. **M-09 — Repudiation (`R`), alerting, and operational ownership missing from threat table**
    - **Sources**: `egm-design`, `egm-comprehension`
    - **Evidence**: No STRIDE `R` (Repudiation) rows exist, no alerting/monitoring is defined for `503`/`500` SMTP outages or `401` spikes on `/api/indexnow`, and `Open` risks lack named owners and review dates.
    - **Action**: Add concise Owner, Review Date, and non-PII observability/alerting notes (plus brief status legend and expanded links to `ADR-0001`–`0003`, `CevizIQ`, `Stage 8`, and `CevizIQWaitlistModal`'s `/api/contact` path).

---

### 🟢 Nit

- **N-01** (`egm-codebase-details`): Update `threat-model.md` CI/Supply-Chain row to reference `.github/workflows/security.yml` (Trivy FS + `pnpm audit --prod`), `semgrep/semgrep:1.190.0@sha256:...`, and note that `minimatch@10.2.6` comes from both `@stryker-mutator/core@10.2.0` **and** `@typescript-eslint/typescript-estree@8.71.0`.
- **N-02** (`egm-codebase-details`, `egm-zoom-out`): Gate AdSense domains in `next.config.ts` CSP on `Boolean(process.env.NEXT_PUBLIC_ADSENSE_PUB_ID)` instead of allowlisting them unconditionally while AdSense is inactive; explicitly set `dangerouslyAllowSVG: false` and remove deprecated `interest-cohort=()`.
- **N-03** (`egm-zoom-out`): Update `docs/security/licence-ip-register.md` to re-record `pnpm licenses list` counts post-`next@16.5.3` and note CI action/container licences (`pr-agent`, `semgrep`, `trivy-action`).
- **N-04** (`egm-zoom-out`): Anchor `postUrl` in `src/lib/instagramService.ts:121` to Instagram hosts instead of accepting any `https://` URL; document or restrict `?region=` overrides in `src/proxy.ts:55-66`.
- **N-05** (`egm-comprehension`): Expand acronyms and identifiers inline (`STRIDE` legend, `LINDDUN-lite` categories, `ASI04`, `ZAP [10024]/[10031]`, `KVKK`, `UK GDPR`, `PECR`, `ICO`, `BSL`, `MCP`, `pytm`, `IndexNow`, `llms*.txt`, `Turnstile`, `Consent Mode v2`, `CMP`, CVE/GHSA IDs), link referenced files (`AGENTS.md`, `licence-ip-register.md`, `project-log.md`, `tests/contactService.test.ts`), and remove the leftover `SQLite` template reference in Section 3.
- **N-06** (`egm-codebase-details`): Update stale `security-results/security-run-2026-12-28-results.md` references in `docs/project-log.md` to `docs/security-results/security-run-2026-12-28-results.md` (moved during today's housekeeping).

---

## Traceability Matrix

| Consolidated ID | Priority | Contributing Reviewers |
| :--- | :---: | :--- |
| `B-01` | 🔴 Blocker | `egm-design`, `egm-codebase-details`, `egm-zoom-out` |
| `B-02` | 🔴 Blocker | `egm-design`, `egm-codebase-details`, `egm-zoom-out` |
| `M-01` | 🟡 Major | `egm-codebase-details`, `egm-design` |
| `M-02` | 🟡 Major | `egm-codebase-details`, `egm-zoom-out`, `egm-comprehension` |
| `M-03` | 🟡 Major | `egm-codebase-details`, `egm-design` |
| `M-04` | 🟡 Major | `egm-codebase-details`, `egm-design`, `egm-comprehension` |
| `M-05` | 🟡 Major | `egm-zoom-out`, `egm-design`, `egm-codebase-details` |
| `M-06` | 🟡 Major | `egm-zoom-out`, `egm-design`, `egm-comprehension` |
| `M-07` | 🟡 Major | `egm-design`, `egm-zoom-out`, `egm-comprehension` |
| `M-08` | 🟡 Major | `egm-design`, `egm-codebase-details`, `egm-zoom-out`, `egm-comprehension` |
| `M-09` | 🟡 Major | `egm-design`, `egm-comprehension` |
| `N-01`–`N-06` | 🟢 Nit | `egm-codebase-details`, `egm-zoom-out`, `egm-comprehension` |
