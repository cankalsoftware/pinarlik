# Web UX Specification (`pinarlik.com`)

> **Last Verified**: 2026-12-19  
> **Tokens**: [web-tokens.css](./web-tokens.css) (PR-monitored against `src/app/globals.css` by `tests/designTokens.test.ts`)  
> **Paired Blueprints**: [user-journeys.md](./user-journeys.md) · [ia-and-page-anatomy.md](./ia-and-page-anatomy.md) · [persona-device-matrix.md](./persona-device-matrix.md) · [wireframes/README.md](./wireframes/README.md)  
> **Traced Governance**: [docs/personas/](../personas/README.md) (`P-01`–`P-08`) · [docs/epic/](../epic/README.md) (`EPIC-01`–`EPIC-05`) · [docs/adrs/](../adrs/README.md) (`ADR-0001`–`0003`)

---

## 1. Locked Information Architecture: Flat + Linear Enquiry Topology

`pinarlik.com` enforces a **Flat + Linear Enquiry** web topology (`ADR-0001`, `ADR-0002`, `ADR-0003`):

1. **Flat Depth-1 Navigation (7 Canonical Routes)** — Every public destination sits one click from `/` inside `PRIMARY_NAV_LINKS` (`src/data/site.ts`), with zero nested multi-level mega-menus:
   - `/` (`Ana Sayfa`)
   - `/urunler` (`Ürünlerimiz`)
   - `/hakkimizda` (`Hakkımızda`)
   - `/zaman-cizelgesi` (`Zaman Çizelgesi`)
   - `/galeri` (`Galeri & Instagram`)
   - `/CevizIQ` (`CevizIQ`) — with legacy `308` redirects in `src/proxy.ts` for `/ceviziq`, `/cevizIQ`, `/walnutiq`, `/walnutIQ`
   - `/iletisim` (`İletişim`)
2. **Linear Conversion Funnel (Zero Cart / Zero Login / Zero Fixed TRY Prices)** — Every route guides buyers along one direct path:
   `Discover Product / Harvest Proof` → `Progressive Detail Modal (Optional)` → `Direct Phone/WhatsApp (0532 373 96 05)` **or** `POST /api/contact` (`ContactForm` / `CevizIQWaitlistModal` with fail-closed `HTTP 503` direct-call recovery).
3. **Excluded Surfaces (Phase 1 Negative Scope Fence)** — No shopping cart, no online payment gateway, no customer account portal, no CMS admin UI, and no public `/indexnow` operator page (`sitemap.xml` excludes `/api/indexnow`).

---

## 2. Explicit Semantic Page Anatomy (HTML5 Landmarks)

Every page rendered through [src/app/layout.tsx](../../src/app/layout.tsx) obeys one consistent semantic outline:

| Landmark / Element | Role & Shipped Source | Responsive & Accessibility Contract |
| :--- | :--- | :--- |
| `<html lang="tr">` | Document language (`tr-TR`) | Matches 100% Turkish farmer-friendly copy (`brand-and-copy.md`). |
| Top Season & Contact Bar | `Navbar.tsx` utility strip | Displays 2026 harvest status, `tel:05323739605`, and `@pinarlik_dogal_gida_urunleri`. |
| `<header>` + `<nav>` | Sticky `80px` bar (`--header-height`) | `< 900px`: hamburger trigger (`aria-expanded`, `Escape` close). `>= 900px`: full 7-link `<nav>`. `<= 600px`: `.hide-mobile` hides header CTAs. |
| `<main id="main-content">` | Primary App Router page content | Composed from `<section>` bands (`Hero`, `Flagship`, `Catalog`, `Timeline`, `Instagram`, `FAQ`, `CTA`). |
| `<div role="dialog" aria-modal="true">` | `ProductDetailModal`, `CevizIQWaitlistModal`, Instagram/Gallery Lightbox | Progressive disclosure overlays with `aria-labelledby`, backdrop click, visible close button (`aria-label="Kapat"`), `Escape` key handler, and body scroll lock. |
| `<footer>` | Trust strip, quick links, product `#id` anchors, contact info | Deep-links straight to `/urunler#<product.id>`. |
| `<aside aria-label="Hızlı İletişim Çubuğu">` | `FloatingCallBar.tsx` | Fixed bottom 2-button bar (`Hemen Ara` + `WhatsApp`) visible strictly at `<= 768px`. |

---

## 3. Core Design Token & Breakpoint Governance

- **Canonical Token File**: [web-tokens.css](./web-tokens.css) tracks all **37** `:root` CSS custom properties mirrored verbatim from [src/app/globals.css](../../src/app/globals.css).
- **Automated PR Drift Gate**: [tests/designTokens.test.ts](../../tests/designTokens.test.ts) runs inside `pnpm test` and fails CI if any `:root` variable is added, removed, or modified in `globals.css` without matching `docs/ux/web-tokens.css`.
- **Breakpoints**: `600px` (hide header CTAs), `768px` (show `FloatingCallBar` / mobile padding), `900px` (mobile drawer ↔ 7-link `<nav>`), `1240px` (`--container-max`).

---

## 4. Accessibility & Stage 6 Polish Checklist
- [x] `<html lang="tr">`, single `<h1>` per page, semantic `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`.
- [x] Keyboard-accessible dialogs (`Escape` close, `role="dialog"`, `aria-modal="true"`) and focusable gallery cards (`role="button" tabIndex={0}`).
- [x] Zero banned technical jargon or English parenthetical translations in public Turkish UI (`brand-and-copy.md`).
- [ ] **Stage 6 Backlog**: Add `<a href="#main-content">` skip-link, explicit global `:focus-visible` outline (`2px solid var(--accent-gold)`), and `tabIndex={-1}` on hidden `#website` honeypot inputs.
