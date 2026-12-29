# Threat Model — `pinarlik.com` (STRIDE + LINDDUN-lite)

Git-tracked living threat model derived directly from [12-dfd-level-0-and-1.mmd](../architecture/diagrams/12-dfd-level-0-and-1.mmd) — zero redrawn shadow diagrams. Paired with the visual machine-readable companion:
- **OWASP Threat Dragon (v2.2 visual JSON)**: [pinarlik-threat-dragon.json](./pinarlik-threat-dragon.json)

> **Scope & Honesty Note**: Every trust boundary, actor, process, store, and data flow matches `src/` and `docs/architecture/diagrams/12-dfd-level-0-and-1.mmd` as of `2026-12-29`. Legal/regulatory statements below are engineering risk notes — flag final KVKK, UK GDPR, PECR, or ICO questions for qualified human legal verification.

---

## 1. Verified Trust Boundaries (`12-dfd-level-0-and-1.mmd`)

| Boundary | Label | Verified Components |
| :---: | :--- | :--- |
| **TB0** | Untrusted Public Internet | Buyers, CevizIQ Visitors & Bots (`USER`); Search & AI Crawlers (`CRAWL`); Google Analytics GA4 & Opt-In AdSense (`GOOGLE_EXT`) |
| **TB1** | Edge & App Router (`ADR-0001` / `ADR-0002`) | `next.config.ts` headers + `src/proxy.ts` (`308` redirects, IP rate limit, non-PII `pinarlik_region` cookie) (`P0`); thin API routes `/api/contact`, `/api/indexnow`, `/api/instagram` (`P1`) |
| **TB2** | Transient PII Isolation Zone (`ADR-0003`) | `src/lib/contactService.ts` (`P2`); encrypted SMTP TLS relay only (`SMTP`) — zero database persistence |
| **TB3** | Server-Only Secret & Admin Token Boundary | `src/lib/indexnowService.ts` (`P3`); `src/lib/instagramService.ts` (`P4`); `api.indexnow.org` & Meta Graph API `v22.0` (`EXT_AUTH`) |
| **TB4** | Zero-PII Public Feed Gate | Static catalog `src/data/*` (`D_CAT`); `src/lib/seo.ts` contract filter (`P5`); public `JSON-LD`, `sitemap.xml`, `llms*.txt` (`FEEDS`) |

---

## 2. Updated Post-Fix STRIDE & LINDDUN-lite Threat Table (`2026-12-29`)

| DFD Boundary / Element | STRIDE / Privacy Category | Threat | Verified Control (`file` / ADR) | Status | Residual Risk / Next Action |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `TB0 → TB1` (`P0` / `P1`, `next@16.5.3`) | **E / T / D** | Image Optimization SVG / Server Action CVEs or `X-Powered-By` fingerprint | Upgraded `next@16.5.3` (`0` Critical/High CVEs); `poweredByHeader: false`; unused `images.unsplash.com` removed (`next.config.ts`); `dangerouslyAllowSVG` off | **Mitigated** | Low — keep `pnpm audit` checked on dependency updates. |
| `TB0 → TB1` (`P0`, `ContactForm` & waitlist) | **I / T** *(ZAP `[10024]` / `[10031]`)* | HTML form fallback submitting PII via GET query string | `method="post"` on `ContactForm.tsx` and `CevizIQWaitlistModal.tsx`; `serializeJsonLd()` escapes `<` → `\u003c` across `JsonLd.tsx` and all pages | **Mitigated** | Low — re-verify ZAP after restarting local port `3000`. |
| `TB1 → TB2` (`POST /api/contact` → `SMTP`) | **T / I** *(Recipient Injection)* | Crafted email exploiting `nodemailer` `addressparser` or CRLF/HTML email injection | Upgraded `nodemailer@10.6.11`; tightened `EMAIL_PATTERN`; `escapeHtml` + `sanitizeHeaderValue`; TLS cert verification on by default; `16 KB` `413` cap | **Mitigated** | Low — zero PII logged on `503`/`500` (verified by `tests/contactService.test.ts`). |
| `TB0 → TB1` (`POST /api/contact`) | **D** *(Spam / Quota Exhaustion)* | Automated bots bypassing per-instance in-memory rate limits | `website` honeypot (silent `200`), `>=2000ms` timing check, `16 KB` body cap (`413`), `5/10m` rate limit preferring `x-vercel-forwarded-for`/`cf-connecting-ip`/`x-real-ip` | **Open (Accepted)** | Low–Med — serverless cold starts reset in-memory buckets; add Turnstile/Redis only if spam spikes. |
| `TB1 → TB3` (`POST /api/indexnow`) | **S / E / SSRF** | Unauthorized submission, arbitrary-URL SSRF, or oversized JSON | Constant-time SHA-256 `timingSafeEqual` fail-closed (`503`/`401`), exact `URL.origin` filter, `32 KB` body cap (`413`), `10/15m` limit, `error.message`-only logs | **Mitigated** | Low. |
| `TB1 → TB3` (`GET /api/instagram?refresh=1`) | **D** *(API Quota Drain)* | Repeated `?refresh=1` calls bypassing CDN cache | `60s` server cooldown, `15m` in-memory TTL, Bearer header only, automatic curated fallback | **Mitigated** | Low. |
| `TB0 ↔ GOOGLE_EXT` *(GA4 / Opt-in AdSense)* | **LINDDUN: Linkability, Disclosure, Unawareness** | Analytics/ad tracking without regional notice or consent | Consent Mode v2 default **`denied`**; TR (`/gizlilik-politikasi`) & UK (`/privacy-policy`) notices via non-PII `pinarlik_region` cookie (zero IP storage); AdSense opt-in only + future UK CMP handoff (`NEXT_PUBLIC_ADSENSE_MANAGES_UK_CMP`) | **Mitigated** | Low — remove `NEXT_PUBLIC_ADSENSE_PUB_ID` from `.env.local` & Vercel env vars if keeping AdSense off. |
| `TB0 → TB1` (`CSP` Headers) | **T** *(XSS Defence-in-Depth)* | `script-src 'unsafe-inline'` weakens strict XSS defence | Strict `default-src 'self'`, `object-src 'none'`, `frame-ancestors 'self'`, `HSTS` preload, `serializeJsonLd()` | **Open (Accepted)** | Low–Med — `'unsafe-inline'` required for Next.js hydration & Google Analytics; evaluate nonce middleware only if AdSense stays permanently off. |
| `CI / Supply Chain` | **T / ASI04** | Mutable CI tags, `curl \| sh` installers, or copyleft/BSL drift | `pr-agent` pinned to 40-char SHA; `semgrep/semgrep:1.190.0` (advisory); piped `curl \| sh` removed; `docs/security/licence-ip-register.md` (`0` restricted deps); Stage 8 guardrails in `AGENTS.md` | **Mitigated** | Low — `2` dev-only Moderate `minimatch@10.2.6` advisories tracked under `@stryker-mutator/core@10.2.0`. |
| `Hosting Platform` *(External)* | **Compliance / ToS** | Commercial storefront running on non-commercial Hobby tier | Early dev/testing only; migration to commercial VPS logged in `docs/project-log.md` | **Open (Planned)** | Medium — complete VPS migration prior to commercial rollout. |

---

## 3. Explicitly `N/A` Scope
- **Persistent Customer Database / SQLite / User Accounts / Sessions / JWT / OAuth Login**: `N/A` — stateless storefront with zero DB and zero end-user authentication.
- **On-Device ML / LLM / Autonomous Agent Runtime / MCP Server**: `N/A` — no ML model or LLM SDK in `src/` (only CI PR-Agent in `.github/workflows/pr-review.yml`).
- **OWASP `pytm` (`threat_model.py`)**: `N/A` — pure TypeScript/Next.js repository with no Python runtime (use [pinarlik-threat-dragon.json](./pinarlik-threat-dragon.json) in OWASP Threat Dragon instead; reserve `pytm` for Python/ML/AI-agent repos).

---

## 4. How to Open the Tool-Backed Model

- **OWASP Threat Dragon (Visual UI — Desktop or Web)**: Open [pinarlik-threat-dragon.json](./pinarlik-threat-dragon.json) directly in OWASP Threat Dragon (`v2.2+`) to inspect or edit trust boundaries, flows, and STRIDE threats visually.
