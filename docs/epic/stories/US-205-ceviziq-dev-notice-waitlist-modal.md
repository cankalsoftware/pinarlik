---
id: US-205
epic: EPIC-02
title: CevizIQ Development Notice & Google Play Waitlist Modal
status: Done
priority: P0
date: 2026-12-10
---

# US-205: CevizIQ Development Notice & Google Play Waitlist Modal

## User Story
**As a** prospective CevizIQ user visiting `/CevizIQ` before the app launches,  
**I want** a clear pop-up notification telling me the app is still in development and letting me submit my email for a Google Play release alert,  
**So that** I know the download link is coming soon and get notified as soon as it launches.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** a visitor lands on `/CevizIQ` for the first time in a browser session, **When** the page settles, **Then** an accessible modal informs them CevizIQ is still in development, the Google Play link will be provided shortly, and invites them to leave their email.
- [x] **Given** the visitor dismisses the modal or clicks *"Google Play Çıkışında Haber Ver"* in the Hero or Bottom CTA, **When** they submit a valid email, **Then** `POST /api/contact` (`submissionType: "ceviziq-waitlist"`) sends a sanitized alert email to Pınarlık and confirms registration without storing PII in a database.
- [x] **Given** an invalid email is submitted or SMTP is unavailable, **When** the server responds (`400` or `503`), **Then** clear Turkish feedback is shown alongside Pınarlık's phone number.

## Not Included (Scope Guardrail)
- Persistent waitlist database table or marketing newsletter double-opt-in portal
- Hardcoded `softwareVersion: "1.0.0"` in `SoftwareApplication` JSON-LD while unreleased

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/components/ceviziq/CevizIQWaitlistModal.tsx`, `src/components/ceviziq/CevizIQWaitlistButton.tsx`, `src/components/ceviziq/CevizIQHero.tsx`, `src/components/ceviziq/CevizIQFaqAndCta.tsx`, `src/app/CevizIQ/page.tsx`, `src/lib/contactService.ts`
- **Contracts / ADRs**: `src/components/ceviziq/EGM.md`, `src/app/CevizIQ/EGM.md`, `src/lib/EGM.md`

## Verification
- ESLint passes with zero React 19 `useEffect`/`Date.now()` violations; HTTP smoke checks verify `/CevizIQ` markup and `POST /api/contact` `ceviziq-waitlist` validation, honeypot, and strict `503` unconfigured SMTP behavior.
