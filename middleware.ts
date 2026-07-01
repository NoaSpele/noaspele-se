import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSafeAdminRedirect } from "@/lib/admin-redirect";
import { verifySession, SESSION_COOKIE } from "@/lib/session";

/**
 * Gate /admin routes behind a signed session cookie.
 * Login lives at /login on the public site.
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const secret = process.env.AUTH_SECRET;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const isLoggedIn = await verifySession(token, secret);

  if (pathname === "/login") {
    if (isLoggedIn) {
      const from = request.nextUrl.searchParams.get("from");
      const target = getSafeAdminRedirect(from);
      return NextResponse.redirect(new URL(target, request.url));
    }

    return NextResponse.next();
  }

  if (pathname.startsWith("/admin") && !isLoggedIn) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/login"],
};
