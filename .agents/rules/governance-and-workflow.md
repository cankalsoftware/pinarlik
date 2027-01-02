# Directory Ownership & Maintenance Rules (Zero-Overlap Architecture)

## 1. Directory Ownership Map
Keep every artifact in its single designated zone with zero duplication:

- **`src/` & `public/`**: Application source code and served public web assets (only these ship to `pinarlik.com`).
- **`EGM.md` (4 key boundaries only)**: As-built code contracts (`EGM.md`, `src/lib/EGM.md`, `src/app/api/EGM.md`, `src/components/EGM.md`) documenting shipped exports, invariants, and side effects.
- **`docs/adrs/`**: Permanent machine-readable Architecture Decision Records (`README.md`, `0000-template.md`, numbered `000N-*.md`) with `applies_to` frontmatter and `## Agent Guardrails (Non-Negotiable)` rules.
- **`docs/epic/`**: Authoritative product scope hub (`README.md`), EGM concepts brief (`concepts-brief.md`), numbered Epics (`EPIC-XX-*.md`), and Epic-prefixed user stories (`stories/US-XXX-*.md`) governing scope-creep prevention and developer handover.
- **`docs/personas/`**: Grounded audience, operator, ecosystem, and adversarial personas (`README.md`, `personas.md`, `P-01`–`P-08`) synthesized from `docs/epic/` and `docs/adrs/` for downstream architecture and UX traceability.
- **`docs/ux/`**: Stage 5 UX/UI blueprints (`README.md`, `web-ux-spec.md`, `web-tokens.css`, `user-journeys.md`, `ia-and-page-anatomy.md`, `persona-device-matrix.md`, and `wireframes/*.drawio.svg`) derived from shipped components, personas, and ADRs.
- **`docs/testing/`**: Stage 7 testing & quality documentation (`README.md`, `test-strategy-and-matrix.md`, `web-test-charter.md`, `iso-25010-audit.md`, `gate-05-quality-readiness-signoff.md`) grounded in `tests/*.test.ts`, `scripts/.dependency-cruiser.mjs`, and `docs/adrs/`.
- **`docs/deployment/`**: Stage 9 Tier 2 Lightweight deployment documentation (`README.md`, `stage-09-deploy.example.yml` reference example, `rollback-drill-log.md`, `release-summaries/web-release-summary.md`).
- **`docs/transition/`**: Stage 10 Transition, Organisational Adoption & Change documentation (`README.md`, `onboarding/`, `orr-checklist.md`, `cutover-plan.md`, `runbooks/`, `adoption-and-handoff.md`).
- **`docs/operations/`**: Stage 11 Tier 2 Lightweight live operations documentation (`README.md`, `web-observability-spec.md`, `slo-catalog.md`, `alert-routing.md`, `telemetry-schema.md`, `gate-09-live-operations-signoff.md`).
- **`docs/evolution/`**: Stage 12 Tier 2 Lightweight evolution, continuous improvement, FinOps/decommissioning & HITL Gate 5 suite (`web-evolution-and-sunset.md`, `gate-10-evolution-and-retirement-signoff.md`).
- **`docs/prompts/`**: Governed prompt assets (`*.prompt.md`) and sanitized PII-free fixtures (`fixtures/*.json`) audited by `scripts/audit-prompt-assets.mjs`.
- **`docs/context/`**: Always-loaded static context budget, `lessons-learned.md` pruning log, and one-page context map (`context-budget.md`, `web-context-map.md`).
- **`infra/reference-coolify/`**: Portable, non-production Docker Compose v2 / Coolify v4.7.x and Render reference blueprints (**no live VPS attached**).
- **`docs/project-log.md`**: **Single canonical history & decision log** (`## Key Ideas & Backlog`, `## Implemented Requests & Decisions`, `## References & Referrals`). Do **not** create separate narrative changelogs or one-off drift reports under `docs/`.
- **`docs/architecture/`**: `docs/architecture/diagrams/` (standalone Mermaid `.mmd` files + `README.md`) and `docs/architecture/contracts/` (OpenAPI 3.1.0 & ODCS v3.2.0 YAML contracts + `README.md`) traced to `docs/adrs/`, `docs/epic/`, and shipped `src/`.
- **`docs/`**: Human reference guides (e.g., `ai-customizations-guide.md`, `ai-tooling-setup.md`, `instagram_link_setup.md`, `mcp-guide.md`).
- **`AGENTS.md` & `.agents/`**: Always-on workspace rules (`.agents/rules/`, including technical pitfalls in `lessons-learned.md`) and repeatable domain workflows (`.agents/skills/`).

## 2. Maintenance Guardrails
- **Keep boundary `EGM.md` contracts in sync**: Whenever edits change exported symbols, API routes, invariants, or side effects across `src/lib/`, `src/app/api/`, or `src/components/`, update the matching boundary `EGM.md`.
- **Use `docs/project-log.md` as single history source**: Record major implemented decisions, parked ideas, and referrals strictly inside `docs/project-log.md`.
- **Respect & enforce `docs/epic/` boundaries**: Before adding a new feature or route, check `docs/epic/README.md` (`Out-of-Scope` lock & Shared Module Single-Owner Matrix) and update affected story status fields when shipped.
- **Respect & maintain `docs/adrs/`**: Before modifying code matched by an accepted ADR's `applies_to` paths, obey its `## Agent Guardrails (Non-Negotiable)` rules. Never rewrite accepted ADRs in place — create a new numbered ADR (`docs/adrs/000N-...md`) with `supersedes`.
