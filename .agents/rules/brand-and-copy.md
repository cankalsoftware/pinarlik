# Brand, Privacy & Turkish Copy Rules

Follow these rules across all pages, components, metadata, JSON-LD schemas, and `public/llms*.txt` files:

## 1. CevizIQ Branding & Routes
- Always name the mobile app **CevizIQ** (never `WalnutIQ`).
- Canonical route is `/CevizIQ`; showcase screenshots live under `public/images/ceviziq/`.
- Keep legacy redirects (`/walnutIQ`, `/walnutiq`, `/ceviziq`, `/cevizIQ` → `/CevizIQ`) in `src/proxy.ts`.

## 2. Non-Public Web Portal
- Never link, cite, or mention any internal/private web portal or companion subdomain anywhere in public pages, buttons, FAQs, JSON-LD (`sameAs`), `hakkimizda`, `public/llms.txt`, or `public/llms-full.txt`.

## 3. Farmer-Friendly Turkish Copy (No Tech Jargon or English Translations)
- Write all customer-facing copy in plain, accessible Turkish.
- Never include internal vendor/hardware brand names, database/framework/backend names, or developer jargon on public pages (e.g., `IoT`, `AR`, `GDPR`, `offline-first`, `UV`, `senkron`, `önbellek`, `mimari`).
- **Legal Privacy & Book-Companion Docs Carve-Out**: `UK GDPR` and `PECR` are permitted strictly on the English legal page `/privacy-policy` (`src/app/privacy-policy/page.tsx`) and the UK-region view of `src/components/CookieConsentBanner.tsx`. Open book-companion engineering/security docs under `docs/security/` and `docs/egm-reports/` may reference `UK GDPR`, `PECR`, and technical architecture terms. Customer-facing Turkish storefront pages remain strictly jargon-free.
- Always write **Yapay Zeka** / **yapay zeka** in full (never the abbreviation `YZ`).
- Always write **Üreticiden Satıcıya** / **üreticiden satıcıya** (never `B2B`).
- Do not include English translations in parentheses (e.g., never write `(Light Walnut Green)` or `(offline-first)`).

## 4. Product & Order Copy Standards
- **Walnuts**: Highlight native Chetner (Chandler) thin-shell (`ince kabuklu`, easy-open) and white-kernel (`içi bembeyaz`) quality.
- **Dried Plums**: Emphasize natural sun-drying in clean mountain air; never mention `kükürt`.
- **Cleanliness**: Never include `Kimyasal ağartıcı veya klor kesinlikle kullanılmaz`.
- **Orders & Pricing**: Do not invent static retail prices; direct visitors to phone & WhatsApp `0532 373 96 05`.
