# Service-Level Objectives (SLO) Catalog (`pinarlik.com`)

Lean set of 4 measurable SLIs/SLOs matching the actual stateless Next.js 16 storefront. Unmeasured live production targets are explicitly marked `[ESTIMATE / ASSUMPTION — NOT SIMULATED]`.

| ID | Service / Boundary | SLI (What Is Measured) | SLO Target | Window | Current Evidence |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **SLO-01** | **Storefront Availability** | % of synthetic `GET` checks across canonical routes returning HTTP `200` | `>= 99.5%` `[ESTIMATE / ASSUMPTION — NOT SIMULATED]` | `30d` rolling | External uptime probe `Pending` |
| **SLO-02** | **Core Web Vitals Budget** | Lab Lighthouse CI score on `/`, `/urunler`, `/iletisim` | `LCP <= 2.5 s`, `CLS <= 0.1`, `0` critical/serious axe | Every release | **PASS locally:** `/` LCP `928 ms`, CLS `0` (`docs/testing/`) |
| **SLO-03** | **Inquiry Delivery (`POST /api/contact`)** | % of valid non-bot submissions accepted by SMTP relay (port `465` SSL / `587` STARTTLS, `rejectUnauthorized: true`) | `>= 99.0%` `[ESTIMATE / ASSUMPTION — NOT SIMULATED]` | `30d` rolling | Verified via unit suite (`36/36`) + live SMTP check pending per deploy |
| **SLO-04** | **Instagram Feed Resilience (`GET /api/instagram`)** | % of `GET /api/instagram` responses returning HTTP `200` (live Meta API or curated `INSTAGRAM_POSTS` fallback, `15m` cache + `60s` backoff) | `100%` HTTP `200` | `30d` rolling | Verified via `tests/instagramService.test.ts` |

## Error Budget & Release Freeze Policy
- **Normal operations (SLO met):** Standard PRs and content updates deploy normally after `pnpm run arch:check`, `pnpm run lint`, `pnpm test`, and `pnpm run build`.
- **Budget breached (`SLO-01` or `SLO-03` failing):** Pause non-urgent visual/content releases immediately and follow [01-health-smoke-and-rollback.md](../transition/runbooks/01-health-smoke-and-rollback.md) or [02-contact-smtp-and-instagram-triage.md](../transition/runbooks/02-contact-smtp-and-instagram-triage.md).
- **Direct sales continuity:** Even during an SMTP outage, direct phone & WhatsApp ordering (`0532 373 96 05`) stays visible across the header, footer, FAQ, and mobile `FloatingCallBar`.
