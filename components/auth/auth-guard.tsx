"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { canAccess } from "@/lib/permissions"
import { authService } from "@/lib/auth"
import type { User } from "@/lib/types"

interface AuthGuardProps {
  children: React.ReactNode
  requiredRole?: User["role"]
  fallback?: React.ReactNode
}

export function AuthGuard({ children, requiredRole, fallback }: AuthGuardProps) {
  const [loading, setLoading] = useState(true)
  const [authorized, setAuthorized] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const checkAuth = async () => {
      const session = await authService.verifySession()

      if (!session) {
        router.push("/login")
        return
      }

      if ((requiredRole && session.user.role !== requiredRole) || !canAccess(session.user.role, pathname)) {
        setAuthorized(false)
        setLoading(false)
        return
      }

      setAuthorized(true)
      setLoading(false)
    }

    checkAuth()
  }, [router, requiredRole, pathname])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!authorized) {
    return (
      fallback || (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
            <p className="text-muted-foreground mb-4">Your role does not have access to this page.</p>
            <a href="/dashboard" className="text-sm underline underline-offset-4">Back to dashboard</a>
          </div>
        </div>
      )
    )
  }

  return <>{children}</>
}
