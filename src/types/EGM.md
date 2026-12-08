# src/types

## Overview
Shared TypeScript domain interfaces for the Pınarlık catalog, Instagram feed, harvest timeline, FAQ items, and contact form data.

## Interface
- `[index.ts:Product]` - Product catalog model including slug, category union, descriptions, features, harvest timing, packaging, storage tips, images, and featured/order metadata.
- `[index.ts:InstagramPost]` - Instagram feed post model (`id`, `caption`, `imageUrl`, `postUrl`, `date`, `likes`, `comments`, `tags`).
- `[index.ts:TimelineMilestone]` - Farm harvest timeline entry (`id`, `period`, `title`, `description`, `status`, `tag`, `iconName`, optional `image`).
- `[index.ts:FAQItem]` - Frequently asked question entry (`id`, `question`, `answer`, `category`).
- `[index.ts:ContactFormData]` - Contact form payload (`fullName`, `phone`, optional `email`, `productInterest`, `message`).

## Invariants
- `[index.ts:Product]` - `category` must be one of `"ceviz" | "kuru-meyve" | "bal" | "mevsimlik" | "koy-urunleri"`.
- `[index.ts:TimelineMilestone]` - `status` must be one of `"completed" | "active" | "upcoming"`.
- `[index.ts:FAQItem]` - `category` must be one of `"siparis" | "urunler" | "teslimat" | "kalite"`.

## Side Effects
- None

## Verification
- Run: `pnpm exec eslint src/types/index.ts`
- Run: `pnpm run build`
