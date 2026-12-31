# Gate 09 — Live Operations Sign-Off (`pinarlik.com`, Stage 11)

Closing Stage 11 operational readiness record aggregating evidence from Stages 7–11. **HITL Gate 5 (Autonomy, Cost & Decommissioning)** remains reserved for Chapter 15.

**Project:** `pinarlik.com` (Tier 2 Lightweight) | **Date:** `2026-12-31` | **Decision:** **`Pending Human Sign-Off`**

---

## 1. Gate Roll-Up Checklist

| Stage / Gate | Artefact / Evidence | Observed Status |
| :--- | :--- | :---: |
| **Stage 7 — Testing & Quality (Gate 05)** | [gate-05-quality-readiness-signoff.md](../testing/gate-05-quality-readiness-signoff.md), `pnpm test` (`36/36`), `pnpm run arch:check` (`91` modules, `283` deps, `0` violations), Lighthouse `/` LCP `928 ms` / CLS `0` / `0` serious axe | `Conditional Pass` *(live SMTP & post-deploy GSC checks tracked)* |
| **Stage 8 — Security, Threat Model & Licences** | [threat-model.md](../security/threat-model.md), [licence-ip-register.md](../security/licence-ip-register.md) (`0` restricted deps; `@supabase/*` `MIT`), SHA-pinned CI workflows (`code-health.yml`, `security.yml`, `pr-review.yml`) | `Pass (ZAP Re-Verify Pending)` |
| **Stage 9 — Deployment & Reference Blueprints** | [docs/deployment/README.md](../deployment/README.md), inactive [stage-09-deploy.example.yml](../deployment/stage-09-deploy.example.yml), `infra/reference-coolify/` (`docker compose config --quiet` exit `0`) | `Complete (Drill Pending Live Preview)` |
| **Stage 10 — Transition, ORR & Runbooks** | [docs/transition/README.md](../transition/README.md), [orr-checklist.md](../transition/orr-checklist.md), [cutover-plan.md](../transition/cutover-plan.md), [runbooks/01–03](../transition/runbooks/01-health-smoke-and-rollback.md), dead-infra audit (`0` orphans) | `Pending Human Sign-Off` |
| **Stage 11 — Observability, SLOs, Alerts & Telemetry** | [web-observability-spec.md](./web-observability-spec.md), [slo-catalog.md](./slo-catalog.md), [alert-routing.md](./alert-routing.md), [telemetry-schema.md](./telemetry-schema.md) | `Specs Complete (External Monitor Pending)` |

---

## 2. Open Conditions Before Full Commercial GA
1. **Commercial Hosting Tier:** Migrate off Vercel Hobby (dev/testing only) to Vercel Pro, Render Web Service, or a self-managed commercial VPS using [vps-reverse-proxy-guide.md](../security/vps-reverse-proxy-guide.md).
2. **External Uptime Monitor:** Configure a lightweight HTTP `200` + TLS-expiry monitor alerting `bilgi@pinarlik.com`.
3. **Live Staging Smoke & Rollback Drill:** Record one real preview check + `vercel promote` rehearsal inside [rollback-drill-log.md](../deployment/rollback-drill-log.md).
4. **Local ZAP Re-Verification:** Re-run local OWASP ZAP baseline scan against restarted server ([OWASP-ZAP_Install-run.md](../OWASP-ZAP_Install-run.md)).
5. **Legal Review:** Human legal review of TR `KVKK` (`/gizlilik-politikasi`) and UK `UK GDPR / PECR` (`/privacy-policy`) disclosures and complaints-handling timelines.

---

## 3. Sign-Off Slots
- **Business / Farm Owner (`P-05`):** `Pending Human Sign-Off`
- **Engineering Maintainer (`P-06`):** `Pending Human Sign-Off`
- **Next Gate:** Chapter 15 — **HITL Gate 5 (Autonomy, Cost & Decommissioning)**
