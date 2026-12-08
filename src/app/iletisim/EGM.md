# Iletisim Page

## Overview
Next.js App Router page for `/iletisim` presenting direct producer contact channels (phone, WhatsApp, email, orchard address, Instagram), the interactive `<ContactForm />` client component, an embedded location map, and `ContactPage` JSON-LD metadata.

## Interface
- `[page.tsx:metadata]`: Exported `Metadata` object generated via `buildPageMetadata` for `/iletisim`.
- `[page.tsx:ContactPage]`: Default-exported React Server Component emitting `contactPageSchema` and `breadcrumbSchema` JSON-LD scripts, rendering contact cards (using `INSTAGRAM_PROFILE_URL` and `INSTAGRAM_HANDLE` from `@/data/instagram`), `<ContactForm />`, and a Google Maps embed.
- Subdirectories: None

## Invariants
- `[page.tsx:ContactPage]` must set `pageType: "ContactPage"` and `mainEntityId: "${SITE_URL}/#organization"` in `contactPageSchema` for path `/iletisim`.
- `[page.tsx:ContactPage]` must render external links (`WhatsApp`, `Instagram`, `Google Maps`) with `target="_blank"` and `rel="noopener noreferrer"`.

## Side Effects
- `[page.tsx:ContactPage]`: Embeds an external third-party Google Maps `<iframe>` (`loading="lazy"`) and delegates interactive inquiry submission to `<ContactForm />`.

## Verification
- Run: `pnpm exec eslint src/app/iletisim/page.tsx`
- Run: `pnpm run build`
