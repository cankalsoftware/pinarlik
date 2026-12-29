# Licence & IP Register (`pinarlik.com`)

Engineering risk-screening ledger tracking non-permissive, weak-copyleft, attribution, asset, and platform licensing decisions verified from real manifests and `pnpm licenses list` output (`2026-12-28`: `65` runtime + `592` dev/build packages).

> **Disclaimer**: Engineering risk screening only — **not** formal legal advice. Never cite legal statutes, regulatory dates, or fine ceilings from memory; flag borderline licensing, IP, or regulatory questions for qualified human legal/ICO verification.

---

## 1. Restricted / Strong Copyleft / Source-Available Watchlist (`AGPL-3.0`, `GPL-*`, `SSPL`, `BSL`, `UNLICENSED`)

- **Current Count**: **`0` packages** (`None` detected across `65` runtime and `592` dev/build dependencies).
- **Mandatory Gate** *(enforced via `AGENTS.md`)*: **NEVER** add or upgrade any dependency carrying `AGPL-3.0`, `GPL-*`, `SSPL`, or `BSL` licences without first recording an approved human decision in this file (or `docs/project-log.md`).

---

## 2. Tracked Conditional / Weak-Copyleft / Attribution & Platform Decisions

| Package / Asset / Platform | Scope | Verified Licence / Terms | Decision | Conditions & Compliance Notes |
| :--- | :--- | :--- | :--- | :--- |
| **`@img/sharp-win32-x64@0.35.5`** *(and Linux equivalent `@img/sharp-linux-*`)* | Runtime *(optional peer of `next`)* | `Apache-2.0 AND LGPL-3.0-or-later` | **Approved** | Used unmodified via dynamic linkage through `next/image`. Do not statically modify/re-link `libvips`. Include upstream `NOTICE`/`LGPL` attribution only if redistributing binary/container artifacts. |
| **`caniuse-lite@1.0.30001814`** | Runtime & Dev *(via `browserslist`)* | `CC-BY-4.0` | **Approved** | Attribution license. Preserve credit notice if redistributing bundled build artifacts. |
| **`@axe-core/playwright@4.14.1`**, **`axe-core@4.13.0, 4.14.1`** | Dev / Test only | `MPL-2.0` | **Approved** | File-level weak copyleft. Kept strictly in `devDependencies`; verified `0` imports in `src/` and absent from `--prod`. |
| **Google Fonts (`Playfair Display`, `Plus Jakarta Sans`)** | Runtime Asset (`next/font/google`) | `OFL-1.1` | **Approved** | Self-hosted via `next/font/google`; commercial web embedding permitted; do not resell standalone font files. |
| **Vercel Hosting Tier** | Hosting Platform | Commercial ToS on Free/Hobby tier | **Migration Planned** | Early dev/testing only; near-future migration to a self-managed commercial VPS logged in `docs/project-log.md` before commercial rollout. |
| **Google Analytics (GA4), Google AdSense *(opt-in/inactive)* & Meta Instagram Graph API** | External Services | Proprietary Platform ToS | **Approved w/ Controls** | Consent Mode v2 defaults `denied`; TR (`/gizlilik-politikasi`) & UK (`/privacy-policy`) notices live. AdSense currently disabled via opt-in `NEXT_PUBLIC_ADSENSE_PUB_ID`. |

---

## 3. Human Decision Entry Template (For Future Restricted Licences)

```markdown
### YYYY-MM-DD — <package-name@version> (<SPDX Licence>)
- **Scope**: Runtime | Dev | Model Weights | Platform
- **Why Needed / Alternatives Checked**: <concise rationale>
- **Human Approval**: <name/role>
- **Compliance Action**: Replace | Commercial Licence | Source Disclosure / Isolation | Remove
- **Legal / ICO Review Needed**: Yes | No
```
