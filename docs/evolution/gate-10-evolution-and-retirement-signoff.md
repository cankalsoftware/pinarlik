# Gate 10 — Evolution, Retirement & HITL Gate 5 Sign-Off (`pinarlik.com`, Stage 12)

Final SDLC closing gate for **Pınarlık Doğal Gıda Ürünleri** (`pinarlik.com`, Tier 2 Lightweight), rolling up evidence across Stages 7–12 and governing **HITL Gate 5 (Autonomy, Cost & Decommissioning)**.

**Project:** `pinarlik.com` (Tier 2 Lightweight) | **Date:** `2027-01-01` | **Decision:** **`Pending Human Sign-Off`** | **HITL Gate:** **HITL Gate 5 (Autonomy, Cost & Decommissioning)**

---

## 1. End-to-End Lifecycle Roll-Up (Stages 7–12)

| Stage / Gate | Artefact / Evidence | Observed Status |
| :--- | :--- | :---: |
| **Stage 7 — Testing & Quality (Gate 05)** | [gate-05-quality-readiness-signoff.md](../testing/gate-05-quality-readiness-signoff.md), `pnpm test` (`36/36`), `pnpm run arch:check` (`91` modules, `283` deps, `0` violations), Playwright (`12/12`, `0` critical/serious axe), Lighthouse `/` LCP `928 ms` / CLS `0` | `Conditional Pass` *(live SMTP & post-deploy GSC checks tracked)* |
| **Stage 8 — Security, Threat Model & Licences** | [threat-model.md](../security/threat-model.md), [licence-ip-register.md](../security/licence-ip-register.md) (`0` restricted `AGPL-3.0`/`GPL-*`/`SSPL`/`BSL` deps; `@supabase/*` `MIT`), SHA-pinned CI workflows (`code-health.yml`, `security.yml`, `pr-review.yml`) | `Pass (ZAP Re-Verify Pending)` |
| **Stage 9 — Deployment & Reference Blueprints** | [docs/deployment/README.md](../deployment/README.md), [rollback-drill-log.md](../deployment/rollback-drill-log.md), `infra/reference-coolify/` (`docker compose config --quiet` exit `0`) | `Complete (Drill Pending Live Preview)` |
| **Stage 10 — Transition, ORR & Runbooks** | [orr-checklist.md](../transition/orr-checklist.md), [adoption-and-handoff.md](../transition/adoption-and-handoff.md), [cutover-plan.md](../transition/cutover-plan.md), dead-infra ledger (`14/14` `.env.example` keys active, `0` orphans) | `Pending Human Sign-Off` |
| **Stage 11 — Live Operations (Gate 09)** | [gate-09-live-operations-signoff.md](../operations/gate-09-live-operations-signoff.md), [docs/operations/README.md](../operations/README.md) | `Pending Human Sign-Off` |
| **Stage 12 — Evolution, FinOps & Sunset (Gate 10)** | [web-evolution-and-sunset.md](./web-evolution-and-sunset.md) (retrospective, Cycle-02 loop, FinOps sweep, decommissioning & retention summary, HITL Gate 5 autonomy ceilings) | `Docs Complete (Pending Human Sign-Off)` |

---

## 2. HITL Gate 5 Verification Checklist

| Control Area | Verification Requirement | Status |
| :--- | :--- | :---: |
| **Autonomy Ceilings** | Read-only / assisted AI boundaries documented; billing, DNS, deletion, secrets, and legal edits strictly human-only ([web-evolution-and-sunset.md](./web-evolution-and-sunset.md)) | `Documented` |
| **Cost & FinOps Guardrail** | Monthly hosting budget ceiling `<= £15/month` `[ESTIMATE / ASSUMPTION — NOT SIMULATED]`; idle-resource sweep schedule defined (`idle storage` = `N/A`) | `Pending Commercial Tier` |
| **Decommissioning Readiness** | Vercel Hobby post-cutover retirement rule, permanent `308` redirects (`/ceviziq`, `/walnutiq`), and full-site sunset/secret-revocation steps recorded | `Documented` |
| **Retention & Erasure** | Zero-DB SMTP mailbox, dual-mode zero-PII click telemetry (`ANALYTICS_ENABLED=false` kill switch), redacted error logs, and VPS masked-log guide mapped | `Pending Human Legal Review` |
| **Hygiene & Licence Cadence** | `0` restricted dependencies recorded in [licence-ip-register.md](../security/licence-ip-register.md); periodic `Knip` + `pnpm licenses list` cadence assigned | `Active` |
| **Evolution Feedback Loop** | Cycle-02 items linked back to Stage 1 ([docs/epic/README.md](../epic/README.md), [docs/project-log.md](../project-log.md)); Negative Scope Fence preserved | `Documented` |

---

## 3. Open Conditions Before Sealing Gate 10 / HITL Gate 5

1. **Commercial Hosting Migration & Hobby Retirement:** Move off Vercel Hobby (dev/testing only) to Vercel Pro, Render Web Service, or a commercial VPS ([vps-reverse-proxy-guide.md](../security/vps-reverse-proxy-guide.md)), then execute Hobby tier retirement post-ELS.
2. **External Uptime Monitor:** Configure a lightweight HTTP `200` + TLS-expiry monitor alerting `bilgi@pinarlik.com`.
3. **Live Preview Smoke & Rollback Drill:** Record one real preview smoke check and `vercel promote` rollback rehearsal in [rollback-drill-log.md](../deployment/rollback-drill-log.md).
4. **Local OWASP ZAP Re-Verification:** Re-run local ZAP baseline scan against a restarted server following `poweredByHeader: false` and form `method="post"` fixes.
5. **Qualified Human Legal Review:** Verify TR `KVKK` (`/gizlilik-politikasi`), UK `UK GDPR / PECR` (`/privacy-policy`), retention windows, and complaints-handling obligations with qualified legal counsel.

---

## 4. Sign-Off Slots & Continuous Lifecycle Loop

- **Business / Farm Owner (`P-05`):** `Pending Human Sign-Off`
- **Engineering Maintainer (`P-06`):** `Pending Human Sign-Off`
- **Legal / Privacy Reviewer:** `Pending Human Review`

> **Closed-Loop Next Step:** Once Cycle-02 backlog items are approved by `P-05`, update the corresponding Epic/Story inside [docs/epic/README.md](../epic/README.md) (or log parked ideas in [docs/project-log.md](../project-log.md)) to start the next governed SDLC cycle.
