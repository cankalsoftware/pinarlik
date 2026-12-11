---
id: US-290
epic: EPIC-02
title: CevizIQ Store Launch Links & Policy Subpath Readiness
status: Planned
priority: P2
date: 2026-12-10
---

# US-290: CevizIQ Store Launch Links & Policy Subpath Readiness

## User Story
**As a** mobile user ready to install CevizIQ after Google Play / App Store approval,  
**I want** direct official store download links, published release version schema, and compliant privacy/account-deletion URLs,  
**So that** I can download the live app directly from `/CevizIQ` and store reviewers verify policy links.

## Acceptance Criteria (Given / When / Then)
- [ ] **Given** Google Play and/or App Store listings go live, **When** `US-290` is implemented, **Then** official store badges replace the pre-launch waitlist prompt and `downloadUrl`/`softwareVersion` are restored in `SoftwareApplication` JSON-LD.
- [ ] **Given** store reviewers or deep-link users request `/ceviziq/gizlilik` or `/ceviziq/veri-silme`, **When** routes or `src/proxy.ts` handle those paths, **Then** valid public policy pages or documented redirects respond with `200`/`308` instead of `404`.

## Not Included (Scope Guardrail)
- Fake store links or premature version stamps prior to official Google Play release

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/app/CevizIQ/page.tsx`, `src/components/ceviziq/CevizIQHero.tsx`, `src/proxy.ts`, future `/CevizIQ/gizlilik` route
- **Contracts / ADRs**: `docs/adrs/0001-proxy-route-normalization.md`

## Verification
- Triggered only after public Google Play package URL confirmation.
