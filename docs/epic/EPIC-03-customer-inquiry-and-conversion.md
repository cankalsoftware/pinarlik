---
id: EPIC-03
title: Direct Phone/WhatsApp Conversion & Reliable Inquiry Delivery
status: Done
priority: P0
date: 2026-12-10
---

# EPIC-03: Direct Phone/WhatsApp Conversion & Reliable Inquiry Delivery

## Business Goal & User Value
Convert visitor interest into direct telephone calls, WhatsApp conversations, or verified email inquiries without ever silently dropping a customer lead when email delivery is misconfigured.

## Target Personas
- Retail Direct Buyers, Wholesale Buyers, and CevizIQ waitlist applicants

## In Scope
- `/iletisim` page featuring click-to-call, click-to-WhatsApp, product-preselected inquiry form (`ContactForm`), and Tavas/Denizli map embed
- Global floating `WhatsAppButton` (`0532 373 96 05`)
- `src/lib/contactService.ts` & `POST /api/contact` handling both regular sales inquiries and `ceviziq-waitlist` notifications with explicit `503`/`500` error responses when SMTP is unconfigured or fails
- Root `.env.example` template documenting required `SMTP_*` variables for production deployment and handover

## Explicit Out of Scope (Scope-Creep Lock)
- Silent HTTP `200` fallback that logs partial metadata and drops customer inquiries
- Saving customer PII in a persistent database or browser localStorage
- Automated SMS gateways or payment links

## Dependencies, Security & Architectural Guardrails
- **Dependencies**: Active `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_RECEIVER_EMAIL` configured in environment.
- **Guardrails**: Strict rate limiting (`src/proxy.ts`), honeypot (`website`) + timing (`formLoadedAt`) bot defense, HTML entity escaping, CRLF header sanitization, and strict TLS (`ADR-0002`, `EPIC-05`).

## Epic Acceptance Criteria
- [x] Valid inquiries and CevizIQ waitlist submissions dispatch HTML/plain-text emails via Nodemailer SMTP.
- [x] Missing or placeholder SMTP credentials return HTTP `503` with direct phone guidance instead of silent HTTP `200` lead loss.
- [x] `.env.example` documents all required environment variables without any real secrets.

## User Stories
| Story ID | Title | Status | Priority | File |
| :--- | :--- | :--- | :--- | :--- |
| US-301 | Contact Page, Product Preselection & Direct Call/WhatsApp CTAs | Done | P0 | [US-301](./stories/US-301-contact-page-and-direct-order-ctas.md) |
| US-302 | Hardened Contact API, Strict SMTP Delivery & Env Handover Template | Done | P0 | [US-302](./stories/US-302-contact-form-and-smtp-delivery.md) |
