---
id: US-301
epic: EPIC-03
title: Contact Page, Product Preselection & Direct Call/WhatsApp CTAs
status: Done
priority: P0
date: 2026-12-10
---

# US-301: Contact Page, Product Preselection & Direct Call/WhatsApp CTAs

## User Story
**As a** customer ready to inquire or place a farm order,  
**I want** immediate phone, WhatsApp, and product-preselected inquiry options on `/iletisim` plus a site-wide floating WhatsApp button,  
**So that** I can reach Pınarlık effortlessly from any device.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** a visitor navigates to `/iletisim?urun=kabuklu-ceviz`, **When** `ContactForm` mounts, **Then** the product dropdown preselects the matching item.
- [x] **Given** a visitor clicks any phone or WhatsApp CTA across navigation, product modals, or `WhatsAppButton`, **When** clicked, **Then** `SITE_CONTACT` (`0532 373 96 05`) formats valid `tel:` and `wa.me` links.

## Not Included (Scope Guardrail)
- Automated SMS confirmations or cart checkout handoff

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/app/iletisim/page.tsx`, `src/components/ContactForm.tsx`, `src/components/WhatsAppButton.tsx`, `src/data/site.ts`
- **Contracts / ADRs**: `src/app/iletisim/EGM.md`, `src/components/EGM.md`

## Verification
- `pnpm run build` compiles `/iletisim` statically with zero broken contact links.
