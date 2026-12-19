# Five-State Wireframe Blueprints (`docs/ux/wireframes/`)

> **Last Verified**: 2026-12-19  
> **Format**: Tool-agnostic, Git-tracked SVG wireframes (`*.drawio.svg`) styled with the `pinarlik.com` palette (`#0d2818`, `#2d6a4f`, `#fbf9f5`, `#c98a2c`). Opens natively in GitHub, VS Code, any browser, **draw.io / diagrams.net**, or **Penpot** (for optional interactive click-throughs).

## 1. Wireframe Inventory

| Wireframe File | Scope & Traced Story | Five States Illustrated |
| :--- | :--- | :--- |
| [01-storefront-catalog-5states.drawio.svg](./01-storefront-catalog-5states.drawio.svg) | `/urunler` & Adaptive Mobile vs. Desktop (`EPIC-01`, `EPIC-03`, `P-01`–`P-04`) | `1.` All Products Default · `2.` Category Filtered · `3.` `ProductDetailModal` (Progressive Disclosure) · `4.` Compact Mobile `360px` + `FloatingCallBar` · `5.` Direct Call / WhatsApp Handoff (Zero Cart) |
| [02-contact-and-waitlist-5states.drawio.svg](./02-contact-and-waitlist-5states.drawio.svg) | `/iletisim` `ContactForm` & `CevizIQWaitlistModal` (`EPIC-02`, `EPIC-03`, `EPIC-05`, `P-02`, `P-03`, `P-08`) | `1.` Idle + Hidden Honeypot · `2.` Submitting (Loading) · `3.` HTTP `200` Confirmation / Silent Bot Absorb · `4.` HTTP `400` / `429` Guard · `5.` HTTP `503` Fail-Closed Phone Fallback |
| [03-instagram-feed-and-ceviziq-5states.drawio.svg](./03-instagram-feed-and-ceviziq-5states.drawio.svg) | `InstagramFeed` & `/CevizIQ` Pre-Launch Showcase (`US-190`, `US-201`, `US-205`, `P-01`, `P-03`, `P-05`) | `1.` SSR Curated Initial Render · `2.` Refreshing (`60s` Cooldown) · `3.` Live Meta Graph API (`15m` Cache) · `4.` Graceful Static Fallback (`HTTP 200`) · `5.` Lightbox & CevizIQ Dev-Notice Modal (`Escape`) |

## 2. How to Edit or Annotate
- **GitHub / Browser**: Click any `.drawio.svg` file to preview crisp vector boxes immediately.
- **draw.io (Desktop or Web)**: Open the `.drawio.svg` directly to rearrange or export PNG/PDF figures for documentation or book chapters.
- **Penpot**: Import the SVG into a Penpot page when interactive click-through prototypes are needed.

## 3. Adaptive Design Proof Checklist
- Shows `360px` mobile single-column layout + fixed bottom `FloatingCallBar` (`Hemen Ara` / `WhatsApp`) alongside `1280px` desktop 7-link `<nav>` + 3-column grid.
- Demonstrates progressive disclosure (`ProductDetailModal` hides `fullDescription`, `harvestTime`, `packagingTypes`, `storageTips`, and `orderNotes` from dense grid cards).
- Documents honest fail-closed `HTTP 503` error recovery and zero fixed TRY retail prices (`ADR-0002`, `ADR-0003`).
