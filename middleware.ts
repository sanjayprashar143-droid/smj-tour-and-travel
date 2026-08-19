import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("adminToken")?.value;

  // Agar login nahi hai aur admin page open kar raha hai
  if (!token && req.nextUrl.pathname.startsWith("/admin")) {
    if (req.nextUrl.pathname !== "/admin/login") {
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }
  }

  // Agar login page par hai aur already login hai
  if (token && req.nextUrl.pathname === "/admin/login") {
    try {
      jwt.verify(token, process.env.JWT_SECRET!);
      return NextResponse.redirect(new URL("/admin", req.url));
    } catch {
      // Invalid token
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};