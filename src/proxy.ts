import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Redirect mismatched-case `/ceviziq` and legacy `/walnutIQ` requests to canonical `/CevizIQ`. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lower = pathname.toLowerCase();

  if ((lower === "/ceviziq" || lower === "/walnutiq") && pathname !== "/CevizIQ") {
    const url = request.nextUrl.clone();
    url.pathname = "/CevizIQ";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/ceviziq", "/cevizIQ", "/walnutIQ", "/walnutiq"],
};
