import type { User } from "./types"

export type Role = User["role"]

/** Which roles may open each section. Enforced in AuthGuard (UI) and middleware (server); data is enforced by Supabase RLS. */
export const ROUTE_ACCESS: Record<string, Role[]> = {
  "/dashboard": ["client", "advisor", "admin"],
  "/portfolio": ["client", "advisor", "admin"],
  "/analytics": ["advisor", "admin"],
  "/reports": ["client", "advisor", "admin"],
  "/questionnaire": ["client", "advisor", "admin"],
  "/profile": ["client", "advisor", "admin"],
  "/settings": ["client", "advisor", "admin"],
  "/help": ["client", "advisor", "admin"],
  "/admin": ["admin"],
}

export const NAV_ITEMS: { name: string; href: string }[] = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Analytics", href: "/analytics" },
  { name: "Questionnaire", href: "/questionnaire" },
  { name: "Reports", href: "/reports" },
  { name: "Admin", href: "/admin" },
  { name: "Settings", href: "/settings" },
]

export function canAccess(role: Role | undefined, path: string): boolean {
  if (!role) return false
  const key = Object.keys(ROUTE_ACCESS).find((p) => path === p || path.startsWith(`${p}/`))
  return key ? ROUTE_ACCESS[key].includes(role) : true
}

/** Trading, rebalancing and custodian connections are staff-only. */
export const canTrade = (role: Role | undefined) => role === "advisor" || role === "admin"

export const ROLE_LABELS: Record<Role, string> = { client: "Client", advisor: "Advisor", admin: "Admin" }
