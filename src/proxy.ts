import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Redirect lowercase or mismatched-case `/walnutiq` requests to canonical `/walnutIQ`. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.toLowerCase() === "/walnutiq" && pathname !== "/walnutIQ") {
    const url = request.nextUrl.clone();
    url.pathname = "/walnutIQ";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/walnutiq"],
};
