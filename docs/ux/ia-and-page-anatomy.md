# Information Architecture & Page Anatomy (`pinarlik.com`)

> **Last Verified**: 2026-12-19  
> **Paired Contracts**: [src/proxy.ts](../../src/proxy.ts), [src/app/layout.tsx](../../src/app/layout.tsx), [src/lib/seo.ts](../../src/lib/seo.ts)

---

## 1. Navigation & Route Topology Map

```mermaid
flowchart TD
    LEGACY["Legacy Case URLs (/ceviziq, /cevizIQ, /walnutiq, /walnutIQ)"] -->|"308 Redirect (src/proxy.ts)"| CIQ

    HOME["/ (Ana Sayfa)"]
    PROD["/urunler (Ürünlerimiz)"]
    ABOUT["/hakkimizda (Hakkımızda)"]
    TIME["/zaman-cizelgesi (Zaman Çizelgesi)"]
    GAL["/galeri (Galeri & Instagram)"]
    CIQ["/CevizIQ (CevizIQ Tanıtım)"]
    CONTACT["/iletisim (İletişim & Sipariş)"]

    HOME --- PROD
    HOME --- ABOUT
    HOME --- TIME
    HOME --- GAL
    HOME --- CIQ
    HOME --- CONTACT

    PROD --> M_PROD["ProductDetailModal (Escape / Backdrop)"]
    GAL --> M_IG["Instagram Lightbox Modal (Escape)"]
    HOME --> M_IG
    CIQ --> M_WAIT["CevizIQWaitlistModal (POST /api/contact)"]

    PROD --> EXIT_WA["tel:05323739605 / wa.me"]
    CONTACT --> API_C["POST /api/contact (Strict SMTP / 503)"]
    CIQ --> EXIT_WA
    GAL --> EXIT_IG["instagram.com/pinarlik_dogal_gida_urunleri"]
    HOME --> FEEDS["/sitemap.xml, /robots.txt, /llms*.txt"]
```

*(Internal `/api/indexnow` is strictly admin-gated via `INDEXNOW_ADMIN_TOKEN` and excluded from navigation and `sitemap.xml`.)*

---

## 2. Web HTML5 Semantic Landmark Outline (`src/app/layout.tsx`)

```text
<html lang="tr">
  <head>                           <!-- <link rel="alternate" href="/llms.txt">, GA, AdSense <script async> -->
  <body>
    <script type="application/ld+json">   <!-- Global @graph: Organization/AgriculturalBusiness + WebSite -->
    <div (Top Season & Contact Bar)>      <!-- 2026 harvest banner, phone, @pinarlik_dogal_gida_urunleri -->
    <header>                              <!-- Sticky 80px header (Navbar.tsx) -->
      <a href="/">PINARLIK</a>            <!-- Brand link -->
      <nav> (desktop >= 900px)            <!-- 7 canonical routes from PRIMARY_NAV_LINKS -->
      <a href="https://wa.me/...">        <!-- Primary WhatsApp CTA (> 600px) -->
      <a href="tel:05323739605">          <!-- Primary Phone CTA (> 600px) -->
      <button aria-label="Menüyü Aç">     <!-- Mobile menu drawer toggle (< 900px) -->
    <main id="main-content">              <!-- Active App Router page content -->
      <section> ... </section>            <!-- Flagship, Catalog, Timeline, Instagram, FAQ, CTA -->
      <div role="dialog" aria-modal="true"> <!-- Active modal (ProductDetail / Waitlist / Lightbox) -->
    <footer>                              <!-- Trust strip, quick links, featured products, contact info -->
    <button (ScrollToTop)>                <!-- Appears on scroll -->
    <aside aria-label="Hızlı İletişim Çubuğu"> <!-- Fixed mobile bottom bar (FloatingCallBar.tsx, <= 768px) -->
```

> **Stage 6 WCAG AA Polish Backlog**: Add a keyboard `<a href="#main-content">` skip-link and an explicit global `:focus-visible` outline token (`2px solid var(--accent-gold)`) in `src/app/globals.css`.

---

## 3. Mobile Four-Zone Screen Anatomy (`360–430 px`)

| Zone | Height / Position | Components & Purpose | Primary Personas |
| :--- | :--- | :--- | :--- |
| **Zone 1 — Top Utility & Sticky Header** | Auto utility bar + `80px` sticky `<header>` | Harvest season notice, brand wordmark (`PINARLIK`), hamburger button (`aria-expanded`, `Escape`-closable drawer). Desktop `<nav>` and header CTA buttons hidden via `.hide-mobile` / `< 900px`. | `P-01`, `P-04` |
| **Zone 2 — Hero / Filter Band** | Full-bleed responsive `min-height` / pill bar | Value proposition `<h1>`, primary `tel:` / WhatsApp CTAs, or horizontally wrapped category filter pills on `/urunler`. | `P-01`, `P-02`, `P-03` |
| **Zone 3 — Single-Column Content & Modals** | Scrollable `1fr` stack (`20px` side padding) | Stacked organic cards (`minmax(280px, 1fr)`), FAQ accordions, CevizIQ screen switcher, forms, and full-viewport padded modals (`max-height: 90vh; overflow-y: auto`). | `P-01`–`P-04` |
| **Zone 4 — Persistent Action Bar** | Fixed `bottom: 0`, `z-index: 999` (`<= 768px`) | Two-column `Hemen Ara` (`tel:05323739605`) + `WhatsApp` (`wa.me`) buttons (`FloatingCallBar.tsx`), hidden on desktop `>= 769px`. | `P-01`, `P-04` |

---

## 4. Desktop Keyboard `Tab`, `Enter`/`Space` & `Escape` Traversal Map

| Sequence | UI Control | Interaction & Key Handling | Focus / ARIA Contract |
| :-: | :--- | :--- | :--- |
| 1 | Top Bar Phone & Instagram links | `Tab` -> `Enter` | Native `<a>` links with visible text |
| 2 | Header Brand Logo (`/`) | `Tab` -> `Enter` | Closes mobile menu if open |
| 3 | Primary `<nav>` (7 routes) | `Tab` -> `Enter` | Active route highlighted visually (`fontWeight: 700`) |
| 4 | Header WhatsApp & Phone CTAs | `Tab` -> `Enter` | Native `<a>` buttons (`>= 601px`) |
| 5 | Page Controls (Carousel, Category Pills, FAQ Accordions, Instagram Refresh) | `Tab` -> `Enter` / `Space` | `<button type="button">` with `aria-expanded` on FAQ & mobile menu |
| 6 | Interactive Gallery / Instagram Cards | `Tab` -> `Enter` / `Space` | `role="button" tabIndex={0}` opens lightbox modal |
| 7 | Active Modal (`ProductDetailModal`, `CevizIQWaitlistModal`, Lightbox) | `Escape` or Close `<button>` or Backdrop click | `role="dialog" aria-modal="true"`, `aria-labelledby`, body scroll lock; focus trap upgrade recommended in Stage 6 |
| 8 | `/iletisim` `ContactForm` & Waitlist Inputs | `Tab` across visible inputs only (`#website` honeypot hidden with `aria-hidden="true"` / `pointerEvents: none`) | Explicit `<label htmlFor>` pairings; **Stage 6 note**: verify `tabIndex={-1}` on hidden honeypot inputs so keyboard users never tab off-screen |
| 9 | `<footer>` Quick Links & Product Anchor Links | `Tab` -> `Enter` | Deep links directly into `/urunler#<product.id>` |
