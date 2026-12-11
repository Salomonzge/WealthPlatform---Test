"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { authService } from "@/lib/auth"
import type { User } from "@/lib/types"

export function Navigation() {
  const pathname = usePathname()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const currentUser = authService.getCurrentUser()
    setUser(currentUser)
  }, [])

  const getNavigationItems = () => {
    const baseItems = [
      { name: "Dashboard", href: "/dashboard" },
      { name: "Portfolio", href: "/portfolio" },
      { name: "Analytics", href: "/analytics" },
    ]

    if (user?.role === "admin") {
      baseItems.push({ name: "Admin", href: "/admin" })
    }

    baseItems.push({ name: "Reports", href: "/reports" }, { name: "Settings", href: "/settings" })

    return baseItems
  }

  const navigation = getNavigationItems()

  return (
    <nav className="flex space-x-8">
      {navigation.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={cn(
            "text-sm font-medium transition-colors hover:text-primary",
            pathname === item.href ? "text-foreground" : "text-muted-foreground",
          )}
        >
          {item.name}
        </Link>
      ))}
    </nav>
  )
}
