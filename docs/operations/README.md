# Stage 11 Live Operations & Observability (`pinarlik.com` — Tier 2 Lightweight)

Right-sized Stage 11 operations suite for **Pınarlık Doğal Gıda Ürünleri** (`pinarlik.com`, Next.js 16 App Router storefront including `/CevizIQ`). Pairs classical operational engineering with tightly governed, read-only AI-assisted triage — without premature enterprise infrastructure. **HITL Gate 5 (Autonomy, Cost & Decommissioning)** remains reserved for Chapter 15.

## 1. Stage 11 Files (`docs/operations/`)

| File | Purpose | Status |
| :--- | :--- | :---: |
| [web-observability-spec.md](./web-observability-spec.md) | CWV baselines, structured non-PII server logs, synthetic probes, future VPS masked logs, and minimal conversion KPIs | Complete |
| [slo-catalog.md](./slo-catalog.md) | 4 right-sized SLIs/SLOs and error-budget freeze rules | Baseline Defined |
| [alert-routing.md](./alert-routing.md) | `SEV-1`–`SEV-3` routing matrix (`P-05`/`P-06`) & governed read-only AI triage rules | Complete *(external monitor pending)* |
| [telemetry-schema.md](./telemetry-schema.md) | Zero-PII server log tags and dual-mode public telemetry event contract | Complete |
| [gate-09-live-operations-signoff.md](./gate-09-live-operations-signoff.md) | Stage 11 closing sign-off gate rolling up Stages 7–11 | `Pending Human Sign-Off` |

## 2. Cross-Linked Stage 10 Files (Zero Duplication)
- **Cutover & ELS/Hypercare Plan:** [docs/transition/cutover-plan.md](../transition/cutover-plan.md)
- **ORR / PRR Checklist:** [docs/transition/orr-checklist.md](../transition/orr-checklist.md)
- **Hypercare RACI & Escalation Roster:** [docs/transition/adoption-and-handoff.md](../transition/adoption-and-handoff.md)
- **Executable Web Runbooks (`runbooks/`):**
  - [01-health-smoke-and-rollback.md](../transition/runbooks/01-health-smoke-and-rollback.md)
  - [02-contact-smtp-and-instagram-triage.md](../transition/runbooks/02-contact-smtp-and-instagram-triage.md)
  - [03-secret-rotation-and-indexnow.md](../transition/runbooks/03-secret-rotation-and-indexnow.md)

## 3. Explicitly `N/A` Scope (WalnutIQ-Only — Omitted Intentionally)
- `product-bi-spec.md` (dedicated BI warehouse): `N/A` — zero checkout, revenue DB, or warehouse; minimal conversion KPIs live inside [web-observability-spec.md](./web-observability-spec.md).
- `play-console-halt-rollback.md`: `N/A` — web-only repo (`/CevizIQ` is a showcase page; `CLOSED_TESTING_ONLY` applies solely to the mobile app workspace).
- `offline-sync-backlog-check.md`: `N/A` — zero offline SQLite sync engine or cloud outbox.
- `stripe-webhook-mismatch.md`: `N/A` — zero online checkout, billing, or payment webhooks.
- `clerk-auth-outage.md`: `N/A` — zero end-user accounts or Clerk login.
- `yolo11n-export-fallback.md`: `N/A` — zero ML models or inference runtimes ship in `pinarlik.com`.
