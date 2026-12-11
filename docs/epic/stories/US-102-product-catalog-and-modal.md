---
id: US-102
epic: EPIC-01
title: Filterable Product Catalog & Detail Modal
status: Done
priority: P0
date: 2026-12-10
---

# US-102: Filterable Product Catalog & Detail Modal

## User Story
**As a** retail or wholesale customer,  
**I want** to filter Pınarlık's natural products by category and inspect packaging, harvest timing, and storage tips in a detail modal,  
**So that** I can select the right walnut or pantry product and order directly via phone, WhatsApp, or contact inquiry.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** a visitor opens `/urunler`, **When** they choose a category tab (`ceviz`, `kuru-meyve`, `bal`, `mevsimlik`, `koy-urunleri`), **Then** matching products display with zero fixed TRY prices.
- [x] **Given** a visitor clicks a product card, **When** `ProductModal` opens, **Then** packaging choices, storage advice, and direct `0532 373 96 05` call/WhatsApp/`/iletisim?urun=...` links work cleanly.

## Not Included (Scope Guardrail)
- Shopping cart, online payment, shipping cost calculator, or fixed unit prices

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/app/urunler/page.tsx`, `src/components/ProductsClient.tsx`, `src/components/ProductModal.tsx`, `src/data/products.ts`
- **Contracts / ADRs**: `src/app/urunler/EGM.md`, `src/components/EGM.md`, `.agents/skills/add-or-update-product/SKILL.md`

## Verification
- `pnpm run build` compiles `/urunler` with `Product` JSON-LD schemas and `0` ESLint issues.
