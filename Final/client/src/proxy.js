import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export default async function proxy(request) {
  const sessionCookie = getSessionCookie(request);

  const { pathname } = request.nextUrl;

  // Protect all dashboard routes
  const protectedPaths = ["/Dash", "/Diagnose", "/MedicalReport", "/Profile", "/UploadScan", "/SymptomScan"];
  const isProtected = protectedPaths.some((p) => pathname.startsWith(p));

  if (isProtected && !sessionCookie) {
    const loginUrl = new URL("/Authentication_pages", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // If already logged in and trying to visit the auth page, redirect to dashboard
  if (pathname.startsWith("/Authentication_pages") && sessionCookie) {
    return NextResponse.redirect(new URL("/Dash", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/Dash", "/Diagnose/:path*", "/MedicalReport/:path*", "/Profile/:path*", "/Authentication_pages"],
};
