# Architecture Decision Records (ADRs)

Machine-readable Architecture Decision Records for **Pınarlık Doğal Gıda Ürünleri** (`pinarlik.com`). Every `Accepted` ADR contains YAML frontmatter (`applies_to`, `status`, `supersedes`) and a mandatory **`## Agent Guardrails (Non-Negotiable)`** section specifying hard `MUST` / `MUST NOT` invariants that AI coding agents and maintainers must respect.

## Index

| ID | Title | Status | Applies To | Primary Agent Guardrail |
| :--- | :--- | :--- | :--- | :--- |
| [ADR-0001](./0001-proxy-redirects-and-api-rate-limiting.md) | Next.js 16 Proxy Redirects, Security Headers & API Rate Limiting | Accepted | `src/proxy.ts`, `next.config.ts`, `src/lib/rateLimit.ts` | `MUST NOT` add `redirects()` in `next.config.ts`; keep canonical redirects and bounded per-IP rate limiting in `src/proxy.ts`. |
| [ADR-0002](./0002-layered-mvc-services-and-single-source-constants.md) | Layered MVC Services, Custom Hooks & Single-Source Constants | Accepted | `src/data/`, `src/lib/`, `src/hooks/`, `src/app/api/`, `src/components/` | `MUST NOT` hardcode contact strings outside `src/data/site.ts` or import UI/React into `src/data/*`; keep API routes thin. |
| [ADR-0003](./0003-public-api-security-and-public-repo-safety.md) | Public API Fail-Closed Security & Public-Repository Safety | Accepted | `src/app/api/`, `src/lib/*Service.ts`, `public/`, `docs/` | `MUST` fail closed on `INDEXNOW_ADMIN_TOKEN`; `MUST NOT` log PII/secrets or commit private portal URLs/local paths. |

## Lifecycle Rules
- **Statuses**: `Proposed` | `Accepted` | `Superseded` | `Deprecated`.
- **Immutability**: Never delete or silently rewrite an `Accepted` ADR. When architecture evolves, create a new ADR (`000N-...md`) setting `supersedes: ADR-XXXX` and update the replaced ADR's `status` to `Superseded`.
- **Agent Protocol**: Before editing files matched by an ADR's `applies_to` list, verify all rules under `## Agent Guardrails (Non-Negotiable)` and [0000-template.md](./0000-template.md) for any new decision.
