---
id: EPIC-02
title: CevizIQ Mobile Showcase & Pre-Launch Waitlist
status: In Progress # Pre-launch showcase & waitlist Done; store release US-290 Planned
priority: P0
date: 2026-12-10
---

# EPIC-02: CevizIQ Mobile Showcase & Pre-Launch Waitlist

## Business Goal & User Value
Showcase the CevizIQ walnut orchard management and camera yield-counting mobile app (`/CevizIQ`) to beginner growers, experienced farmers, and wholesale buyers, clearly communicate that the app is actively under development prior to its Google Play release, and capture notification waitlist emails safely.

## Target Personas
- Beginner walnut growers, commercial orchard owners, and wholesale buyers evaluating CevizIQ features

## In Scope
- Modular Server-Component sections (`CevizIQHero`, `CevizIQFeaturesSection`, `CevizIQAudiencesSection`, `CevizIQFaqAndCta`) and interactive 6-screen preview tab/lightbox (`CevizIQShowcase`)
- `#kimler-icin` 3-persona guide card inside the FAQ section
- Pre-launch development-notice & Google Play waitlist pop-up modal (`CevizIQWaitlistModal` + `CevizIQWaitlistButton`) reusing hardened `POST /api/contact` (`submissionType: "ceviziq-waitlist"`)
- **Planned (Store Launch)**: Public Google Play / App Store links, store compliance subpaths (`/ceviziq/*`), and release version schema (`US-290`)

## Explicit Out of Scope (Scope-Creep Lock)
- Any link or mention of private/non-public web portals
- Banned internal technical jargon (`SQLite`, `Tuya`, `YZ`, `AR`, `B2B`, `IoT`, `offline-first`, `GDPR`) or English parenthetical translations
- Storing waitlist signups in a local database (waitlist emails route directly to Pınarlık's inbox via `POST /api/contact`)

## Dependencies, Security & Architectural Guardrails
- **Dependencies**: Consumes `src/data/site.ts` (`EPIC-01`), `src/lib/seo.ts` (`EPIC-04`), and `POST /api/contact` (`EPIC-03`) read-only.
- **Guardrails**: Case-insensitive redirects (`/ceviziq`, `/walnutiq`, etc.) live exclusively in `src/proxy.ts` (`ADR-0001`). Do not publish `softwareVersion` or fake Play Store badges while in development.

## Epic Acceptance Criteria
- [x] `/CevizIQ` renders interactive Turkish screen previews, workflow steps, persona cards, and FAQ in clean farmer-friendly Turkish copy.
- [x] Visitors are clearly informed via an interactive modal that CevizIQ is still in development and can submit their email for Google Play release alerts through hardened `POST /api/contact`.
- [ ] Play Store / App Store links, store privacy/account-deletion routes, and production `softwareVersion` metadata are published upon store release (`US-290`).

## User Stories
| Story ID | Title | Status | Priority | File |
| :--- | :--- | :--- | :--- | :--- |
| US-201 | CevizIQ Hero, Capabilities & 6-Screen Interactive Showcase | Done | P0 | [US-201](./stories/US-201-ceviziq-showcase-and-screens.md) |
| US-202 | CevizIQ Grower Personas Card & Domain FAQ | Done | P0 | [US-202](./stories/US-202-ceviziq-personas-and-faq.md) |
| US-205 | CevizIQ Development Notice & Google Play Waitlist Modal | Done | P0 | [US-205](./stories/US-205-ceviziq-dev-notice-waitlist-modal.md) |
| US-290 | CevizIQ Store Launch Links & Policy Subpath Readiness | Planned | P2 | [US-290](./stories/US-290-ceviziq-store-launch-readiness.md) |
