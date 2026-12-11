"use client"

// Authentication service.
// - With NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY set: real auth via Supabase
//   (user role and name come from the `profiles` table, protected by RLS).
// - Without them: demo mode with the built-in demo accounts (no real data, no real security).

import { useEffect, useState } from "react"
import type { User } from "./types"
import { mockUsers } from "./mock-data"
import { getSupabaseBrowserClient } from "./supabase/client"
import { isSupabaseConfigured } from "./supabase/config"

export interface AuthSession {
  user: User
  token: string
  expiresAt: Date
}

const STORAGE_KEY = "auth-session"
export const isDemoMode = !isSupabaseConfigured

/** Public demo accounts. In Supabase mode they are real accounts sandboxed by RLS (profiles.is_demo). */
export const DEMO_PASSWORD = isDemoMode ? "password123" : "WealthDemo-2026"
export const DEMO_ACCOUNTS: { role: User["role"]; label: string; email: string; description: string }[] = isDemoMode
  ? [
      { role: "client", label: "Client", email: "john.doe@example.com", description: "Own portfolio, read-only" },
      { role: "advisor", label: "Advisor", email: "sarah.advisor@wealthfirm.com", description: "Clients, trading, analytics" },
      { role: "admin", label: "Admin", email: "admin@wealthfirm.com", description: "Full platform administration" },
    ]
  : [
      { role: "client", label: "Client", email: "client.demo@wealthpower.ch", description: "Own portfolio, read-only" },
      { role: "advisor", label: "Advisor", email: "advisor.demo@wealthpower.ch", description: "Clients, trading, analytics" },
      { role: "admin", label: "Admin", email: "admin.demo@wealthpower.ch", description: "Full platform administration (demo sandbox)" },
    ]

class AuthService {
  private currentSession: AuthSession | null = null

  async signIn(email: string, password: string): Promise<AuthSession> {
    const supabase = getSupabaseBrowserClient()
    const session = supabase ? await this.signInSupabase(email, password) : await this.signInDemo(email, password)
    this.persist(session)
    return session
  }

  private async signInDemo(email: string, password: string): Promise<AuthSession> {
    await new Promise((resolve) => setTimeout(resolve, 400))
    const user = mockUsers.find((u) => u.email.toLowerCase() === email.trim().toLowerCase())
    if (!user || password !== DEMO_PASSWORD) throw new Error("Invalid email or password")
    return {
      user,
      token: `demo-${user.id}-${Date.now()}`,
      expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000),
    }
  }

  private async signInSupabase(email: string, password: string): Promise<AuthSession> {
    const supabase = getSupabaseBrowserClient()!
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    if (error || !data.session) throw new Error(error?.message ?? "Invalid email or password")

    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name, role, created_at, updated_at")
      .eq("id", data.user.id)
      .single()

    const user: User = {
      id: data.user.id,
      email: data.user.email ?? email,
      name: profile?.full_name ?? data.user.email ?? "User",
      role: (profile?.role as User["role"]) ?? "client",
      createdAt: new Date(profile?.created_at ?? data.user.created_at),
      updatedAt: new Date(profile?.updated_at ?? data.user.created_at),
    }

    return {
      user,
      token: data.session.access_token,
      expiresAt: new Date((data.session.expires_at ?? Date.now() / 1000 + 3600) * 1000),
    }
  }

  async signUp(email: string, password: string, fullName: string): Promise<void> {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) throw new Error("Sign-up is disabled in demo mode")
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { full_name: fullName }, emailRedirectTo: `${window.location.origin}/login` },
    })
    if (error) throw new Error(error.message)
  }

  async signOut(): Promise<void> {
    this.currentSession = null
    if (typeof window !== "undefined") localStorage.removeItem(STORAGE_KEY)
    await getSupabaseBrowserClient()?.auth.signOut()
  }

  /** Verifies with Supabase that the cached session is still valid (no-op in demo mode). */
  async verifySession(): Promise<AuthSession | null> {
    const supabase = getSupabaseBrowserClient()
    const cached = this.getCurrentSession()
    if (!supabase) return cached
    const { data } = await supabase.auth.getUser()
    if (!data.user || (cached && cached.user.id !== data.user.id)) {
      this.currentSession = null
      localStorage.removeItem(STORAGE_KEY)
      return null
    }
    return cached
  }

  private persist(session: AuthSession) {
    this.currentSession = session
    if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  }

  getCurrentSession(): AuthSession | null {
    if (this.currentSession && this.currentSession.expiresAt > new Date()) return this.currentSession
    if (typeof window === "undefined") return null

    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return null
    try {
      const session = JSON.parse(stored) as AuthSession
      session.expiresAt = new Date(session.expiresAt)
      session.user.createdAt = new Date(session.user.createdAt)
      session.user.updatedAt = new Date(session.user.updatedAt)
      if (session.expiresAt > new Date()) {
        this.currentSession = session
        return session
      }
    } catch {
      // fall through
    }
    localStorage.removeItem(STORAGE_KEY)
    return null
  }

  getCurrentUser(): User | null {
    return this.getCurrentSession()?.user ?? null
  }

  isAuthenticated(): boolean {
    return this.getCurrentSession() !== null
  }

  hasRole(role: User["role"]): boolean {
    return this.getCurrentUser()?.role === role
  }

  /** UI hint only. Real enforcement is done by Supabase Row Level Security. */
  canAccessClientData(clientId: string): boolean {
    const user = this.getCurrentUser()
    if (!user) return false
    if (user.role === "admin" || user.role === "advisor") return true
    return user.id === clientId
  }
}

export const authService = new AuthService()

export const useAuth = () => {
  const [session, setSession] = useState<AuthSession | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    authService.verifySession().then((s) => {
      setSession(s)
      setLoading(false)
    })
  }, [])

  const signIn = async (email: string, password: string) => {
    const newSession = await authService.signIn(email, password)
    setSession(newSession)
    return newSession
  }

  const signOut = async () => {
    await authService.signOut()
    setSession(null)
  }

  return { session, user: session?.user ?? null, loading, signIn, signOut, isAuthenticated: !!session }
}
