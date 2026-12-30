# Runbook 01: Health Smoke Checks & Rollback (`pinarlik.com`)

**Severity:** `SEV-1` (outage) / `Routine` (pre-promotion check) | **Owner:** Engineering Maintainer (`P-06`) | **Last Verified:** `Pending Live Staging Execution`

## 1. Symptoms / When to Use
- Pre-promotion verification on a new preview URL or post-cutover VPS check.
- Storefront pages return `5xx`, layout/CSS fails, security headers disappear, or a bad release reaches production.

## 2. Prerequisites & Safety
- Read-only checks require no credentials.
- Production rollback requires Vercel dashboard/CLI access or Git push rights on `master` (never store tokens in this file).
- **Customer impact:** Zero database/data-loss risk (stateless storefront). Direct callers can always use `0532 373 96 05` / WhatsApp while restoring.

## 3. Diagnosis (Read-Only First — Windows PowerShell 5.1)

Replace `https://www.pinarlik.com` with your `<preview-url>` when testing a preview deployment:

```powershell
# 1. Verify status, security headers, and absence of X-Powered-By
curl.exe -sI https://www.pinarlik.com/ | Select-String -Pattern 'HTTP/|strict-transport-security|content-security-policy|x-content-type-options|x-frame-options|x-powered-by'

# 2. Verify TR/UK privacy-region routing cookie (?region= override)
curl.exe -sI "https://www.pinarlik.com/?region=tr" | Select-String -Pattern 'set-cookie|pinarlik_region'
curl.exe -sI "https://www.pinarlik.com/?region=uk" | Select-String -Pattern 'set-cookie|pinarlik_region'

# 3. Verify Instagram API returns 200 with public cache header (no ?refresh bypass)
curl.exe -sI https://www.pinarlik.com/api/instagram | Select-String -Pattern 'HTTP/|cache-control'

# 4. Verify IndexNow POST fails closed without token (expect 401 or 503)
curl.exe -s -o NUL -w "INDEXNOW_NO_AUTH=%{http_code}\n" -X POST -H "Content-Type: application/json" -d "{}" https://www.pinarlik.com/api/indexnow

# 5. Verify contact honeypot absorbs silently (expect 200 without sending SMTP)
curl.exe -s -o NUL -w "CONTACT_HONEYPOT=%{http_code}\n" -X POST -H "Content-Type: application/json" -d '{"website":"bot-check"}' https://www.pinarlik.com/api/contact
```

## 4. Remediation / Rollback Steps
1. **Atomic Vercel Alias Rollback** *(fastest, zero rebuild)*:
   ```powershell
   vercel promote <previous-verified-deployment-url>
   ```
2. **Git Revert Rollback** *(reverts code cleanly in Git history)*:
   ```powershell
   git log -n 5 --oneline
   git revert <bad-commit-sha>; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; git push origin master
   ```
3. **Re-run Step 3** above to confirm HTTP `200` and intact security headers after recovery.

## 5. Escalation, Post-Incident Note & KCS v6 Update
- If unresolved within `15 minutes` `[ESTIMATE / ASSUMPTION — NOT SIMULATED]`, notify Farm Owner (`P-05`, `0532 373 96 05`) to direct urgent inquiries to phone/WhatsApp.
- Record root cause and preventive fix in [docs/project-log.md](../../project-log.md).
- **KCS v6 trigger:** If diagnosis uncovered a missing smoke check or confusing error, open a PR updating this runbook and [rollback-drill-log.md](../../deployment/rollback-drill-log.md).
