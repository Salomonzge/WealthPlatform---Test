import { NextResponse, type NextRequest } from "next/server"
import { createServerClient } from "@supabase/ssr"
import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from "@/lib/supabase/config"
import { ROUTE_ACCESS, canAccess } from "@/lib/permissions"

const PROTECTED = ["/dashboard", "/portfolio", "/analytics", "/reports", "/profile", "/settings", "/admin", "/questionnaire"]

export async function middleware(request: NextRequest) {
  // Demo mode: no server-side session, the client-side AuthGuard handles access.
  if (!isSupabaseConfigured) return NextResponse.next()

  let response = NextResponse.next({ request })
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (toSet) => {
        toSet.forEach(({ name, value }) => request.cookies.set(name, value))
        response = NextResponse.next({ request })
        toSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
      },
    },
  })

  // Refreshes the session cookie if needed. Do not remove.
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const path = request.nextUrl.pathname
  if (!user && PROTECTED.some((p) => path === p || path.startsWith(`${p}/`))) {
    const url = request.nextUrl.clone()
    url.pathname = "/login"
    url.searchParams.set("next", path)
    return NextResponse.redirect(url)
  }

  // Role check for routes not open to every role (e.g. /admin, /analytics)
  const restricted = Object.entries(ROUTE_ACCESS).some(
    ([p, roles]) => roles.length < 3 && (path === p || path.startsWith(`${p}/`)),
  )
  if (user && restricted) {
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single()
    if (!canAccess(profile?.role, path)) {
      const url = request.nextUrl.clone()
      url.pathname = "/dashboard"
      url.search = ""
      return NextResponse.redirect(url)
    }
  }
  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/health|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
