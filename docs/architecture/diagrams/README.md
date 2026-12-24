# Architecture & Design Diagrams (`pinarlik.com`)

> **Last Verified**: 2026-12-18  
> **Source of Truth**: Derived from [docs/adrs/](../../adrs/README.md), [docs/epic/](../../epic/README.md), the 4 boundary `EGM.md` contracts, and shipped modules under `src/` and `scripts/` (paired with machine-enforceable YAML contracts in [docs/architecture/contracts/](../contracts/README.md)).

## 1. Diagram Index & Traceability

| # | File | Standard & View | Mermaid Type | Traced ADRs, Epics, Code & Contracts |
| :-: | :--- | :--- | :--- | :--- |
| 01 | [01-c4-system-context.mmd](./01-c4-system-context.mmd) | **C4 Level 1** — System Context | `flowchart LR` | `EPIC-01`–`EPIC-05`, `ADR-0002`, `ADR-0003` |
| 02 | [02-c4-container.mmd](./02-c4-container.mmd) | **C4 Level 2** — Container View | `flowchart TD` | `ADR-0001`–`0003`, `EGM.md`, `pnpm test` |
| 03 | [03-c4-component.mmd](./03-c4-component.mmd) | **C4 Level 3** — Component View | `flowchart TD` | `src/proxy.ts`, `src/app/api/EGM.md`, `src/lib/EGM.md`, `src/components/EGM.md` |
| 04 | [04-uml-use-case.mmd](./04-uml-use-case.mmd) | **UML Core 1/6** — Use Case Diagram | `flowchart LR` | `EPIC-01`–`05`, `US-101`, `US-190`, `US-205`, `US-301`, `US-302`, `US-401`, `US-403`, `US-501` |
| 05 | [05-uml-activity.mmd](./05-uml-activity.mmd) | **UML Core 2/6** — Activity Diagram | `flowchart TD` | `/api/contact` Inquiry & CevizIQ Waitlist Control Flow (`US-302`, `US-205`, `ADR-0003`) |
| 06 | [06-uml-sequence.mmd](./06-uml-sequence.mmd) | **UML Core 3/6** — Sequence Diagram | `sequenceDiagram` | `/api/contact` + `/api/instagram` Runtime Flows (`../contracts/openapi.yaml`) |
| 07 | [07-uml-class.mmd](./07-uml-class.mmd) | **UML Core 4/6** — Class Diagram | `classDiagram` | `src/types/index.ts`, `src/lib/*`, `../contracts/catalog-ai-feed.odcs.yaml`, `openapi.yaml` |
| 08 | [08-uml-component.mmd](./08-uml-component.mmd) | **UML Core 5/6** — Component Diagram | `flowchart LR` | `ADR-0002` Layered Dependencies, `openapi.yaml`, `catalog-ai-feed.odcs.yaml` |
| 09 | [09-uml-deployment.mmd](./09-uml-deployment.mmd) | **UML Core 6/6** — Deployment Diagram | `flowchart TD` | Vercel Edge CDN, Serverless Compute, `postbuild` Hook, External Providers |
| 10 | *(Intentionally omitted)* | **ERD** — Entity-Relationship Diagram | `erDiagram` | N/A — Zero-DB Static Storefront (`ADR-0002`, Phase 1 Negative Scope Fence) |
| 11 | [11-bpmn-swimlane.mmd](./11-bpmn-swimlane.mmd) | **BPMN 2.0** — Cross-Actor Swimlane | `flowchart LR` | Buyer/Prospective User ↔ Edge/API ↔ Pınarlık Sales (`0532 373 96 05`) |
| 12 | [12-dfd-level-0-and-1.mmd](./12-dfd-level-0-and-1.mmd) | **DFD Levels 0 & 1** — Trust Boundaries | `flowchart TD` | `ADR-0001`–`0003`, PII Isolation, Secret Boundary, Zero-PII GEO Gate |
| 13 | [13-epic-dependency-roadmap.mmd](./13-epic-dependency-roadmap.mmd) | **Roadmap** *(Optional)* — Epic Horizons | `flowchart LR` | `docs/epic/README.md`, `delivery-plan.md`, `ADR-0001`–`0003` |

## 2. Intentional Omissions & Cross-Check Parity Matrix
- **Why `10-erd.mmd` Is Intentionally Omitted**: `pinarlik.com` has **no database, ORM, or SQLite storage** under `ADR-0002` and the Phase 1 Negative Scope Fence (just as `asyncapi.yaml` is omitted under `../contracts/`). Creating synthetic database tables would violate repository truth; if persistent storage is ever introduced in a future phase, `10-erd.mmd` MUST be added and verified field-for-field against `07-uml-class.mmd`.
- **Data Model Parity (`07-uml-class.mmd` <-> `../contracts/`)**: All 15 `Product` attributes (`id`, `slug`, `name`, `category`, `categoryLabel`, `badge`, `shortDescription`, `fullDescription`, `features`, `harvestTime`, `packagingTypes`, `storageTips`, `images`, `isFeatured`, `orderNotes`) match `src/types/index.ts` and `../contracts/catalog-ai-feed.odcs.yaml` verbatim; response/form classes match `src/lib/*Service.ts` and `../contracts/openapi.yaml`.
- **Security & Trust Parity (`12-dfd-level-0-and-1.mmd` <-> `docs/adrs/`)**: Trust Boundaries 1–4 reflect `src/proxy.ts` rate limiting (`ADR-0001`), fail-closed `INDEXNOW_ADMIN_TOKEN` + `Bearer` Meta token isolation + non-logged transient SMTP handling (`ADR-0003`), and zero-PII/zero-fixed-price GEO feeds (`catalog-ai-feed.odcs.yaml`, CRISP-ML(Q) Gate marked N/A because no ML training pipeline exists).

## 3. How to View & Export
- **In IDE (VS Code / Antigravity)**: Install a Mermaid preview extension (*Markdown Preview Mermaid Support* or *Mermaid Editor*) and open any `.mmd` file directly.
- **GitHub / Browser Quick Render**: GitHub renders `.mmd` files natively in the browser, or paste any file directly into `https://mermaid.live`.
- **Export SVG / PNG (Optional CLI)**:
  ```powershell
  npx -y @mermaid-js/mermaid-cli -i docs/architecture/diagrams/02-c4-container.mmd -o docs/architecture/diagrams/02-c4-container.svg
  ```

## 4. Automated Fitness Function & Live Dependency Graph
- Enforced deterministically via [../../../scripts/.dependency-cruiser.mjs](../../../scripts/.dependency-cruiser.mjs) against `ADR-0001`–`0003` (`no-circular`, `types-layer-pure`, `data-layer-pure`, `lib-no-ui-or-app`, `ui-and-hooks-no-server-internals`, `proxy-no-ui-or-smtp`):
  ```powershell
  pnpm run arch:check
  pnpm run arch:graph
  ```

## 5. Maintenance Rule
- Whenever an accepted ADR (`docs/adrs/`), route/proxy rule (`src/proxy.ts`), API/service contract (`src/app/api/`, `src/lib/`, `../contracts/`), or Epic milestone (`docs/epic/`) changes, update the affected `.mmd` file(s), sibling YAML contracts, `scripts/.dependency-cruiser.mjs` rules, and this index table in the same task.
