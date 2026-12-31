# Web Observability Specification (`pinarlik.com`)

Lean, zero-bloat observability specification for `pinarlik.com` (no premature Prometheus, Grafana, or paid APM stack).

---

## 1. Performance & Core Web Vitals (CWV)

| Metric | Target Budget | Last Measured Local CI (`docs/testing/`) | Live Field RUM (`p75`) |
| :--- | :---: | :---: | :---: |
| **LCP** (Largest Contentful Paint) | `<= 2.5 s` | **`928 ms`** (`/`) | `Not Measured Locally` |
| **CLS** (Cumulative Layout Shift) | `<= 0.1` | **`0`** (`/`) | `Not Measured Locally` |
| **INP** (Interaction to Next Paint) | `<= 200 ms` | `Not Measured Locally` | `Not Measured Locally` |
| **Accessibility (`@axe-core/playwright`)** | `0` critical / `0` serious | **`0` critical / `0` serious** (`4` routes) | `N/A — lab check` |

Re-run local checks via `pnpm run test:lighthouse` and `pnpm run test:all`.

---

## 2. Structured Non-PII Server Logs

All server-side errors write concise, PII-free structured tags to stdout/stderr (captured transiently by Vercel runtime logs or future VPS journald/reverse-proxy logs):

| Log Prefix | Source Module | Logged Context | Prohibited Fields |
| :--- | :--- | :--- | :--- |
| `[contact]` | `src/lib/contactService.ts` | Status (`503` unconfigured / delivery failure) + `redactPiiFromErrorMessage(err)` | Customer `fullName`, `phone`, `email`, `message`, `SMTP_PASS` |
| `[instagram]` | `src/lib/instagramService.ts` | `error.message` only (falls back to curated `INSTAGRAM_POSTS`) | `INSTAGRAM_ACCESS_TOKEN`, full response bodies |
| `IndexNow submission error:` | `src/app/api/indexnow/route.ts` | `error.message` only | `INDEXNOW_ADMIN_TOKEN`, raw exception stacks |

---

## 3. Read-Only Synthetic Health Probes

Run read-only probes from Windows PowerShell 5.1 (no credentials required):

```powershell
# Canonical storefront status & security headers (expect 200, HSTS, CSP, NO X-Powered-By)
curl.exe -sI https://www.pinarlik.com/ | Select-String -Pattern 'HTTP/|strict-transport-security|content-security-policy|x-powered-by'

# Secondary core routes (expect 200)
foreach ($p in '/urunler','/CevizIQ','/iletisim','/gizlilik-politikasi','/privacy-policy') {
  curl.exe -s -o NUL -w "$p=%{http_code}\n" "https://www.pinarlik.com$p"
}

# Instagram API (expect 200 + public cache header)
curl.exe -sI https://www.pinarlik.com/api/instagram | Select-String -Pattern 'HTTP/|cache-control'

# IndexNow fail-closed check (expect 401 or 503)
curl.exe -s -o NUL -w "INDEXNOW_UNAUTH=%{http_code}\n" -X POST -H "Content-Type: application/json" -d "{}" https://www.pinarlik.com/api/indexnow
```

---

## 4. Future VPS Access-Log Hardening
When migrating from Vercel Hobby dev/testing to a commercial VPS, apply `/24` IPv4 / `/48` IPv6 IP masking, `7`-day rolling retention, and forwarding/country header stripping documented in [vps-reverse-proxy-guide.md](../security/vps-reverse-proxy-guide.md) *(flag final retention window for human legal verification)*.

---

## 5. Minimal Conversion KPIs (Replaces Heavy BI Warehouse)
`pinarlik.com` tracks business health without a checkout DB or BI warehouse using four simple signals:
1. **Direct Order Intent:** Aggregate clicks on `tel:05323739605` and WhatsApp CTAs (`telemetry-schema.md`).
2. **Written Enquiries & Waitlist:** Confirmed `POST /api/contact` deliveries arriving at `bilgi@pinarlik.com` (and `form_submitted` aggregate counts).
3. **Search & AI Discovery:** Google Search Console indexed pages / rich-result errors and `postbuild` IndexNow (`scripts/submit-indexnow.mjs`).
4. **Live Gallery Health:** `GET /api/instagram` returning `"source": "live"` vs. `"fallback"`.
