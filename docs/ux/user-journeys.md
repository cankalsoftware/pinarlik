# End-to-End User Journeys (`pinarlik.com`)

> **Last Verified**: 2026-12-19  
> **Paired Personas**: [docs/personas/README.md](../personas/README.md) (`P-01`–`P-08`)  
> **Heuristics Key**: Nielsen's 10 Usability Heuristics (`H1` Visibility of system status, `H2` Match between system & real world, `H3` User control & freedom, `H4` Consistency & standards, `H5` Error prevention, `H6` Recognition rather than recall, `H7` Flexibility & efficiency, `H8` Aesthetic & minimalist design, `H9` Help users recognize/recover from errors, `H10` Help & documentation).

---

## Journey 1 — Retail Direct Buyer Seasonal Discovery & Phone/WhatsApp Order (`P-01`, `P-04`)
- **Goal**: Confirm harvest authenticity (Denizli / Tavas `Chetner` walnuts, sun-dried plums, raw honey) and order directly with minimal steps.
- **Traced Scope**: `EPIC-01`, `EPIC-03` (`US-101`, `US-102`, `US-103`, `US-301`), `ADR-0002`.

| Step | Touchpoint / Component | User Action | Emotional State & Friction Point | Nielsen Heuristic | Shipped Mitigation / Guardrail |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `/` `Navbar` + `HeroCarousel` | Lands on homepage; checks 2026 season bar and natural farm identity | Curious; skeptical of resellers/imported goods | `H2` Real-world match | Farmer-friendly Turkish copy, zero technical jargon or English parenthetical translations (`brand-and-copy.md`). |
| 2 | `/urunler` `ProductsCatalogClient` | Filters by category pill (`ceviz`, `kuru-meyve`, `bal`, `mevsimlik`, `koy-urunleri`) | Focused; overwhelmed if all details crowd cards | `H8` Minimalist design, `H6` Recognition | Category pills + concise card summaries; full storage/harvest/packaging details deferred to modal. |
| 3 | `ProductDetailModal` | Clicks *"Detaylı Ürün Bilgisi & Özellikler"* to inspect `features`, `harvestTime`, `packagingTypes`, `storageTips` | Reassured; wants easy exit on mobile/keyboard | `H3` Control & freedom | Backdrop click, visible close button (`aria-label="Kapat"`), `Escape` key handler, and body scroll lock. |
| 4 | Card / Modal / `FloatingCallBar` | Taps `tel:05323739605` or pre-filled WhatsApp CTA (`buildWhatsAppUrl`) | Ready to buy; friction if forced to register/cart | `H7` Efficiency | Single-source `SITE_CONTACT` (`src/data/site.ts`), pre-filled product name in WhatsApp message, persistent mobile bar (`<= 768px`). |

---

## Journey 2 — Wholesale Buyer Bulk Quote Inquiry & Fail-Closed SMTP Recovery (`P-02`, `P-05`, `P-08`)
- **Goal**: Request sack/case seasonal pricing (`5 Kg`, `10 Kg`, `25 Kg`) reliably without silent lost leads or spam noise.
- **Traced Scope**: `EPIC-03`, `EPIC-05` (`US-301`, `US-302`, `US-501`–`503`), `ADR-0001`, `ADR-0003`.

| Step | Touchpoint / Component | User Action | Emotional State & Friction Point | Nielsen Heuristic | Shipped Mitigation / Guardrail |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `/iletisim` `ContactForm` | Selects product interest (`PRODUCTS` + bulk inquiry options) and enters `fullName`, `phone`, optional `email`, `message` | Pragmatic; annoyed if bulk option is hidden | `H6` Recognition | Dropdown auto-populated from `src/data/products.ts` + `CONTACT_EXTRA_INQUIRY_OPTIONS`. |
| 2 | `ContactForm` Submit (`loading`) | Submits form with hidden off-screen `website` honeypot and `formLoadedAt` timestamp | Anticipating feedback; worries about double-send | `H1` Visibility of status | Disabled submit state with spinner (`Loader2`) while awaiting `POST /api/contact`. |
| 3 | `src/proxy.ts` + `contactService.ts` | Request passes rate limit (`<= 5/10m`), timing (`>= 2000ms`), honeypot, HTML/CR-LF escape checks | Protected (`P-08` bots blocked cleanly) | `H5` Error prevention | Rate limit returns `429` + `Retry-After`; bot honeypot silently absorbed (`200`, zero SMTP/PII logs); `<2000ms` returns `400`. |
| 4a | SMTP Configured (`HTTP 200`) | Receives green confirmation card + *"Yeni Mesaj Gönder"* reset option | Confident inquiry reached `bilgi@pinarlik.com` | `H1` Status, `H3` Freedom | Form resets cleanly with fresh `formLoadedAtRef.current = Date.now()`. |
| 4b | SMTP Unset / Error (`HTTP 503` / `500`) | Receives red alert banner with direct call number `0532 373 96 05` | Temporarily blocked; **never** misled by fake success | `H9` Recover from errors | Strict fail-closed `503` prevents silent customer lead drops (`ADR-0003`). |

---

## Journey 3 — CevizIQ Prospective Grower Showcase Evaluation & Pre-Launch Waitlist (`P-03`, `P-04`)
- **Goal**: Decide whether CevizIQ fits their orchard experience and walnut cultivar (`Chandler`, `Hartley`, `Tulare`, `Serr`), then join the Google Play launch notification list.
- **Traced Scope**: `EPIC-02` (`US-201`, `US-202`, `US-205`, `US-290`), `ADR-0001`–`0003`.

| Step | Touchpoint / Component | User Action | Emotional State & Friction Point | Nielsen Heuristic | Shipped Mitigation / Guardrail |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `src/proxy.ts` -> `/CevizIQ` | Visits `/ceviziq`, `/walnutiq`, or `/CevizIQ` | Curious; dislikes 404 on lowercase links | `H4` Consistency | `src/proxy.ts` issues `308` permanent redirect to canonical `/CevizIQ` (`ADR-0001`). |
| 2 | `CevizIQWaitlistModal` (auto after `900ms` once/session) | Sees clear *"Geliştirme Aşamasında"* notice and Google Play email signup | Informed; avoids frustration of hunting a missing store link | `H1` Visibility, `H5` Prevention | `sessionStorage` key `ceviziq_waitlist_seen` ensures modal auto-opens only once per session; `Escape`/close always works. |
| 3 | `CevizIQShowcase` & `#kimler-icin` FAQ | Switches app screen tabs (`Bahçe Özeti`, `Yapay Zeka Taç Sayımı`, etc.) and reads grower personas & cultivar FAQ | Evaluative; fears complex tech or mandatory sensors | `H2` Real-world match, `H10` Help | Plain Turkish explanations (`Yapay Zeka`, never `YZ`); clarifies optional sensor usage and offline readiness. |
| 4 | `CevizIQWaitlistButton` -> `POST /api/contact` | Re-opens waitlist modal on demand and submits `submissionType: "ceviziq-waitlist"` + `email` | Hopeful for launch notification | `H3` Freedom, `H9` Recovery | Reuses the exact hardened `contactService.ts` validation, honeypot, timing, and `503` fallback pipeline. |

---

## Journey 4 — Live Instagram Harvest Sync & Curated Fallback (`P-01`, `P-05`)
- **Goal**: Browse fresh orchard photos with zero broken images even when Meta tokens expire or hit API limits.
- **Traced Scope**: `EPIC-01` (`US-103`, `US-190`), `ADR-0003`.

| Step | Touchpoint / Component | User Action | Emotional State & Friction Point | Nielsen Heuristic | Shipped Mitigation / Guardrail |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `/` `InstagramFeed` or `/galeri` `GalleryClient` | Views initial grid rendered immediately with curated `INSTAGRAM_POSTS` | Engaged; hates blank loading skeletons | `H1` Visibility | Zero blank flash; SSR-safe curated posts initialize state immediately (`useInstagramFeed.ts`). |
| 2 | `GET /api/instagram` (`?refresh=1` on button click) | Clicks *"Yenile"* to pull latest Meta Graph API v22.0 posts | Expects fresh harvest proof without hanging | `H7` Efficiency, `H1` Status | `15m` server cache TTL + `60s` refresh cooldown; `Authorization: Bearer` header only (`ADR-0003`). |
| 3 | Live (`source: "live"`) or Fallback (`source: "fallback"`) | Browses image cards; `VIDEO` items render safe `thumbnail_url` | Confident; never sees broken `.mp4` `<Image>` errors | `H5` Prevention | Non-HTTPS or missing-thumbnail items dropped; API failure gracefully serves HTTP `200` curated posts. |
| 4 | Card Click / `Enter` or `Space` | Opens post lightbox modal to read full caption and jump to `@pinarlik_dogal_gida_urunleri` | Inspired to follow or call `0532 373 96 05` | `H3` Freedom, `H4` Consistency | Focusable cards (`role="button" tabIndex={0}`) with `Escape` close and external `rel="noopener noreferrer"`. |
