# Directory Ownership & Maintenance Rules

## 1. Directory Ownership Map
Keep every artifact in its designated zone:

- **`src/` & `public/`**: Application source code and served public web assets (only these ship to `pinarlik.com`).
- **`EGM.md` (root & co-located inside `src/*`)**: Architectural package contracts (`Interface`, `Invariants`, `Side Effects`) documenting current code behavior. Keep root `README.md` separate for human overview.
- **`openspec/`**: Canonical living specifications (`openspec/specs/`) and active delta change proposals + date-stamped archives (`openspec/changes/`).
- **`.specify/`**: GitHub Spec Kit constitution, templates, and greenfield specifications, plans, and tasks.
- **`docs/`**: Human reference guides (`ai-customizations-guide.md`, `ai-tooling-setup.md`), EGM drift reports (`YYYY-MM-DD_DRIFT_REPORT.md`), and `docs/project-log.md`.
- **`AGENTS.md` & `.agents/`**: Always-on agent rules (`.agents/rules/`) and on-demand workflow skills (`.agents/skills/`).

### Boundary Guardrails
- Never place specifications inside `docs/` or human setup guides inside `openspec/specs/`.
- Never treat draft plans or proposals in `.specify/` or `openspec/changes/` as shipped behavior until verified in `src/`.

## 2. EGM Contract & Project Log Maintenance
- **Keep `EGM.md` in sync**: Whenever code edits add, remove, or change exported symbols, routes, props, invariants, or side effects in a `src/` directory, update that directory's `EGM.md` (and parent blueprints if directory boundaries changed) in the same task.
- **Keep `docs/project-log.md` in sync**: Whenever a major product idea, feature request, architectural decision, or referral is agreed on, record a concise entry in `docs/project-log.md` following the `project-decision-log` template.
