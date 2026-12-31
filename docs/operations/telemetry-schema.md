# Zero-PII Telemetry & Log Schema (`pinarlik.com`)

Authoritative public schema for `pinarlik.com`'s server error logs and dual-mode first-party client event collector (`src/lib/analyticsService.ts`, `src/app/api/analytics/collect/route.ts`).

---

## 1. Dual-Mode Privacy Boundary

| Mode | Trigger Condition | Stored Fields | Browser Storage / Cookies | GA4 Custom Events |
| :--- | :--- | :--- | :---: | :---: |
| **`aggregate`** | Default / no consent / rejected | `(event_date, section_name, page_path, event_name, element_id, element_label)` → daily integer `+1` | **None** (`0` cookies, `0` `localStorage`/`sessionStorage`, `0` `flow_id`) | **Off** |
| **`consented`** | `pinarlik_cookie_consent === "granted"` | Same daily aggregate (unless `skip_aggregate: true`) **plus** `(flow_id, step_index, page_path, event_name, section_name, element_id, element_label, prev_event_name, prev_element_id, referrer_domain, device_class)` | Ephemeral per-tab `sessionStorage` (`pinarlik_analytics_flow_id`, `pinarlik_analytics_step_index`, `pinarlik_analytics_last_event`; cleared instantly on withdrawal) | **Mirrored** |

---

## 2. Allowed Event Taxonomy & Validation Limits (`POST /api/analytics/collect`)

- **Allowed `event_name` values (strict allowlist):**
  `page_view` | `button_click` | `cta_click` | `product_view` | `tab_switch` | `ceviziq_action` | `form_submitted`
- **Allowed `device_class` values (`consented` mode only):** `desktop` | `tablet` | `mobile`
- **Payload Caps & Filters (`src/lib/analyticsService.ts`):**
  - Maximum body size: **`2048 bytes`** (`413` on overflow)
  - `page_path`: max `160` chars; query strings and `#hashes` stripped before storage; private paths blocked (`null` → `204` skip)
  - `section_name`: max `64` chars (`home`, `urunler`, `hakkimizda`, `zaman-cizelgesi`, `galeri`, `ceviziq`, `iletisim`, `legal`, `other`)
  - `element_id` / `element_label`: max `80` chars; static labels only (phone/email patterns scrubbed in `PageViewTracker.tsx`)
  - `referrer_domain`: hostname only (max `100` chars) or `"direct"`
  - Origin allowlist enforced (`403` on foreign origin); crawler/bot UAs dropped without storing UA (`204`); zero-IP burst rate limiting (`300/min` aggregate bucket, `60/min` per `flow_id`)
  - Kill switch: `ANALYTICS_ENABLED=false` halts collector writes immediately with HTTP `204`

---

## 3. Strictly Prohibited Data (Zero-PII Guarantee)
Never emit or store any of the following in logs or telemetry events:
- Raw IP addresses or full User-Agent strings
- Customer names, phone numbers, email addresses, or message bodies (`contactService.ts` scrubs echoed email/phone from SMTP errors via `redactPiiFromErrorMessage()`)
- Query strings or form `<input>` / `<textarea>` values
- API tokens, SMTP credentials, or Supabase service keys

---

## 4. Verification
- Run `pnpm test` (`tests/analyticsService.test.ts` verifies path stripping, private-route blocking, origin allowlist, bot-UA filtering, `aggregate` vs. `consented` payload validation, zero-IP burst limiting, and summary aggregation).
- Date grouping uses `Europe/Istanbul` timezone.
