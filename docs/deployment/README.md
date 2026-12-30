# Stage 9 Deployment Documentation (`pinarlik.com` — Tier 2 Lightweight)

Right-sized Stage 9 deployment suite for the stateless Next.js 16 storefront (`pinarlik.com`), aligned with `ADR-0001` through `ADR-0003` and free of enterprise/ML ceremony that does not apply to this repository.

## Artefacts

| Artefact | Purpose |
| :--- | :--- |
| [stage-09-deploy.example.yml](./stage-09-deploy.example.yml) | **Reference Example Only (inactive)** — SHA-pinned workflow template stored outside `.github/workflows/` so it does not clash with Vercel's native Git push auto-deploy. Active CI continues via [code-health.yml](../../.github/workflows/code-health.yml) and [security.yml](../../.github/workflows/security.yml). |
| [infra/reference-coolify/](../../infra/reference-coolify/README.md) | Portable non-production Docker Compose / Coolify v4.7.x and Render reference blueprints (**no live VPS attached**). |
| [vps-reverse-proxy-guide.md](../security/vps-reverse-proxy-guide.md) | Nginx & Caddy header-stripping and IP-masked 7-day access-log configs for the planned Vercel → VPS migration. |
| [rollback-drill-log.md](./rollback-drill-log.md) | Read-only preview smoke-check checklist, single-step rollback procedures, and live drill log. |
| [web-release-summary.md](./release-summaries/web-release-summary.md) | Five-pillar deployment summary (`github-deploy-summary` format). |

## Explicitly `N/A` Scope (Tier 2 Lightweight)
- **ML Export Manifest (`infra/ml-export/`) / Model Checksums**: `N/A` — `pinarlik.com` ships zero ML models or weights.
- **Database Expand-and-Contract Migrations**: `N/A` — stateless storefront with zero website database.
- **Auth / Billing / Cloud-Sync Feature Flags**: `N/A` — no user accounts, checkout, or cloud sync engine.
- **Mobile App Store / Play Console Track**: `N/A` — web-only repository (`/CevizIQ` is a showcase page only).
- **Cloudflare Proxy**: `N/A` — zero Cloudflare dependency in the current baseline.
