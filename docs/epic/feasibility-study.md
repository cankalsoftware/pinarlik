---
doc_id: FEAS-PINARLIK-001
adrs_enforced: [ADR-0001, ADR-0002, ADR-0003]
epics_assessed: [EPIC-01, EPIC-02, EPIC-03, EPIC-04, EPIC-05]
nfrs_assessed: [ISO-25010-Performance, ISO-25010-Reliability, ISO-25010-Security, ISO-25010-InteractionCapability, ISO-25010-Flexibility, ISO-25010-Safety]
status: active
---

# `pinarlik.com` Feasibility Study

## 1. Technical Feasibility & Architecture / Spike Assessment

| Option Assessed | Target Epic / ADR | Observed Implementation / Spike Result | Verdict |
| :--- | :--- | :--- | :--- |
| Headless CMS / SQL database + online checkout cart | `EPIC-01` / `ADR-0002` | Excluded by Phase 1 Negative Scope Fence (`Won't Have`); introduces database ops, payment/PCI custody, and static pricing maintenance on volatile farm harvest prices | **Rejected** |
| Unauthenticated Instagram profile HTML scraping | `US-190` / `EPIC-01` | Meta actively blocks cloud datacenter IPs (`429`/login walls); fails Reliability & Safe Integration checks | **Rejected** |
| Redirect definitions inside `next.config.ts` | `EPIC-05` / `ADR-0001` | Triggered infinite redirect loops on case-insensitive `/CevizIQ` normalization; Next.js 16 requires `src/proxy.ts` (`export function proxy`) | **Rejected** |
| Static-first Next.js `16.3.8` App Router (`17/17` static pages) + `src/proxy.ts` | `EPIC-01`–`EPIC-05` / `ADR-0001`, `ADR-0002` | Verified via `pnpm run build` (`17/17` prerendered routes), `pnpm run lint` (`0` errors, `0` warnings), and `pnpm test` (`15/15` passing zero-dependency `node:test` specs) | **Selected** |
| Nodemailer SMTP (`contactService.ts`) with fail-closed `503` + shared CevizIQ waitlist | `EPIC-03`, `US-205` / `ADR-0003` | Eliminated silent lead drops; reuses per-IP rate limiting (`5 / 10 min`), honeypot (`website`), `2000ms` timing challenge, HTML entity escaping, and CRLF header sanitization | **Selected** |
| Official Meta Graph API `v22.0` (`EAA...` System-User Bearer token) + 15-min cache + static fallback | `US-190` / `ADR-0003` | Verified in `src/lib/instagramService.ts` (`4` unit tests); handles `VIDEO` `thumbnail_url` mapping, 60s refresh cooldown, `*.cdninstagram.com` & `*.fbcdn.net` CSP/remotePatterns, and static fallback | **Selected** |
| Automated Vercel production `postbuild` IndexNow (`scripts/submit-indexnow.mjs`) + token-gated `/api/indexnow` | `EPIC-04` / `ADR-0003` | Removed public `/indexnow` web page (`404`); parses built `sitemap.xml` URLs, fails closed (`503`/`401`) on API writes, and warns without failing deploys on upstream timeout | **Selected** |

## 2. Operational Feasibility

- **User & Environment Constraints**:
  - 100% farmer-friendly Turkish copy across UI and AI discovery feeds (`0` banned developer jargon such as `IoT`, `SQLite`, `Tuya`, `YZ`, `AR`, `B2B`, `offline-first`, or English parenthetical translations).
  - Accessibility & mobile usability verified across all interactive surfaces (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `Escape` dismissal, keyboard `Enter`/`Space` card triggers, `sizes` on modal `<Image fill>`, mobile `FloatingCallBar`).
  - Pre-release expectation clarity enforced on `/CevizIQ` via `CevizIQWaitlistModal` ("Geliştirme Aşamasında • Çok Yakında") until official Google Play / App Store approval (`US-290`).
- **Support, Verification & Compliance**:
  - Single-maintainer CI/local quality gate requires zero external paid services: `pnpm run lint` (`0` errors), `pnpm test` (`15/15` `node:test` specs using Node 22 `--experimental-strip-types`), `pnpm run build` (`17/17` static pages), plus automated Vercel `postbuild` IndexNow pings.
  - Privacy-minimal zero-database design: contact and waitlist submissions route straight to Pınarlık's SMTP inbox without persisting visitor PII in a web database.
  - Handover runbooks complete (`docs/epic/README.md`, `docs/instagram_link_setup.md`, `docs/adrs/README.md`, `4` boundary `EGM.md` contracts, and Git-tracked `.env.example`).

## 3. Commercial & Economic Feasibility (Bootstrap-to-Scale Unit Economics)

| Infrastructure Tier | Workload Scope | Est. Monthly Cost (`USD`) | Marginal Cost / Active Unit |
| :--- | :--- | :--- | :--- |
| **Launch / Current Tier** *(Static + Lightweight Serverless)* | Vercel Hobby/Pro static hosting (`17` pages) + 3 serverless API routes (`/api/contact`, `/api/indexnow`, `/api/instagram`), existing domain SMTP mailbox, Meta Graph API free tier, IndexNow free protocol | `$0–$20 / mo` *(estimate)* | `~$0` per visitor *(static CDN cache + 15-min Instagram cache)* |
| **Scale-Out Tier** *(Next / Multi-Instance Guard)* | Vercel Pro + managed Redis / Upstash KV backing distributed rate-limiting (`src/lib/rateLimit.ts`) and shared Instagram token/feed cache (`src/lib/instagramService.ts`) if horizontal traffic spikes | `$20–$45 / mo` *(estimate)* | `< $0.001` per API request *(estimate)* |

- **Commercial Ceiling**: Phase 1 enforces `$0` recurring CMS/database/payment SaaS overhead; direct order conversion uses Pınarlık's existing telephone/WhatsApp line (`0532 373 96 05`).
- **ADR / Scope Guardrails**: `ADR-0002` and `ADR-0003` prohibit introducing database persistence, fixed online retail pricing, payment/PCI custody, or links to non-public portals without a new ADR and scope review.
