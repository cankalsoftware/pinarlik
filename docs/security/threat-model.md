# Threat Model — `pinarlik.com` (STRIDE + LINDDUN-lite)

Open book-companion threat model (**authoritative ledger**) derived directly from [12-dfd-level-0-and-1.mmd](../architecture/diagrams/12-dfd-level-0-and-1.mmd). Paired with the visual companion [pinarlik-threat-dragon.json](./pinarlik-threat-dragon.json) (OWASP Threat Dragon `v2.2.0`).

> **Scope & Legal Notice**: `pinarlik.com` is a stateless Next.js 16 storefront for Pınarlık Doğal Gıda Ürünleri, including the **CevizIQ** mobile application showcase (`/CevizIQ`). Because this repository serves as an open book companion, `docs/security/` and `docs/egm-reports/` remain public and readable. All statements referencing **KVKK** (Turkey's Personal Data Protection Law No. 6698), **UK GDPR** (UK General Data Protection Regulation), **PECR** (Privacy and Electronic Communications Regulations), or the **ICO** (UK Information Commissioner's Office) are engineering risk notes — flag final compliance questions for qualified human legal verification.

---

## Legend & Quick Reference

- **STRIDE Categories**: **S** = Spoofing | **T** = Tampering | **R** = Repudiation | **I** = Information Disclosure | **D** = Denial of Service | **E** = Elevation of Privilege
- **LINDDUN-lite Privacy Probes**: Linkability, Identifiability, Non-repudiation, Detectability, Disclosure of Information, Unawareness, Non-compliance *(full privacy-engineering specification lives in the global `owasp-security` skill)*
- **Status Codes**: **Mitigated** = verified control active | **Pending Re-verification** = code fix landed, awaiting rerun of external scanner | **Open (Accepted)** = residual risk consciously deferred | **Open (Planned)** = scheduled remediation ahead of commercial launch
- **Key References**: [ADR-0001](../adrs/0001-proxy-redirects-and-api-rate-limiting.md) | [ADR-0002](../adrs/0002-layered-mvc-services-and-single-source-constants.md) | [ADR-0003](../adrs/0003-public-api-security-and-public-repo-safety.md) | [AGENTS.md](../../AGENTS.md) | [licence-ip-register.md](./licence-ip-register.md) | [vps-reverse-proxy-guide.md](./vps-reverse-proxy-guide.md) | [project-log.md](../project-log.md) | [contactService.test.ts](../../tests/contactService.test.ts)

---

## 1. Verified Trust Boundaries (`12-dfd-level-0-and-1.mmd`)

| Boundary | Label | Verified Components |
| :---: | :--- | :--- |
| **TB0** | Untrusted Public Internet | Buyers, CevizIQ Visitors & Bots (`USER`); Search & AI Crawlers (`CRAWL`); Google Analytics GA4 & Opt-In AdSense (`GOOGLE_EXT`) |
| **TB1** | Edge & App Router (`ADR-0001` / `ADR-0002`) | **`P0`**: `next.config.ts` headers + `src/proxy.ts` (`308` legacy `/CevizIQ` redirects, route IP rate limits, non-PII `pinarlik_region` cookie); **`P1`**: thin API route handlers (`/api/contact` `16 KB`, `/api/indexnow` `32 KB`, `/api/instagram`) |
| **TB2** | Transient PII Isolation Zone (`ADR-0003`) | **`P2`**: `src/lib/contactService.ts` (handles both contact form & `CevizIQWaitlistModal` via `POST /api/contact`, `submissionType: "ceviziq-waitlist"`); **`SMTP`**: outbound SMTP TLS relay & recipient mailbox *(no website database; mail persists inside recipient mailbox)* |
| **TB3** | Server-Only Secret & Admin Token Boundary | **`P3`**: `src/lib/indexnowService.ts` (IndexNow push indexing protocol); **`P4`**: `src/lib/instagramService.ts` (reads Meta Graph API `v22.0`); **`EXT_AUTH`**: `api.indexnow.org`, `graph.facebook.com`, and `graph.instagram.com` |
| **TB4** | Zero-PII Public Feed Gate | **`D_CAT`**: static catalog `src/data/*`; **`P5`**: `src/lib/seo.ts` static builders + `serializeJsonLd()` (`catalog-ai-feed.odcs.yaml` enforced via CI hygiene checks); **`FEEDS`**: `JSON-LD`, `sitemap.xml`, `llms.txt`, `llms-full.txt` |

---

## 2. Updated Post-Fix STRIDE & LINDDUN-lite Threat Table (`2026-12-29`)

| DFD Boundary / Element | Category | Threat | Verified Control / Evidence | Status | Owner / Review |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `TB0 → TB1` (`P0`, `next@16.5.3`) | **E / T / D** | Next.js Image Optimization SVG / Server Action CVEs (`GHSA-2464-fhr4-w9xw`, `GHSA-673q-mjm6-r5xr`, `CVE-2026-94482`) or `X-Powered-By` fingerprint | Upgraded `next@16.5.3`; `poweredByHeader: false`; explicit `dangerouslyAllowSVG: false`; unused `images.unsplash.com` removed (`next.config.ts`) | **Mitigated** | Engineering (per dep update) |
| `TB0 → TB1` (`P0`, `ContactForm` & `CevizIQWaitlistModal`) | **I / T** *(ZAP `[10024]` / `[10031]`)* | Sensitive Information in URL / User-Controllable Attribute if HTML form falls back to GET; script breakout in JSON-LD | `method="post"` on both forms; `serializeJsonLd()` escapes `<` → `\u003c` across `JsonLd.tsx` and all 9 pages | **Pending Re-verification** | Engineering (next local ZAP run) |
| `TB1 → TB2` (`POST /api/contact` → `SMTP`) | **T / I** | Nodemailer `addressparser` injection (`GHSA-8c8m-p3m8-cjg8`, `GHSA-m943-m63m-w62w`, `GHSA-85x2-q946-cp5h`), CRLF/HTML injection, TLS downgrade, or SMTP-echoed PII in error logs | Upgraded `nodemailer@10.6.11`; tightened `EMAIL_PATTERN`; `escapeHtml` + `sanitizeHeaderValue`; `tls: { rejectUnauthorized: true }` locked (no env bypass), `secure: true` on port `465`, `requireTLS: true` on non-`465` ports; `redactPiiFromErrorMessage()` scrubs email/phone from SMTP errors ([contactService.test.ts](../../tests/contactService.test.ts)); `16 KB` `413` cap | **Mitigated** | Engineering (quarterly) |
| `TB0 → TB1` (`POST /api/contact`) | **D** | Automated bots flooding SMTP quota or resetting in-memory rate limits (`5/10m`) across serverless cold starts | `website` honeypot (silent `200`), optional `formLoadedAt` (`>=2000ms` when present), `16 KB` cap (`413`), `rateLimit.ts` transient in-memory IP keys (`MAX_BUCKETS = 2000`) preferring platform headers | **Open (Accepted)** *(owner decision 2026-12-29: keep current controls; add Turnstile/HMAC if spam spikes)* | Owner (review if spam spikes) |
| `TB1 → TB3` (`POST /api/indexnow`) | **S / E / D** | Unauthorized IndexNow push indexing, duplicate/flooded URL arrays, or malformed JSON fallback | Fail-closed (`503` if `INDEXNOW_ADMIN_TOKEN` unset, `401` if invalid) via SHA-256 `timingSafeEqual`; `URL.origin` allowlist deduplicated & capped at `50` URLs; `32 KB` `413` cap; `400` on malformed JSON; `10/15m` limit; automatic `postbuild` (`scripts/submit-indexnow.mjs`) syncs all 9 URLs on every deploy (`VERCEL_ENV=production` or `INDEXNOW_AUTO_SUBMIT=true`) | **Mitigated** | Engineering (per deploy) |
| `TB1 → TB3` (`GET /api/instagram`) | **D** | Repeated requests exhausting Meta Graph API `v22.0` (`graph.facebook.com` / `graph.instagram.com`) quota or bypassing cache | `?refresh=1` bypass removed completely; strict `15m` cache TTL + `60s` failure backoff (`public, s-maxage=300, stale-while-revalidate=900`); outbound `Authorization: Bearer` header only; `isInstagramPermalinkUrl()` pins `postUrl` to `instagram.com`; curated fallback on errors | **Mitigated** | Engineering (quarterly) |
| `TB4 → CRAWL` (`D_CAT` → `P5` → `FEEDS`) | **I** | Accidental leakage of customer PII, fixed retail prices, or private URLs into public `JSON-LD`, `sitemap.xml`, or `llms*.txt` | `src/data/*` holds non-PII static constants only; `src/lib/seo.ts` static builders + `serializeJsonLd()` (`<` escaped); CI hygiene scans verify zero banned strings / secrets per `catalog-ai-feed.odcs.yaml` | **Mitigated** | Engineering (per PR) |
| `TB0 ↔ GOOGLE_EXT` *(GA4 / Opt-In AdSense)* | **LINDDUN: Linkability, Disclosure, Unawareness** | Analytics/ad tracking without regional notice or consent | Synchronous inline Consent Mode v2 default **`denied`** in `src/app/layout.tsx` `<head>` before `gtag.js` loads; non-PII `pinarlik_region` cookie routes **TR → KVKK (`/gizlilik-politikasi`)** and **UK/EEA → UK GDPR & PECR (`/privacy-policy`)** (`?region=` allows 24h preview override); AdSense strictly opt-in + CSP hosts gated on `NEXT_PUBLIC_ADSENSE_PUB_ID` | **Mitigated** | Legal/Owner (annual) |
| `TB0 → TB1` (`CSP` Headers) | **T** | `script-src 'unsafe-inline'` weakens strict XSS defence-in-depth | Strict `default-src 'self'`, `object-src 'none'`, `frame-ancestors 'self'`, `HSTS` preload, AdSense CSP hosts omitted when AdSense disabled, deprecated `interest-cohort=()` removed | **Open (Accepted)** | Engineering (if AdSense permanently off) |
| `CI / Supply Chain` | **T / ASI04** *(Agentic Supply Chain)* | Mutable CI tags, piped `curl \| sh` installers, or copyleft/BSL (`Business Source License`) drift | `13/13` actions pinned to 40-char SHAs across `code-health.yml`, `security.yml` (Trivy FS + `pnpm audit --prod`), & `pr-review.yml`; `semgrep/semgrep:1.190.0@sha256:...` (advisory); `curl \| sh` removed; `licence-ip-register.md` (`0` restricted deps); Stage 8 guardrails in `AGENTS.md` | **Mitigated** | Engineering (weekly CI cron) |
| `CI PR-Agent` (`pr-review.yml`) | **LLM01 / T** | Untrusted public-PR diffs sent to Gemini API (`gemini/gemini-2.5-flash`) with PR-write scopes | Isolated from read-only `code-health.yml`; fork-PR gated (same-repo non-draft PRs & `OWNER`/`MEMBER`/`COLLABORATOR` `/review`/`/improve` comments only); no `pull_request_target`; pinned 40-char SHA; skips cleanly when `GEMINI_API_KEY` unset | **Mitigated** | Engineering (per PR) |
| `TB1 / TB2 / TB3` *(All APIs)* | **R** *(Repudiation & Alerting)* | Silent `503`/`500` SMTP outages or `401` brute-force spikes without audit trail or alerting | Structured non-PII `console.error` tags (`[contact]`, `[instagram]`, `IndexNow submission error:`) with redacted SMTP messages; hosting platform logs retain transient runtime events | **Open (Accepted)** | Owner (add alert rules on VPS migration) |
| `Hosting Platform` *(External)* | **Compliance / ToS** | Commercial storefront running on non-commercial Hobby tier; standalone VPS requires proxy header stripping & IP-masked access logs | Early dev/testing only; migration to a self-managed commercial VPS logged in [project-log.md](../project-log.md); Nginx/Caddy header-stripping & masked logging documented in [vps-reverse-proxy-guide.md](./vps-reverse-proxy-guide.md) | **Open (Planned)** | Owner (pre-commercial launch) |

---

## 3. Explicitly `N/A` Scope
- **Persistent Website Database / User Accounts / Sessions / JWT / OAuth Login**: `N/A` — stateless storefront with zero website database and zero end-user accounts *(recipient email inbox holds delivered inquiries externally)*.
- **On-Device ML / LLM / Autonomous Agent Runtime / MCP (Model Context Protocol) Server**: `N/A` in `src/` — no ML model or LLM SDK ships to users (CI `PR-Agent` covered separately in Section 2).
- **OWASP `pytm` (`threat_model.py`)**: `N/A` — pure TypeScript/Next.js repository with no Python runtime (reserved for Python/ML/AI-agent projects).
- **Dev-Only Transitive Note**: `pnpm-lock.yaml` carries `minimatch@10.2.6` (`2` Moderate dev-only advisories) under **both** `@stryker-mutator/core@10.2.0` and `@typescript-eslint/typescript-estree@8.71.0`; neither ships in the production bundle.

---

## 4. Visual Model Companion
- **OWASP Threat Dragon (`v2.2+`)**: Open [pinarlik-threat-dragon.json](./pinarlik-threat-dragon.json) directly in Threat Dragon Desktop/Web to inspect trust boundaries `TB0`–`TB4`, `FEEDS`, and flows `1`–`12`. *(This Markdown file remains authoritative when statuses change.)*
