"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { authService, isDemoMode, DEMO_PASSWORD } from "@/lib/auth"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [mode, setMode] = useState<"signin" | "signup">("signin")
  const [fullName, setFullName] = useState("")
  const [info, setInfo] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setInfo("")

    try {
      if (mode === "signup") {
        if (password.length < 12) throw new Error("Password must be at least 12 characters")
        await authService.signUp(email, password, fullName)
        setInfo("Account created. Check your email to confirm it, then sign in.")
        setMode("signin")
        return
      }
      await authService.signIn(email, password)
      const next = new URLSearchParams(window.location.search).get("next")
      router.push(next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const quickLogin = async (demoEmail: string) => {
    setEmail(demoEmail)
    setPassword(DEMO_PASSWORD)
    setLoading(true)
    setError("")

    try {
      await authService.signIn(demoEmail, DEMO_PASSWORD)
      router.push("/dashboard")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/20 p-4">
      <Card className="w-full max-w-md shadow-xl border-0 bg-card/80 backdrop-blur-sm">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">W</span>
            </div>
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-balance">WealthPlatform PMS</CardTitle>
            <CardDescription className="text-balance">Professional Portfolio Management System</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div className="space-y-2">
                <Label htmlFor="fullName">Full name</Label>
                <Input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="h-11"
                  required
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-11"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="h-11"
                required
              />
            </div>
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {info && (
              <Alert>
                <AlertDescription>{info}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" className="w-full h-11" disabled={loading}>
              {loading ? "Please wait..." : mode === "signup" ? "Create account" : "Sign In"}
            </Button>
            {!isDemoMode && (
              <button
                type="button"
                className="w-full text-sm text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
                onClick={() => {
                  setMode(mode === "signin" ? "signup" : "signin")
                  setError("")
                }}
              >
                {mode === "signin" ? "No account yet? Create one" : "Already have an account? Sign in"}
              </button>
            )}
          </form>

          {isDemoMode ? (
          <div className="space-y-4">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Demo Accounts</span>
              </div>
            </div>

            <div className="grid gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin("john.doe@example.com")}
                disabled={loading}
                className="justify-start"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="text-left">
                    <div className="font-medium">Client Portal</div>
                    <div className="text-xs text-muted-foreground">john.doe@example.com</div>
                  </div>
                </div>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin("sarah.advisor@wealthfirm.com")}
                disabled={loading}
                className="justify-start"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div className="text-left">
                    <div className="font-medium">Advisor Dashboard</div>
                    <div className="text-xs text-muted-foreground">sarah.advisor@wealthfirm.com</div>
                  </div>
                </div>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin("admin@wealthfirm.com")}
                disabled={loading}
                className="justify-start"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <div className="text-left">
                    <div className="font-medium">Admin Panel</div>
                    <div className="text-xs text-muted-foreground">admin@wealthfirm.com</div>
                  </div>
                </div>
              </Button>
            </div>

            <div className="text-center">
              <p className="text-xs text-muted-foreground">
                Demo mode – all demo accounts use password: <code className="bg-muted px-1 rounded">{DEMO_PASSWORD}</code>
              </p>
            </div>
          </div>
          ) : (
            <p className="text-center text-xs text-muted-foreground">
              Secured access · Data hosted in Switzerland (Zurich) · nLPD / FADP compliant
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
