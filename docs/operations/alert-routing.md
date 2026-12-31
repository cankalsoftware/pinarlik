# Alert Routing & Governed AI Triage (`pinarlik.com`)

Honest routing matrix linking real `pinarlik.com` failure modes to human owners and existing runbooks under [docs/transition/runbooks/](../transition/runbooks/01-health-smoke-and-rollback.md). No fabricated enterprise paging tools are assumed.

---

## 1. Severity & Routing Matrix

| Severity | Trigger / Signal | Customer Impact | Primary Owner | Escalation / Response Target | Linked Runbook |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **SEV-1** | Storefront `/` or `/urunler` returns `5xx` / unreachable, TLS invalid, or security headers missing | Storefront unavailable or unsafe | **`P-06`** Maintainer | `15 min` notify **`P-05`** (`0532 373 96 05`) `[ESTIMATE / ASSUMPTION — NOT SIMULATED]` | [01-health-smoke-and-rollback.md](../transition/runbooks/01-health-smoke-and-rollback.md) |
| **SEV-2** | `[contact]` `503` unconfigured or repeated `500` SMTP TLS/auth failures; suspected secret leak | Web enquiries delayed (phone/WhatsApp still works) | **`P-06`** Maintainer | `30 min` mail-provider escalation `[ESTIMATE / ASSUMPTION — NOT SIMULATED]` | [02-contact-smtp-and-instagram-triage.md](../transition/runbooks/02-contact-smtp-and-instagram-triage.md) / [03-secret-rotation-and-indexnow.md](../transition/runbooks/03-secret-rotation-and-indexnow.md) |
| **SEV-3** | `[instagram]` persistent `"source": "fallback"`, repeated `429` burst alerts, or IndexNow `4xx`/`5xx` | Cosmetic staleness only (HTTP `200` curated photos served) | **`P-06`** Maintainer | Next working day `[ESTIMATE / ASSUMPTION — NOT SIMULATED]` | [02-contact-smtp-and-instagram-triage.md](../transition/runbooks/02-contact-smtp-and-instagram-triage.md) / [03-secret-rotation-and-indexnow.md](../transition/runbooks/03-secret-rotation-and-indexnow.md) |

### Alerting Infrastructure Status
- **Automated External Uptime Probe (`/` HTTP `200` + TLS expiry):** `Pending Pre-Commercial Setup` *(recommend configuring a simple free-tier HTTP monitor emailing `bilgi@pinarlik.com` when migrating off early dev/testing)*.
- **Email/Log Alerts on VPS:** `Pending VPS Migration` (paired with [vps-reverse-proxy-guide.md](../security/vps-reverse-proxy-guide.md)).

---

## 2. Governed AI-Assisted Triage Rules (Stage 11)

AI coding/operations assistants may accelerate incident diagnosis **strictly within read-only boundaries**:

| Allowed (Read-Only / Assisted) | Prohibited (Requires Human HITL Approval) |
| :--- | :--- |
| Running read-only `curl.exe` header/status probes | Mutating production environment variables or secrets |
| Inspecting redacted log prefixes (`[contact]`, `[instagram]`) | Promoting, rolling back, or deleting live deployments autonomously |
| Running `pnpm test`, `pnpm run arch:check`, `pnpm run lint` | Disabling `rejectUnauthorized: true`, CSP, rate limits, or auth gates |
| Drafting incident timelines, PR fixes, and KCS v6 runbook updates | Printing, pasting, or reading `.env*` secret values |

*(Full autonomous-operations boundaries, FinOps ceilings, and decommissioning governance belong to **HITL Gate 5** in Chapter 15.)*
