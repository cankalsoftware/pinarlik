/**
 * Content: Pure privacy-region helper mapping Vercel/Cloudflare country headers to TR (KVKK) or UK/EEA (UK GDPR/PECR).
 * Functions: resolvePrivacyRegion(countryCode, overrideParam), readRegionFromCookieString(cookieString)
 */
export type PrivacyRegion = "tr" | "uk";

export const REGION_COOKIE_NAME = "pinarlik_region";

const UK_EEA_COUNTRIES = new Set([
  "GB",
  "UK",
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IS",
  "IE",
  "IT",
  "LV",
  "LI",
  "LT",
  "LU",
  "MT",
  "NL",
  "NO",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
  "CH",
]);

/** Resolve active privacy notice region from an edge country header and optional query override. */
export function resolvePrivacyRegion(
  countryCode?: string | null,
  overrideParam?: string | null
): PrivacyRegion {
  const override = overrideParam?.trim().toLowerCase();
  if (
    override === "uk" ||
    override === "gb" ||
    override === "eu" ||
    override === "eea"
  ) {
    return "uk";
  }
  if (override === "tr") {
    return "tr";
  }

  const normalizedCountry = countryCode?.trim().toUpperCase();
  if (normalizedCountry && UK_EEA_COUNTRIES.has(normalizedCountry)) {
    return "uk";
  }

  return "tr";
}

/** Parse the non-tracking `pinarlik_region` cookie value from a browser cookie string. */
export function readRegionFromCookieString(
  cookieString: string
): PrivacyRegion | null {
  if (!cookieString) return null;
  const parts = cookieString.split(";");
  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed.startsWith(`${REGION_COOKIE_NAME}=`)) continue;
    const value = trimmed.slice(REGION_COOKIE_NAME.length + 1).trim().toLowerCase();
    if (value === "uk" || value === "tr") {
      return value;
    }
  }
  return null;
}
