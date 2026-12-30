# Stage 10 Transition, Organisational Adoption & Change (`pinarlik.com`)

Grounded transition suite for **Pınarlık Doğal Gıda Ürünleri** (`pinarlik.com`, Next.js 16 App Router storefront including the `/CevizIQ` mobile showcase page). Derived strictly from verified repository state, [docs/personas/](../personas/README.md), [docs/adrs/](../adrs/README.md), [docs/security/](../security/threat-model.md), and [docs/deployment/](../deployment/README.md).

## Artefacts

| Artefact | Transition Pillar | Status |
| :--- | :--- | :---: |
| [onboarding/README.md](./onboarding/README.md) | **TNA**, **WCAG 2.2 AA** guidance, **Diátaxis** 4-quadrant map, **KCS v6** & **Docs-as-Code** | Complete |
| [orr-checklist.md](./orr-checklist.md) | **ORR / PRR** (Google SRE model) Go / No-Go readiness checklist | `Pending Human Sign-Off` |
| [cutover-plan.md](./cutover-plan.md) | **Cutover Planning** (strategy, freeze, back-out triggers, legacy retirement, **ELS / Hypercare**) | Ready for Next Cutover |
| [runbooks/01-health-smoke-and-rollback.md](./runbooks/01-health-smoke-and-rollback.md) | Read-only smoke checks & atomic Vercel / Git rollback | Ready (`Pending Live Staging Execution`) |
| [runbooks/02-contact-smtp-and-instagram-triage.md](./runbooks/02-contact-smtp-and-instagram-triage.md) | `POST /api/contact` SMTP triage & `GET /api/instagram` fallback recovery | Ready |
| [runbooks/03-secret-rotation-and-indexnow.md](./runbooks/03-secret-rotation-and-indexnow.md) | Secret/token rotation (names only) & IndexNow submission verification | Ready |
| [adoption-and-handoff.md](./adoption-and-handoff.md) | Read-only **Dead-Infra Check**, **RACI** handoff, complaints intake, **ADKAR / Kotter / Bridges** | Complete |

## Explicitly `N/A` Scope
- **Database Backup / Restore / Expand-and-Contract Migrations**: `N/A` — stateless storefront with zero website database (delivered inquiries persist only inside the recipient mailbox `bilgi@pinarlik.com`).
- **Mobile App Store / Play Console Cutover**: `N/A` — web-only repository (`/CevizIQ` is a showcase page only; app launch tracked separately in [US-290](../epic/stories/US-290-ceviziq-store-launch-readiness.md)).
- **ML Model Export / Checksums**: `N/A` — zero ML models or inference runtimes ship in `pinarlik.com`.
- **Cloudflare Proxy**: `N/A` — zero Cloudflare dependency in the current baseline.
