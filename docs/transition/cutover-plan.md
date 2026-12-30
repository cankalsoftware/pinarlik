# Cutover & Early-Life Support (ELS) / Hypercare Plan (`pinarlik.com`)

**Routine Web Release Strategy:** **Phased / Preview-Verified Atomic Cutover** (validate on unique preview URL → promote atomically via Vercel native Git integration / `vercel promote`).  
**Planned Hosting Migration Strategy (Vercel Hobby → Commercial VPS):** **Parallel Run** (stand up VPS with [vps-reverse-proxy-guide.md](../security/vps-reverse-proxy-guide.md) side by side, verify all checks before DNS switch, keep Vercel warm for rapid DNS/alias fallback).  
**Freeze Window (Commercial Migration):** `TBD — coordinate low-traffic weekday morning (TR/UK)` `[ESTIMATE / ASSUMPTION — NOT SIMULATED]`  
**Rollback Owner:** Engineering Maintainer (`P-06`)

---

## 1. Pre-Cutover Checks
- [ ] ORR / PRR reviewed and signed off ([orr-checklist.md](./orr-checklist.md)).
- [ ] Last-known-good commit SHA (`master`) and verified Vercel deployment URL recorded.
- [ ] Database backup / snapshot: `N/A — stateless storefront with zero website database`.
- [ ] Required server environment variable **names** populated in target secret manager (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL`, `INDEXNOW_KEY`, `INDEXNOW_ADMIN_TOKEN`, `INSTAGRAM_ACCESS_TOKEN`, optional `INSTAGRAM_ACCOUNT_ID` — **never copy values into Git**).
- [ ] Farm Owner (`P-05`) notified in plain Turkish of expected window, phone/WhatsApp fallback (`0532 373 96 05`), and post-switch check.

---

## 2. Cutover Sequence (Planned Vercel → Commercial VPS Migration)

| Step | Action / Exact Verification | Expected Signal | Owner | Status |
| :---: | :--- | :--- | :--- | :---: |
| 1 | Stand up VPS container/Node process bound strictly to `127.0.0.1:3000` behind Nginx or Caddy ([vps-reverse-proxy-guide.md](../security/vps-reverse-proxy-guide.md)) | `curl.exe -sI http://127.0.0.1:3000/` returns `200` | `P-06` | `Pending` |
| 2 | Run spoofed-header tests (`X-Vercel-IP-Country: GB`, rotating `X-Forwarded-For`) against staging VPS | Region cookie not spoofed; 6th rapid `POST /api/contact` returns `429` | `P-06` | `Pending` |
| 3 | Run read-only smoke checks ([01-health-smoke-and-rollback.md](./runbooks/01-health-smoke-and-rollback.md)) | All 9 canonical routes `200`, headers intact, `/api/instagram` cached `200` | `P-06` | `Pending` |
| 4 | Lower DNS TTL ahead of switch, point `www.pinarlik.com` & apex `308` to VPS, and verify TLS | HTTPS certificate valid, apex `pinarlik.com` returns `308` to `www.pinarlik.com` | `P-06` | `Pending` |
| 5 | Submit updated sitemap via `pnpm run indexnow:dry-run` (then production `postbuild` / `POST /api/indexnow`) and test one real contact inquiry delivery to `bilgi@pinarlik.com` | Test email arrives; zero PII in server logs | `P-05` / `P-06` | `Pending` |

---

## 3. Measurable Back-Out Triggers
Abort and execute rollback immediately ([01-health-smoke-and-rollback.md](./runbooks/01-health-smoke-and-rollback.md)) if any of the following occurs:
- Homepage `/`, `/urunler`, `/CevizIQ`, or `/iletisim` returns HTTP `5xx` or fails to render.
- `POST /api/contact` fails with `503` (missing SMTP config) or `500` (TLS/auth error) for legitimate submissions.
- Security headers (`Strict-Transport-Security`, `Content-Security-Policy`) disappear or `X-Powered-By` reappears.
- Non-essential analytics/ad cookies fire prior to consent in TR (`KVKK`) or UK (`UK GDPR & PECR`) checks.
- Spoofed `X-Forwarded-For` or `X-Vercel-IP-Country` headers bypass reverse-proxy stripping on VPS.

---

## 4. Legacy Retirement Rules
- Keep legacy case/route redirects in `src/proxy.ts` (`/ceviziq` & `/walnutiq` → `308 /CevizIQ`) permanently so shared links and bookmarks never `404`.
- Retire the Vercel Hobby deployment **only after** the VPS passes its ELS / Hypercare exit criteria and DNS rollback window has closed.
- Archive obsolete preview/test credentials after cutover completion (rotate keys per [03-secret-rotation-and-indexnow.md](./runbooks/03-secret-rotation-and-indexnow.md)).

---

## 5. Early-Life Support (ELS) / Hypercare Window & Exit Criteria
- **Duration:** `1–2 weeks` post-cutover `[ESTIMATE / ASSUMPTION — NOT SIMULATED]`
- **Elevated Monitoring:** Daily check of `POST /api/contact` delivery (`bilgi@pinarlik.com`), `/api/instagram` `"source": "live"`, reverse-proxy error logs (IP-masked), and Google Search Console crawl errors.
- **Exit Criteria:** Zero severity-1/2 incidents, verified email inquiry receipt, clean security headers, and written sign-off from Farm Owner (`P-05`).
