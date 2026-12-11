---
id: US-503
epic: EPIC-05
title: Contact Honeypot, Timing Challenge & Output Escaping
status: Done
priority: P0
date: 2026-12-10
---

# US-503: Contact Honeypot, Timing Challenge & Output Escaping

## User Story
**As a** site maintainer receiving web leads,  
**I want** automated bot form fills filtered silently and user inputs HTML-escaped and CR/LF-stripped before SMTP transmission,  
**So that** inbox spam, XSS in HTML emails, and SMTP header injection are prevented.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** the hidden `website` field is populated, **When** `POST /api/contact` runs, **Then** `checkContactBotSignals` absorbs it as HTTP `200` (`deliveredVia: "honeypot"`) without sending SMTP mail or logging PII.
- [x] **Given** `formLoadedAt` indicates submission faster than `2000ms`, **When** checked, **Then** HTTP `400` rejects the automated post.
- [x] **Given** valid user input contains HTML characters or newlines, **When** `buildContactEmail` runs, **Then** all fields are escaped (`escapeHtml`) and header inputs stripped of CR/LF (`sanitizeHeaderValue`).

## Not Included (Scope Guardrail)
- External CAPTCHA widgets that degrade farmer usability on mobile networks

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/lib/contactService.ts`, `src/components/ContactForm.tsx`, `src/components/ceviziq/CevizIQWaitlistModal.tsx`
- **Contracts / ADRs**: `src/lib/EGM.md`, `docs/adrs/0002-security-headers-and-api-hardening.md`

## Verification
- Verified via HTTP smoke checks on `POST /api/contact` honeypot and invalid payload rejection.
