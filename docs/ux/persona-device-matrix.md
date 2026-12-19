# Persona-to-Device Matrix & Progressive Disclosure Ledger (`pinarlik.com`)

> **Last Verified**: 2026-12-19  
> **CSS Breakpoint Anchors**: `600px` (`.hide-mobile` in `Navbar.tsx`), `768px` (`.mobile-floating-bar` & `.section-padding` in `FloatingCallBar.tsx` / `globals.css`), `900px` (`.desktop-nav` vs. `.mobile-menu-btn` in `Navbar.tsx`), `1240px` (`--container-max` in `globals.css`).

---

## 1. Adaptive Breakpoint Matrix (`P-01`–`P-08`)

| Region / Component | Compact Mobile (`360–430 px`) | Medium Tablet (`768–1024 px`) | Expanded Desktop (`1280 px+`) | Personas |
| :--- | :--- | :--- | :--- | :--- |
| **Top Utility Bar** | Wraps cleanly to 2 compact lines | Single row with gap wrap | Single row left/right (`container` `1240px`) | `P-01`, `P-04` |
| **Navigation (`Navbar.tsx`)** | Brand + Hamburger button (`< 900px`); header CTAs hidden (`<= 600px`) | Hamburger (`768–899px`) -> full 7-link `<nav>` (`>= 900px`) | Full 7-link `<nav>` + `WhatsApp` + `0532 373 96 05` buttons | `P-01`–`P-04` |
| **Persistent Call Bar (`FloatingCallBar.tsx`)** | **Visible** fixed bottom 2-button bar (`Hemen Ara` / `WhatsApp`) | Hidden at `>= 769px` (header CTAs take over) | Hidden (`display: none !important`) | `P-01`, `P-04` |
| **Flagship & Catalog Grid** | `1` column (`minmax(280px, 1fr)` / `320px`) | `2` columns | `2` flagship cards / `3` catalog cards (`max-width: 1240px`) | `P-01`, `P-02` |
| **Instagram & Gallery Grid** | `1` column (`height: 320px` cards) | `2` columns | `3`–`4` columns (`minmax(280px, 1fr)`) | `P-01`, `P-05` |
| **Modals (`ProductDetail`, `Waitlist`, Lightbox)** | Full-width inset (`padding: 20px`, `max-height: 90vh` scroll) | Centered dialog (`max-width: 840px`) | Centered dialog with backdrop blur + `Escape` close | `P-01`–`P-04` |
| **Contact & Waitlist Forms** | Single-column stacked fields, full-width submit | Single/2-column balanced padding (`36px`) | Split info + form layout inside `container` | `P-02`, `P-03` |
| **Bot / Rate Defenses & Feeds** | Identical server rules (`src/proxy.ts`, `contactService.ts`) | Identical | Identical (zero device bypass for `P-07`/`P-08`) | `P-06`–`P-08` |

---

## 2. Attribute Pruning & Progressive Disclosure Ledger

Every field below maps verbatim to [src/types/index.ts](../../src/types/index.ts) and [catalog-ai-feed.odcs.yaml](../architecture/contracts/catalog-ai-feed.odcs.yaml).

### A. `Product` (All 15 Contracted Fields)

| Attribute | Catalog Card (`ProductCard`) | `ProductDetailModal` (Progressive Disclosure) | `llms*.txt` / JSON-LD (`ItemList`) | Traced Epic / ADR |
| :--- | :---: | :---: | :---: | :--- |
| `id` | DOM anchor (`#id`) | Deep-link identity | `@id` & `url` anchor | `EPIC-01`, `EPIC-04` |
| `slug` | — (pruned on card) | — | Reserved URL identifier | `EPIC-01` |
| `name` | **Visible (`<h3>`)** | **Visible (`<h2>`)** | `name` | `EPIC-01`, `EPIC-04` |
| `category` | Filter key only | Filter / internal | — | `EPIC-01` |
| `categoryLabel` | **Visible badge** | **Visible badge** | Included in `llms*.txt` | `EPIC-01` |
| `badge` | **Visible highlight pill** | **Visible pill** | Optional copy | `EPIC-01` |
| `shortDescription` | **Visible summary** | Replaced by `fullDescription` | `OfferCatalog.description` | `EPIC-01`, `ADR-0002` |
| `fullDescription` | Pruned (keeps cards compact) | **Visible body** | `ItemList.description` | `EPIC-01`, `EPIC-04` |
| `features` | First 3 bullets (`compact`) | **All bullets** | `llms-full.txt` | `EPIC-01` |
| `harvestTime` | Pruned on grid card | **Visible (`Hasat Dönemi`)** | `llms-full.txt` | `EPIC-01` |
| `packagingTypes` | Pruned on grid card | **Visible (`Ambalaj`)** | `llms-full.txt` | `EPIC-01`, `P-02` |
| `storageTips` | Pruned on grid card | **Visible (`Saklama`)** | `llms-full.txt` | `EPIC-01`, `P-01` |
| `images` | Primary image `[0]` | **Full gallery switcher** | Absolute `https://` `image[]` | `EPIC-01`, `EPIC-04` |
| `isFeatured` | Homepage grid flag | — | Homepage `ItemList` | `EPIC-01` |
| `orderNotes` | Pruned on grid card | **Visible when present** | — | `EPIC-01`, `P-02` |

### B. Companion Types & Explicitly Pruned Phase 1 Capabilities

| Type / Capability | Card / Initial View | Modal / Secondary View | Status / ADR Rule |
| :--- | :--- | :--- | :--- |
| **`CevizIQScreenItem`** (`id`, `tabLabel`, `badge`, `title`, `subtitle`, `image`, `alt`, `highlights`) | Active tab (`tabLabel`) + image + title | Switching tabs reveals `subtitle` & `highlights`; **no** store download link until `US-290` | `EPIC-02`, `US-201`, `US-205` |
| **`EnrichedInstagramPost`** (`id`, `caption`, `imageUrl`, `postUrl`, `date`, `likes`, `comments`, `tags`, `profileUrl`, `handle`) | Thumbnail + truncated 3-line caption + date/counts | Lightbox reveals full `caption`, `tags`, and external post link | `EPIC-01`, `US-190`, `ADR-0003` |
| **Fixed numeric `TRY` price / stock counter / cart / login / private portal** | **Pruned everywhere** | **Pruned everywhere** | `Won't Have` (`ADR-0002`, `ADR-0003`, `brand-and-copy.md`) |
