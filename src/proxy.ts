import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const API_RATE_LIMITS: Record<string, { limit: number; windowMs: number }> = {
  "/api/contact": { limit: 5, windowMs: 10 * 60 * 1000 },
  "/api/indexnow": { limit: 10, windowMs: 15 * 60 * 1000 },
};

/**
 * Handle canonical `/CevizIQ` redirects and per-IP POST rate limiting for public write APIs.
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

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/ceviziq",
    "/cevizIQ",
    "/walnutIQ",
    "/walnutiq",
    "/api/contact",
    "/api/indexnow",
  ],
};
