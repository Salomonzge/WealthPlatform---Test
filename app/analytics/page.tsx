"use client"

import { useState, useEffect } from "react"
import { AuthGuard } from "@/components/auth/auth-guard"
import { Header } from "@/components/layout/header"
import { PerformanceMetrics } from "@/components/analytics/performance-metrics"
import { RiskAnalysis } from "@/components/analytics/risk-analysis"
import { AttributionAnalysis } from "@/components/analytics/attribution-analysis"
import { BenchmarkComparison } from "@/components/analytics/benchmark-comparison"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { authService } from "@/lib/auth"
import { mockPortfolios, getPortfolioByClientId, getHoldingsByPortfolioId } from "@/lib/mock-data"
import type { Portfolio, Holding } from "@/lib/types"

export default function AnalyticsPage() {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null)
  const [holdings, setHoldings] = useState<Holding[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadAnalyticsData = () => {
      const user = authService.getCurrentUser()
      if (!user) return

      // For demo purposes, use the first portfolio
      const userPortfolio = getPortfolioByClientId("1") || mockPortfolios[0]

      if (userPortfolio) {
        setPortfolio(userPortfolio)
        setHoldings(getHoldingsByPortfolioId(userPortfolio.id))
      }

      setLoading(false)
    }

    loadAnalyticsData()
  }, [])

  if (loading) {
    return (
      <AuthGuard>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </AuthGuard>
    )
  }

  if (!portfolio) {
    return (
      <AuthGuard>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">No Portfolio Found</h1>
            <p className="text-muted-foreground">Please contact your advisor to set up your portfolio.</p>
          </div>
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto py-6 space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Financial Analytics</h1>
            <p className="text-muted-foreground">
              Deep dive into your portfolio performance, risk metrics, and attribution analysis.
            </p>
          </div>

          <Tabs defaultValue="performance" className="space-y-6">
            <TabsList>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="risk">Risk Analysis</TabsTrigger>
              <TabsTrigger value="attribution">Attribution</TabsTrigger>
              <TabsTrigger value="benchmark">Benchmarks</TabsTrigger>
            </TabsList>

            <TabsContent value="performance" className="space-y-6">
              <PerformanceMetrics portfolio={portfolio} holdings={holdings} />
            </TabsContent>

            <TabsContent value="risk" className="space-y-6">
              <RiskAnalysis portfolio={portfolio} holdings={holdings} />
            </TabsContent>

            <TabsContent value="attribution" className="space-y-6">
              <AttributionAnalysis holdings={holdings} />
            </TabsContent>

            <TabsContent value="benchmark" className="space-y-6">
              <BenchmarkComparison portfolio={portfolio} />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </AuthGuard>
  )
}
