import { NextResponse } from "next/server";

export default function proxy(request) {
  const sessionToken =
    request.cookies.get("better-auth.session_token") ||
    request.cookies.get("__Secure-better-auth.session_token");

  const protectedRoutes = ["/dashboard", "/profile"];
  const courseDetailPattern = /^\/courses\/[^/]+$/;

  const isProtected =
    protectedRoutes.some((r) => request.nextUrl.pathname.startsWith(r)) ||
    courseDetailPattern.test(request.nextUrl.pathname);

  if (isProtected && !sessionToken) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/courses/:path*"],
};