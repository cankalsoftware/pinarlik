# Runbook 02: Contact SMTP & Instagram Feed Triage (`pinarlik.com`)

**Severity:** `SEV-2` (contact form outage) / `Low` (Instagram fallback) | **Owner:** Engineering Maintainer (`P-06`) & Farm Owner (`P-05`) | **Last Verified:** `2026-12-30` *(procedures aligned with `contactService.ts` & `instagramService.ts`; live outage drill pending)*

## 1. Symptoms / When to Use
- **Contact Form / CevizIQ Waitlist (`POST /api/contact`)**: Visitors report *"Mesajınız şu anda iletilemedi. Lütfen 0532 373 96 05 numarasından doğrudan arayınız."* or server logs show `[contact] SMTP is not configured` (`503`) / `[contact] Mail delivery failed` (`500`).
- **Instagram Feed (`GET /api/instagram`)**: Feed serves static farm photos (`"source": "fallback"`) instead of live posts (`"source": "live"`), or logs show `[instagram] Live feed fetch failed:`.

## 2. Prerequisites & Safety
- Hosting environment-variable access (Vercel *Project Settings → Environment Variables* or VPS secret manager) — **never print or paste secret values into logs or Git**.
- **Customer impact:** Contact form shows direct phone fallback (`0532 373 96 05`); Instagram automatically degrades to curated `INSTAGRAM_POSTS` with HTTP `200` (zero broken images or page crash).

## 3. Diagnosis (Read-Only First)

```powershell
# Check Instagram API source ("live" vs "fallback") without leaking tokens
curl.exe -s https://www.pinarlik.com/api/instagram | node -e "const d = JSON.parse(require('fs').readFileSync(0,'utf8')); console.log({ source: d.source, count: d.posts?.length, lastUpdated: d.lastUpdated });"

# Run local service unit tests (SMTP validation/redaction & Instagram cache/backoff)
pnpm test
```

Check hosting logs for redacted non-PII tags only:
- `[contact] SMTP is not configured` → one of `SMTP_HOST`, `SMTP_USER`, or `SMTP_PASS` is missing or still a placeholder.
- `[contact] Mail delivery failed:` → check port/TLS mode (`465` uses implicit SSL/TLS; `587` enforces `requireTLS: true` STARTTLS; `tls: { rejectUnauthorized: true }` is permanently locked with no env bypass).
- `[instagram] Live feed fetch failed:` → expired/revoked Meta token, missing `instagram_basic` scope, or transient Meta timeout (`60s` failure backoff prevents upstream flooding).

## 4. Remediation Steps

### A. `POST /api/contact` SMTP Recovery
1. Verify all env var **names** are configured in Production & Preview: `SMTP_HOST`, `SMTP_PORT` (`465` recommended for SSL, or `587` for STARTTLS), `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL`.
2. Verify SMTP mailbox credentials work and TLS certificate matches `SMTP_HOST` (do **not** attempt to disable certificate verification).
3. Redeploy if env vars changed (Next.js reads updated values on new deployment / restart).
4. Submit one controlled test inquiry via `/iletisim` and verify arrival at `CONTACT_RECEIVER_EMAIL`.

### B. `GET /api/instagram` Live Feed Recovery
1. Follow [docs/instagram_link_setup.md](../../instagram_link_setup.md) to verify `INSTAGRAM_ACCESS_TOKEN` (`EAA...` permanent System-User token or `IG...` token) and optional numeric `INSTAGRAM_ACCOUNT_ID` (`1784...`).
2. Update `INSTAGRAM_ACCESS_TOKEN` (and `INSTAGRAM_ACCOUNT_ID` if needed) in hosting env vars and redeploy.
3. Wait past the `60s` failure backoff (or `15m` cache TTL if a prior live fetch was cached) and re-run the `curl.exe` check in Section 3 confirming `"source": "live"`.

## 5. Escalation, Post-Incident Note & KCS v6 Update
- If SMTP stays down > `30 minutes` `[ESTIMATE / ASSUMPTION — NOT SIMULATED]`, contact the mail-hosting provider with timestamp and SMTP error class (never share `SMTP_PASS`).
- Log resolution in [docs/project-log.md](../../project-log.md).
- **KCS v6 trigger:** Update [docs/instagram_link_setup.md](../../instagram_link_setup.md) or this runbook if Meta changes Graph API scopes or fields.
