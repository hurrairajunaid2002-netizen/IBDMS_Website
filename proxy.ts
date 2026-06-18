import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect admin dashboard — require admin token
  if (pathname.startsWith("/admin/dashboard")) {
    const adminToken = request.cookies.get("ibdms_admin_token");
    if (!adminToken?.value) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  // Redirect already-authenticated admin away from login
  if (pathname === "/admin/login") {
    const adminToken = request.cookies.get("ibdms_admin_token");
    if (adminToken?.value) {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }
  }

  // Redirect authenticated users away from auth pages
  if (pathname === "/login" || pathname === "/signup") {
    const userToken = request.cookies.get("ibdms_token");
    if (userToken?.value) {
      return NextResponse.redirect(new URL("/welcome", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/dashboard/:path*",
    "/admin/login",
    "/login",
    "/signup",
  ],
};
