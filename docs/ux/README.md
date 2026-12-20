# Stage 5 UX/UI Blueprints (`pinarlik.com`)

> **Last Verified**: 2026-12-19  
> **Source of Truth**: Derived from shipped `src/` components, [docs/personas/](../personas/README.md) (`P-01`–`P-08`), [docs/epic/](../epic/README.md) (`EPIC-01`–`EPIC-05`), [docs/adrs/](../adrs/README.md) (`ADR-0001`–`0003`), and [docs/architecture/diagrams/](../architecture/diagrams/README.md).

## 1. Blueprint Inventory

| Artefact | Purpose | Traced Scope |
| :--- | :--- | :--- |
| [web-ux-spec.md](./web-ux-spec.md) | Locked **Flat + Linear Enquiry** web topology, semantic HTML5 page anatomy, breakpoints & Stage 6 WCAG AA checklist | Single-platform web spec (`EPIC-01`–`05`, `ADR-0001`–`0003`) |
| [user-journeys.md](./user-journeys.md) | 4 end-to-end journey maps annotated with emotional friction points, Nielsen's heuristics (`H1`–`H10`), and ADR mitigations | `P-01`–`P-05`, `P-08`, `EPIC-01`–`05` |
| [ia-and-page-anatomy.md](./ia-and-page-anatomy.md) | Mermaid navigation topology, HTML5 semantic landmarks, mobile 4-zone anatomy, and desktop keyboard `Tab` / `Escape` map | All 7 canonical routes + 3 modals + `src/proxy.ts` |
| [persona-device-matrix.md](./persona-device-matrix.md) | Breakpoint matrix (`360–430 px`, `768–1024 px`, `1280 px+`) plus attribute pruning & progressive disclosure ledger | All 15 `Product` fields, `CevizIQScreenItem`, `EnrichedInstagramPost` |
| [web-tokens.css](./web-tokens.css) | Canonical `:root` CSS design tokens mirroring all 37 variables in `src/app/globals.css` (plus breakpoints & WCAG touch/focus comments) | PR drift monitored by `tests/designTokens.test.ts` (`pnpm test`) |
| [wireframes/README.md](./wireframes/README.md) | Git-tracked five-state `.drawio.svg` wireframe blueprints & annotations (editable in draw.io / Penpot) | Storefront Catalog, Contact/Waitlist, Instagram & CevizIQ |

## 2. Book Alignment Note (`pinarlik.com` vs. WalnutIQ Mobile App)
This directory adapts the book's Stage 5 four-artefact UX/UI specification strictly to **`pinarlik.com`'s actual zero-database storefront and `/CevizIQ` showcase**:
- Direct conversion routes exclusively to phone/WhatsApp (`0532 373 96 05`) and fail-closed SMTP (`POST /api/contact`) — there is **no** SQLite offline outbox, cart, checkout, or admin portal table inside this repository (`ADR-0002`, `ADR-0003`).
- Offline orchard capture, CV confidence steppers, and wholesaler batch-triage tables belong inside the separate **WalnutIQ** mobile repository.

## 3. Maintenance Rule
- Whenever a route, modal, responsive CSS breakpoint (`Navbar.tsx`, `FloatingCallBar.tsx`, `globals.css`), form state, or `Product` attribute changes, update the matching blueprint under `docs/ux/` and `docs/ux/wireframes/` in the same commit.
