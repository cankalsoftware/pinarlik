---
doc_id: RISK-PINARLIK-001
standard: ISO-31000-2018
epics_assessed: [EPIC-01, EPIC-02, EPIC-03, EPIC-04, EPIC-05]
adrs_enforced: [ADR-0001, ADR-0002, ADR-0003]
status: active
---

# `pinarlik.com` SWOT & ISO 31000 Risk Register

## 1. Project-Level SWOT (Delivery & Solution Scope)

- **Strengths**: Static-first Next.js 16 architecture (`17/17` static pages), `0`-error full-repo ESLint, `15/15` passing zero-dependency `node:test` specs, strict OWASP security headers/CSP & anti-bot defenses, clear Zero-Overlap governance (`docs/adrs/`, `docs/epic/`, `4` boundary `EGM.md` files), and authentic Denizli/Tavas farm assets.
- **Weaknesses**: Process-local in-memory `buckets` rate limiter (`src/lib/rateLimit.ts`) and `feedCache` (`src/lib/instagramService.ts`) reset across serverless cold starts and isolates; `public/llms*.txt` and homepage flagship cards (`src/app/page.tsx`) still require manual synchronization with `src/data/products.ts` (`US-590`); live browser Core Web Vitals remain unmeasured locally.
- **Opportunities**: Upcoming CevizIQ Google Play / App Store launch (`US-290`) capturing Turkish walnut growers organically; build-time `llms*.txt` automation eliminating AEO/GEO drift; official Meta Graph API feed automatically surfacing seasonal harvest updates on `/` and `/galeri`.
- **Threats**: Meta Business Portfolio permission/token changes or CDN URL expiry breaking live Instagram thumbnails; Google Play / App Store review rejection if `/ceviziq/gizlilik` or `/ceviziq/veri-silme` routes are missing at submission; SMTP credential rotation or spam floods hitting mail quotas; scope creep into premature e-commerce/DB development.

## 2. Scored Risk Register (Scale: Likelihood `1–5` × Impact `1–5` = Score `1–25`)

| Risk ID | Risk Description (Linked Epic / ADR) | L | I | Score (RAG) | Early-Warning Trigger | Mitigation (Proactive) | Contingency (Fallback) | Owner |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| `RSK-001` | SMTP outage, credential rotation, or mailbox quota throttling prevents `/api/contact` lead delivery (`EPIC-03`, `ADR-0003`) | 2 | 4 | **8 (Amber)** | `/api/contact` returns HTTP `503` or `500` in server logs | Require valid `SMTP_*` via `.env.example`, fail closed (`503`) with explicit phone notice, guard via `5 / 10 min` rate limit + honeypot | Modal/form error banner directs visitor immediately to `0532 373 96 05` call & WhatsApp CTAs | Site Maintainer |
| `RSK-002` | Meta Graph API token/asset mapping change or missing `fbcdn.net` / `cdninstagram.com` image (`US-190`, `EPIC-01`) | 3 | 2 | **6 (Amber)** | `GET /api/instagram` returns `"source": "fallback"` when `INSTAGRAM_ACCESS_TOKEN` is set | Permanent System-User `EAA...` Bearer token, `VIDEO` `thumbnail_url` mapping, `**.fbcdn.net` CSP allowlist, and 15-min cache documented in `docs/instagram_link_setup.md` | Automatic HTTP `200` fallback to curated static `INSTAGRAM_POSTS` (`public/images/`) with zero page failure | Site Maintainer |
| `RSK-003` | Google Play / App Store review rejection due to missing `/ceviziq/gizlilik` or `/ceviziq/veri-silme` subpaths (`US-290`, `ADR-0001`) | 3 | 3 | **9 (Amber)** | App store pre-submission checklist flags unreachable privacy/account-deletion URL (`404`) | Build dedicated policy pages and register case-insensitive subpath handling in `src/proxy.ts` (`SL-01`) before store submission | Publish static policy route updates prior to resubmission; waitlist modal stays active (`US-205`) until approved | App & Web Lead |
| `RSK-004` | Serverless isolate resets or spoofed `x-forwarded-for` headers bypass single-instance rate limits (`EPIC-05`, `ADR-0001`) | 3 | 2 | **6 (Amber)** | Spike in repetitive bot inquiries passing `2000ms` timing challenge across cold instances | Bounded `MAX_BUCKETS = 2000` limiter in `src/proxy.ts` paired with Vercel edge WAF, honeypot, and `2000ms` timing filter | Upgrade `checkRateLimit` backing store to Redis / Upstash KV if multi-instance abuse exceeds WAF friction | Site Maintainer |
| `RSK-005` | Product, FAQ, or contact drift between `src/data/*`, homepage flagship cards, and `public/llms*.txt` (`US-590`, `EPIC-04`) | 3 | 2 | **6 (Amber)** | New product/FAQ added in `src/data/` differs from `public/llms*.txt` or `src/app/page.tsx` | Single-source constants (`src/data/site.ts`, `src/lib/seo.ts`), release hygiene checks in `.agents/rules/seo-and-geo.md`, and planned build-time generator (`SL-02`) | Run manual sync across `public/llms*.txt` + `src/app/page.tsx` during review before commit | Site Maintainer |
| `RSK-006` | Scope creep into unapproved database/payment cart or leaked banned copy / private portal URLs (`ADR-0002`, `ADR-0003`) | 2 | 4 | **8 (Amber)** | PR modifies `src/` outside `docs/epic/README.md` or triggers copy-hygiene regex scan | Negative Scope Fence (`Won't Have`) in `docs/epic/README.md`, machine-readable ADRs (`docs/adrs/`), and regex copy scan rule in `.agents/rules/quality-and-security.md` | Reject out-of-scope edits, revert non-compliant copy, and log parked ideas strictly in `docs/project-log.md` | Tech Lead |
| `RSK-007` | Global AdSense script weight / CSP footprint degrades mobile Core Web Vitals on conversion pages (`US-590`, `ISO-25010`) | 2 | 2 | **4 (Green)** | Mobile Lighthouse score drops below target on `/`, `/urunler`, or `/CevizIQ` | Scheduled runtime Lighthouse audit & AdSense placement review in `SL-03` | Scope `<script>` loading to content/editorial pages only and tighten CSP `script-src` | Site Maintainer |
