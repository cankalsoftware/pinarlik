import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { REGION_COOKIE_NAME, resolvePrivacyRegion } from "@/lib/region";

const API_RATE_LIMITS: Record<string, { limit: number; windowMs: number }> = {
  "/api/contact": { limit: 5, windowMs: 10 * 60 * 1000 },
  "/api/indexnow": { limit: 10, windowMs: 15 * 60 * 1000 },
};

/**
 * Handle canonical `/CevizIQ` redirects, per-IP POST rate limiting, and non-PII TR/UK privacy-region detection.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lower = pathname.toLowerCase();

  if ((lower === "/ceviziq" || lower === "/walnutiq") && pathname !== "/CevizIQ") {
    const url = request.nextUrl.clone();
    url.pathname = "/CevizIQ";
    return NextResponse.redirect(url, 308);
  }

  const rateConfig = API_RATE_LIMITS[pathname];
  if (rateConfig && request.method === "POST") {
    const ip = getClientIp(request);
    const result = checkRateLimit(`${pathname}:${ip}`, rateConfig);

    if (!result.allowed) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Çok fazla istek gönderdiniz. Lütfen birkaç dakika sonra tekrar deneyiniz.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(result.retryAfterSeconds),
          },
        }
      );
    }

    const response = NextResponse.next();
    response.headers.set("X-RateLimit-Remaining", String(result.remaining));
    return response;
  }

  const response = NextResponse.next();
  if (!pathname.startsWith("/api/")) {
    const country =
      request.headers.get("x-vercel-ip-country") ??
      request.headers.get("cf-ipcountry");
    const override = request.nextUrl.searchParams.get("region");
    const region = resolvePrivacyRegion(country, override);
    const existing = request.cookies.get(REGION_COOKIE_NAME)?.value;

    if (override || existing !== region) {
      response.cookies.set(REGION_COOKIE_NAME, region, {
        path: "/",
        sameSite: "lax",
        httpOnly: false,
        secure: request.nextUrl.protocol === "https:",
        maxAge: 60 * 60 * 24,
      });
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|images/|favicon\\.ico|icon|apple-icon|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|llms.*\\.txt|.*\\.(?:png|jpg|jpeg|webp|svg|ico|txt|xml)$).*)",
  ],
};
