# src/components/ceviziq

## Overview
Modular Server-Component presentation sections and icon lookup for the `/CevizIQ` showcase route (`src/app/CevizIQ/page.tsx`), cleanly separated from serializable content models in `@/data/cevizIQ`.

## Interface
- `[iconMap.ts:CEVIZIQ_ICON_MAP]`: Maps `CevizIQIconKey` (`@/data/cevizIQ`) to Lucide icons (`LucideIcon`) strictly within the View layer.
- `[CevizIQHero.tsx:CevizIQHero]` (server): Hero banner, H1 headline, CTAs (`buildWhatsAppUrl` + `<CevizIQWaitlistButton />`), KPI pills (`CEVIZIQ_HERO_KPIS`), and dual `priority` phone preview images.
- `[CevizIQFeaturesSection.tsx:CevizIQFeaturesSection]` (server): Core features grid (`CEVIZIQ_FEATURES`) and 4-step orchard workflow (`CEVIZIQ_WORKFLOW_STEPS`).
- `[CevizIQAudiencesSection.tsx:CevizIQAudiencesSection]` (server): Grower & Wholesaler role cards (`CEVIZIQ_GROWER_POINTS`, `CEVIZIQ_WHOLESALER_POINTS`) and privacy/reliability strip (`CEVIZIQ_TRUST_ITEMS`).
- `[CevizIQFaqAndCta.tsx:CevizIQFaqAndCta]` (server): `#kimler-icin` 3-persona card (`CEVIZIQ_USER_PERSONAS`), FAQ accordion cards (`CEVIZIQ_FAQ`), and bottom contact CTA (`SITE_CONTACT`, `buildWhatsAppUrl`, `<CevizIQWaitlistButton />`).
- `[CevizIQWaitlistButton.tsx:CevizIQWaitlistButton]` (client): Emits `CEVIZIQ_WAITLIST_OPEN_EVENT` (`"ceviziq:open-waitlist"`) to open the waitlist modal from server sections cleanly.
- `[CevizIQWaitlistModal.tsx:CevizIQWaitlistModal]` (client): Pre-launch development-notice modal (auto-shown once per session via `sessionStorage`, reopened via button event) posting `submissionType: "ceviziq-waitlist"` with `website` honeypot and `formLoadedAt` timing challenge to `POST /api/contact`.

## Invariants
- `CevizIQHero`, `CevizIQFeaturesSection`, `CevizIQAudiencesSection`, and `CevizIQFaqAndCta` remain pure Server Components (`"use client"` is isolated to `[CevizIQShowcase.tsx:CevizIQShowcase]`, `[CevizIQWaitlistButton.tsx:CevizIQWaitlistButton]`, and `[CevizIQWaitlistModal.tsx:CevizIQWaitlistModal]`).
- All visible Turkish copy contains zero private portal URLs and zero technical jargon (`IoT`, `SQLite`, `Tuya`, `YZ`, `B2B`, `offline-first`, `GDPR`).

## Side Effects
- External `tel:` (`SITE_CONTACT.phoneHref`) and WhatsApp (`buildWhatsAppUrl`, `target="_blank" rel="noopener noreferrer"`) links in `[CevizIQHero.tsx:CevizIQHero]` and `[CevizIQFaqAndCta.tsx:CevizIQFaqAndCta]`.

## Verification
- Run: `pnpm exec eslint src/components/ceviziq/iconMap.ts src/components/ceviziq/CevizIQHero.tsx src/components/ceviziq/CevizIQFeaturesSection.tsx src/components/ceviziq/CevizIQAudiencesSection.tsx src/components/ceviziq/CevizIQFaqAndCta.tsx src/components/ceviziq/CevizIQWaitlistButton.tsx src/components/ceviziq/CevizIQWaitlistModal.tsx`
- Run: `pnpm run build`
