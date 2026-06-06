import { NextResponse, type NextRequest } from "next/server"
import { updateSessionAndGetResponse } from "@/lib/supabase/middleware"

const PUBLIC_PATHS = ["/", "/auth/callback"]
const AUTH_PATHS = ["/login", "/register"]
const GARAGE_PREFIX = "/garage"
const TECH_PREFIX = "/technician"

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const { supabase, user, supabaseResponse } =
    await updateSessionAndGetResponse(request)

  // Allow public paths
  if (PUBLIC_PATHS.includes(pathname)) return supabaseResponse

  // Allow static/api routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  )
    return supabaseResponse

  // Redirect authenticated users away from auth pages
  if (AUTH_PATHS.some((p) => pathname.startsWith(p))) {
    if (user) {
      return NextResponse.redirect(new URL("/garage/dashboard", request.url))
    }
    return supabaseResponse
  }

  // Require auth for protected routes
  if (!user) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // Role-based route protection
  if (pathname.startsWith(GARAGE_PREFIX) || pathname.startsWith(TECH_PREFIX)) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single()

    if (!profile) {
      return NextResponse.redirect(new URL("/register", request.url))
    }

    if (pathname.startsWith(GARAGE_PREFIX) && profile.role !== "garage") {
      return NextResponse.redirect(
        new URL("/technician/dashboard", request.url)
      )
    }

    if (pathname.startsWith(TECH_PREFIX) && profile.role !== "technician") {
      return NextResponse.redirect(new URL("/garage/dashboard", request.url))
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
