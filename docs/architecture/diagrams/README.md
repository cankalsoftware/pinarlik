# Architecture & Design Diagrams (`pinarlik.com`)

> **Last Verified**: 2026-12-17  
> **Source of Truth**: Derived from [docs/adrs/](../../adrs/README.md), [docs/epic/](../../epic/README.md), the 4 boundary `EGM.md` contracts, and shipped modules under `src/` and `scripts/` (paired with machine-enforceable YAML contracts in [docs/architecture/contracts/](../contracts/README.md)).

## 1. Diagram Index & Traceability

| File | Mermaid Type | Architectural View | Traced ADRs, Epics & Code |
| :--- | :--- | :--- | :--- |
| [01-system-context.mmd](./01-system-context.mmd) | `flowchart LR` | Personas, System Boundary, External Integrations & Negative Scope Fence | `EPIC-01`–`EPIC-05`, `ADR-0002`, `ADR-0003` |
| [02-container-architecture.mmd](./02-container-architecture.mmd) | `flowchart TD` | Layers (`next.config.ts`, `src/proxy.ts`, Pages, APIs, Services, `node:test`) | `ADR-0001`, `ADR-0002`, `ADR-0003`, `EGM.md` |
| [03-core-user-flows.mmd](./03-core-user-flows.mmd) | `sequenceDiagram` | `/api/contact` Inquiry & Waitlist + `/api/instagram` Graph API Sync & Fallbacks | `US-190`, `US-205`, `US-302`, `ADR-0003` |
| [04-domain-data-model.mmd](./04-domain-data-model.mmd) | `classDiagram` | Typed Zero-DB Domain & Response Models (`src/types/`, `src/data/`, `src/lib/`) | `src/types/index.ts`, `src/lib/*Service.ts`, `src/lib/seo.ts` |
| [05-epic-dependency-roadmap.mmd](./05-epic-dependency-roadmap.mmd) | `flowchart LR` | `Now` (Shipped) vs. `Next` (`SL-01`–`SL-05`) vs. `Won't Have` & ADR Enforcement | `docs/epic/README.md`, `delivery-plan.md`, `ADR-0001`–`0003` |

## 2. How to View & Export
- **In IDE (VS Code / Antigravity)**: Install a Mermaid preview extension (such as *Markdown Preview Mermaid Support* or *Mermaid Editor*) and open any `.mmd` file directly.
- **GitHub / Browser Quick Render**: GitHub renders `.mmd` files natively in the browser, or paste any file directly into `https://mermaid.live`.
- **Export SVG / PNG (Optional CLI)**:
  ```powershell
  npx -y @mermaid-js/mermaid-cli -i docs/architecture/diagrams/02-container-architecture.mmd -o docs/architecture/diagrams/02-container-architecture.svg
  ```

## 3. Maintenance Rule
- Whenever an accepted ADR (`docs/adrs/`), route/proxy rule (`src/proxy.ts`), API/service contract (`src/app/api/`, `src/lib/`, `../contracts/`), or Epic milestone (`docs/epic/`) changes, update the affected `.mmd` file(s), sibling YAML contracts, and this index table in the same task.
