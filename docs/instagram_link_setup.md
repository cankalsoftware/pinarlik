# Instagram Live Feed Setup Blueprint (`Meta Graph API + Next.js`)

> **Purpose**: Reusable, zero-secret reference guide explaining how to connect an official Instagram Business/Creator account to a Next.js App Router website (`pinarlik.com` and future websites) without fragile HTML scraping.

---

## 1. Prerequisites

1. **Instagram Professional Account (Free)**:  
   In the Instagram mobile app (*Settings -> Account type and tools -> Switch to professional account*), set the account to **Business** or **Creator**. Personal Instagram accounts are blocked by Meta's API.
2. **Meta Developer Account & Business Portfolio**:  
   Sign in at `https://developers.facebook.com/` and ensure your Meta Business Portfolio (`https://business.facebook.com/`) owns your Meta App and links to the Instagram Professional account.

---

## 2. Meta for Developers App Setup

1. Open `https://developers.facebook.com/apps/` -> click **Create App**.
2. Enter your App Name and contact email -> click **Next**.
3. On **Use cases**:
   - Choose **"Manage messaging & content on Instagram"** (or scroll down to **"Other" -> App Type: "Business"** if Instagram is not listed directly).
   - **Do NOT choose** *"Embed Facebook, Instagram to other webpages"* (that is oEmbed for single hardcoded post URLs, not a dynamic feed).
4. Inside the App Dashboard, open **Use cases -> Customize** for Instagram, then select **API setup with Unified login** (recommended, supports permanent System-User tokens) or **Instagram API with Instagram login**.

### Configuration Fields
- **Redirect URL**: Your live website origin (for example, `https://www.pinarlik.com/`).
- **Access Token Type**: **System-user access token (SUAT)** with **Expiration: Never** (avoids 60-day manual renewals).
- **Business Assets**: **Instagram account (required)**.
- **Permissions**: Only **`instagram_basic`** is required for reading your own posts. *(If Meta UI pre-selects `instagram_business_basic` instead under Instagram Login, keep that read scope.)*

---

## 3. Add Instagram Tester & Accept Invite

1. In your Meta App -> **App roles -> Roles** (or **Add people to your app**), scroll to **Instagram Tester**.
2. Add your Instagram handle (e.g., `pinarlik_dogal_gida_urunleri`).
3. Log in to Instagram as that account -> open `https://www.instagram.com/accounts/manage_access/` -> **Tester Invites** -> click **Accept**.

---

## 4. What You Can Skip for Own-Account Website Feeds

When the Meta checklist shows optional steps **3** and **4** for your own business website feed:

| Meta Setup Step | Needed to Display Your Own Feed? | Why |
| :--- | :--- | :--- |
| **3. Configure webhooks** *(Callback URL & verify token)* | **No — leave OFF** | Webhooks push real-time events (DMs, comments, mentions) to a listener endpoint. Your website fetches posts on demand / on a 15-minute server cache. |
| **4. Complete App Review** *(Advanced Access)* | **No — skip** | App Review is only required if external third-party users log into your app to display *their* Instagram accounts. Fetching **your own** Business Portfolio / Tester Instagram account works immediately with **Standard Access**. |

---

## 5. Generate a Permanent System-User Access Token (`EAA...`)

1. Open `https://business.facebook.com/settings/system-users`.
2. Click **Add** to create a System User (e.g. `website-instagram-reader`, role **Employee** or **Admin**).
3. Click **Assign assets**:
   - Select your **Meta App** (Full control).
   - Select your **Instagram account** (View / Content permissions).
   - Click **Save changes**.
4. Click **Generate token**:
   - Choose your App -> **Expiration: Never** -> tick **`instagram_basic`** (only needed permission) -> click **Generate token**.
   - Copy the generated token (`EAA...`) immediately.

---

## 6. Configure Environment Variables (Server-Only)

Never prefix access tokens with `NEXT_PUBLIC_` — keep them strictly server-side in `.env.local` (gitignored) and your hosting provider (Vercel -> *Project Settings -> Environment Variables*):

```env
# Public profile link/handle (safe for browser)
NEXT_PUBLIC_INSTAGRAM_HANDLE=pinarlik_dogal_gida_urunleri

# Secret server token (NEVER expose in client code or Git)
INSTAGRAM_ACCESS_TOKEN=your_instagram_graph_access_token_here

# Optional numeric IG Business Account ID override (e.g., 1784...)
# INSTAGRAM_ACCOUNT_ID=17841400000000000
```

---

## 7. Next.js Integration Pattern (Implemented in `pinarlik.com`)

1. **Service Layer (`src/lib/instagramService.ts`)**:
   - Sends tokens strictly via `Authorization: Bearer <token>` HTTP headers (never in URL query strings, never printed in logs).
   - Supports both **`EAA...`** System-User / Graph API tokens (resolves ID via `INSTAGRAM_ACCOUNT_ID`, `GET /v22.0/me/accounts`, or Unified Login `GET /v22.0/me/assigned_instagram_accounts`, then fetches `/{id}/media`) and **`IG...`** Instagram Login tokens (`graph.instagram.com/v22.0/me/media`).
   - Maps `VIDEO` posts strictly to `thumbnail_url` so Next.js `<Image>` never attempts to load an `.mp4` URL.
   - Uses a strict 15-minute server cache (`INSTAGRAM_CACHE_TTL_MS`), a 60-second failure backoff (`INSTAGRAM_FAILURE_BACKOFF_MS`) on cold-start or upstream errors, `10s` `AbortSignal.timeout`, and automatic fallback to static `INSTAGRAM_POSTS` (`source: "fallback"`) if unconfigured or Meta is unreachable.
2. **Thin API Controller (`src/app/api/instagram/route.ts`)**:
   - Delegates `GET /api/instagram` directly to `getInstagramFeed()` with `Cache-Control: public, s-maxage=300, stale-while-revalidate=900` (no `?refresh=1` bypass).
3. **Next.js Image & CSP Allowlist (`next.config.ts`)**:
   - Allow `https://*.cdninstagram.com`, `https://*.fbcdn.net`, `https://*.instagram.com`, and `https://instagram.com` in both `CONTENT_SECURITY_POLICY` `img-src` and `images.remotePatterns`.

---

## 8. Verification & Troubleshooting

### Quick Verification
1. Start local dev server (`pnpm dev`) and open `http://localhost:3000/api/instagram`.
2. Confirm `"success": true`, `"source": "live"`, and `"posts"` contains your live Instagram posts.
3. Open `http://localhost:3000/galeri` and check the homepage Instagram section to verify images load cleanly without CSP console errors.

### Common Issues

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| `"source": "fallback"` despite setting `INSTAGRAM_ACCESS_TOKEN` | Token missing in active runtime env, or Meta Business Portfolio didn't assign the IG asset | Check `https://business.facebook.com/settings/system-users` -> **Assign assets** -> ensure both the **App** and **Instagram account** are assigned, or set `INSTAGRAM_ACCOUNT_ID` directly in env vars. |
| Broken image thumbnail with CSP console warning | Meta returned media hosted on `scontent-*.fbcdn.net` | Ensure both `https://*.cdninstagram.com` and `https://*.fbcdn.net` are in `next.config.ts` `img-src` and `images.remotePatterns`. |
| Video/Reel post missing from feed | Post is `VIDEO` without a generated `thumbnail_url` | Expected safety behavior — `<Image>` skips items without a valid HTTPS image thumbnail. |
