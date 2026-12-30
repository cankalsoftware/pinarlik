# Preview Smoke-Check & Rollback Drill Log (`pinarlik.com`)

> **Tier 2 Lightweight Runbook**: Right-sized for a stateless Next.js 16 storefront with API routes (`/api/contact`, `/api/indexnow`, `/api/instagram`) and zero database, ML runtime, or mobile binary.

---

## 1. Read-Only Preview Smoke-Check Checklist (Pre-Promotion)

Run against the unique preview deployment URL (`<preview-url>`) via Browser Subagent or read-only HTTP checks **before** promoting to production:

1. **Zero Console Errors**: Load `/`, `/urunler`, `/CevizIQ`, `/iletisim`, `/gizlilik-politikasi`, and `/privacy-policy` with zero browser console/runtime errors.
2. **Cookie & Privacy Continuity (`KVKK` / `UK GDPR` & `PECR`)**: Confirm zero non-essential analytics/ad cookies are set before consent; verify `?region=tr` shows Turkish KVKK notice (`/gizlilik-politikasi`) and `?region=uk` shows English UK GDPR/PECR notice (`/privacy-policy`).
3. **Security Headers**: Confirm `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, and **no** `X-Powered-By` header.
4. **Public API Boundaries**: Confirm `GET /api/instagram` returns `200` with `Cache-Control: public, s-maxage=300, stale-while-revalidate=900`, `POST /api/indexnow` without token returns `401` (or `503` if unset), and `POST /api/contact` with populated `website` honeypot returns `200` silently without SMTP send.

---

## 2. Executable Rollback Procedures (Exact Order)

1. **Feature-Flag Kill Switch**: `N/A — no runtime cloud-sync or billing feature flags shipped` (optional AdSense is disabled unless `NEXT_PUBLIC_ADSENSE_PUB_ID` is set in hosting env vars).
2. **Atomic Production Rollback (Vercel)**:
   ```powershell
   # Promote the previous verified immutable deployment URL/ID back to production alias
   vercel promote <previous-verified-deployment-url>
   ```
   *(Or via Git revert if rolling back repository code directly:)*
   ```powershell
   git revert <commit-sha>; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; git push origin master
   ```
3. **Database Migration Safety**: `N/A — stateless storefront with zero website database or schema migrations.`
4. **Mobile Release Halt**: `N/A — web-only repository (/CevizIQ is a showcase page; no mobile binary ships here).`

---

## 3. Drill Execution Log

| Date | Environment / Preview URL | Drill Performed | Observed Result | Verified By |
| :--- | :--- | :--- | :--- | :--- |
| `TBD` | `<preview-url>` | Read-only Browser Subagent smoke check + `vercel promote` rollback rehearsal | **Pending Live Staging Execution** *(not yet rehearsed against a live preview URL)* | Owner (HITL Gate) |
