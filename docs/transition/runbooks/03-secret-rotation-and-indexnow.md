# Runbook 03: Secret Rotation & IndexNow Verification (`pinarlik.com`)

**Severity:** `Routine` (scheduled rotation) / `SEV-1` (suspected leak) | **Owner:** Engineering Maintainer (`P-06`) | **Last Verified:** `2026-12-30`

## 1. Symptoms / When to Use
- Scheduled credential rotation or suspected exposure of `SMTP_PASS`, `INDEXNOW_ADMIN_TOKEN`, or `INSTAGRAM_ACCESS_TOKEN`.
- Search engine indexing updates fail after deploying new or renamed public pages.

## 2. Prerequisites & Safety
- **Zero secrets in Git or chat:** Work solely inside your mail/Meta/hosting dashboards and local gitignored `.env.local`.
- **Database Backup / Restore:** `N/A — stateless storefront with zero persistent website database.` (Ensure recipient mailbox backups are managed separately by the mail provider.)

## 3. Secret Rotation Steps (Key Names Only)

| Env Var Name | Where to Regenerate | Update Targets | Verification Check |
| :--- | :--- | :--- | :--- |
| `SMTP_PASS` | Mail hosting control panel | Hosting env vars + local `.env.local` → redeploy | Send 1 controlled test message via `/iletisim` and confirm receipt |
| `INDEXNOW_ADMIN_TOKEN` | Generate new long random secret locally (never print in logs) | Hosting env vars + local `.env.local` → redeploy | Verify unauthenticated `POST /api/indexnow` returns `401` and authenticated call returns `200` |
| `INSTAGRAM_ACCESS_TOKEN` | Meta Business Settings → System Users ([instagram_link_setup.md](../../instagram_link_setup.md)) | Hosting env vars + local `.env.local` → redeploy | Confirm `GET /api/instagram` returns `"source": "live"` |

*(If a secret was ever committed to Git, rotate it **immediately**, treat the old value as permanently compromised, and record the incident in `docs/project-log.md`.)*

## 4. IndexNow Verification

```powershell
# Safe dry-run verifying all canonical URLs without external network POST
pnpm run indexnow:dry-run
```

Automatic submission runs in `postbuild` (`scripts/submit-indexnow.mjs`) only when `VERCEL_ENV=production` or `INDEXNOW_AUTO_SUBMIT=true` is set. For manual submission after an emergency content change, send `POST /api/indexnow` with header `x-indexnow-token: <value-from-secret-manager>` (or `Authorization: Bearer ...`) — never hardcode the token in shell history committed to scripts.

## 5. Escalation, Post-Incident Note & KCS v6 Update
- On suspected secret leak, notify Farm Owner (`P-05`) and revoke the old credential immediately before investigating scope.
- Log the rotation date (never the value) in [docs/project-log.md](../../project-log.md).
- **KCS v6 trigger:** If a new server-only env var is added to `.env.example`, add a row to the table in Section 3 in the same PR.
