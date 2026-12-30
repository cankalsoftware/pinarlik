# Operational Readiness Review (ORR / PRR) — `pinarlik.com`

*Modelled on Google SRE's Production Readiness Review (PRR), right-sized for a stateless Next.js 16 storefront.*

**Milestone:** Stage 10 Transition Baseline | **Current Environment:** Vercel (dev/testing tier; commercial VPS migration planned) | **Review Date:** `2026-12-30`

| Domain | Check Item | Evidence / Reference | Status | Owner |
| :--- | :--- | :--- | :---: | :--- |
| **Backup & Restore** | Database backup and restore drill | Stateless storefront — zero website database (emails persist in external `bilgi@pinarlik.com` mailbox) | `N/A — stateless` | `P-05` / `P-06` |
| **Reliability & Smoke** | Read-only preview smoke checks verified against live preview URL | [rollback-drill-log.md](../deployment/rollback-drill-log.md), [01-health-smoke-and-rollback.md](./runbooks/01-health-smoke-and-rollback.md) | `Pending Live Staging Execution` | `P-06` |
| **Rollback** | Atomic Vercel rollback (`vercel promote`) rehearsed against prior deployment ID | [rollback-drill-log.md](../deployment/rollback-drill-log.md) | `Pending Live Staging Execution` | `P-06` |
| **Observability** | Structured non-PII `console.error` tags (`[contact]`, `[instagram]`, `IndexNow submission error:`) with redacted SMTP errors | `src/lib/contactService.ts`, `src/lib/instagramService.ts`; automated uptime/alert routing for VPS migration not yet wired | `Partial (Alerts Pending VPS)` | `P-06` |
| **Runbook Freshness** | Operational runbooks match real scripts, routes, and env var names | [runbooks/](./runbooks/01-health-smoke-and-rollback.md) (verified `2026-12-30`) | `Complete` | `P-06` |
| **Security & Privacy** | `CSP`, `HSTS`, `poweredByHeader: false`, `dangerouslyAllowSVG: false`, locked SMTP TLS (`rejectUnauthorized: true`), Consent Mode v2 default-`denied`, TR (`KVKK`) / UK (`UK GDPR & PECR`) pages | [threat-model.md](../security/threat-model.md), [stage-09-deploy.example.yml](../deployment/stage-09-deploy.example.yml) (`7/7` continuity check passed); local ZAP re-run pending | `Partial (ZAP Re-Verify Pending)` | `P-06` |
| **Complaints Intake** | Accessible email/legal route for data-protection requests & complaints (`/gizlilik-politikasi`, `/privacy-policy`, `bilgi@pinarlik.com`, ICO link on UK page) | `src/app/gizlilik-politikasi/page.tsx`, `src/app/privacy-policy/page.tsx` *(flag statutory acknowledgement & response deadlines — e.g., UK DUAA / ICO / KVKK — for human legal verification)* | `Present (Legal Review Pending)` | `P-05` / Legal |
| **Config & Secrets** | All `14` `.env.example` keys documented (**names only** — zero secrets committed) | `.env.example`, [03-secret-rotation-and-indexnow.md](./runbooks/03-secret-rotation-and-indexnow.md) | `Complete` | `P-06` |
| **Licensing & ToS** | `0` restricted runtime licences (`AGPL-3.0`/`GPL-*`/`SSPL`/`BSL`); hosting tier ToS documented | [licence-ip-register.md](../security/licence-ip-register.md); Vercel Hobby is dev/testing only — commercial GA requires Vercel Pro, Render Web Service, or commercial VPS | `Open (Commercial Hosting Gate)` | `P-05` / `P-06` |
| **Support & Escalation** | RACI matrix, escalation roster, triage macros, and ELS window published | [adoption-and-handoff.md](./adoption-and-handoff.md) | `Complete` | `P-05` / `P-06` |

## Go / No-Go Decision
- **Decision:** `Pending Human Sign-Off` *(Go | Conditional Go | No-Go)*
- **Approver:** Farm Owner (`P-05`) & Engineering Maintainer (`P-06`)
- **Open Pre-Commercial Conditions:**
  1. Complete live preview smoke check & `vercel promote` rollback rehearsal ([rollback-drill-log.md](../deployment/rollback-drill-log.md)).
  2. Complete Vercel Hobby → commercial VPS / Vercel Pro migration ahead of full commercial rollout ([project-log.md](../project-log.md), [vps-reverse-proxy-guide.md](../security/vps-reverse-proxy-guide.md)).
  3. Complete human legal review of Turkish `KVKK` and English `UK GDPR / PECR` complaint-handling timelines and final `docs/security/` notes.
  4. Re-run local OWASP ZAP baseline scan against restarted production server (`docs/OWASP-ZAP_Install-run.md`).
