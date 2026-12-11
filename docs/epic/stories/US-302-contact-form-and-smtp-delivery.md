---
id: US-302
epic: EPIC-03
title: Hardened Contact API, Strict SMTP Delivery & Env Handover Template
status: Done
priority: P0
date: 2026-12-10
---

# US-302: Hardened Contact API, Strict SMTP Delivery & Env Handover Template

## User Story
**As a** site owner and deploying developer,  
**I want** `POST /api/contact` to validate payloads strictly, require working SMTP credentials instead of silently accepting dropped leads, and provide `.env.example`,  
**So that** every genuine order inquiry and CevizIQ waitlist alert reaches Pınarlık's mailbox reliably and visitors never get a false success message.

## Acceptance Criteria (Given / When / Then)
- [x] **Given** valid SMTP credentials exist, **When** a customer submits `/iletisim` or CevizIQ waitlist (`submissionType: "ceviziq-waitlist"`), **Then** `processContactSubmission` dispatches sanitized HTML/text mail via Nodemailer and returns HTTP `200`.
- [x] **Given** SMTP credentials are missing or placeholder, **When** a valid submission arrives (non-honeypot), **Then** `processContactSubmission` returns HTTP `503` instructing the visitor to call `0532 373 96 05` (zero silent `200` fallback).
- [x] **Given** a new developer clones the repository, **When** they inspect `.env.example`, **Then** all required environment keys are clearly documented without any live secret values.

## Not Included (Scope Guardrail)
- Database persistence or queuing workers for unsent mail

## Technical & Architectural Touchpoints
- **Files / Modules**: `src/lib/contactService.ts`, `src/app/api/contact/route.ts`, `.env.example`
- **Contracts / ADRs**: `src/lib/EGM.md`, `src/app/api/contact/EGM.md`, `docs/adrs/0002-security-headers-and-api-hardening.md`

## Verification
- ESLint + HTTP smoke checks confirm HTTP `400` validation, HTTP `200` honeypot drop without SMTP, and HTTP `503` when SMTP credentials are absent/placeholder.
