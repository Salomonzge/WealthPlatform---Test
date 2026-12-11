"use client"

import { useEffect, useState } from "react"
import { AuthGuard } from "@/components/auth/auth-guard"
import { Header } from "@/components/layout/header"
import { PortfolioOverview } from "@/components/dashboard/portfolio-overview"
import { AllocationChart } from "@/components/dashboard/allocation-chart"
import { HoldingsTable } from "@/components/dashboard/holdings-table"
import { RecentTransactions } from "@/components/dashboard/recent-transactions"
import { authService } from "@/lib/auth"
import {
  mockPortfolios,
  getPortfolioByClientId,
  getHoldingsByPortfolioId,
  getTransactionsByPortfolioId,
} from "@/lib/mock-data"
import type { Portfolio, Holding, Transaction } from "@/lib/types"

export default function DashboardPage() {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null)
  const [holdings, setHoldings] = useState<Holding[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDashboardData = () => {
      const user = authService.getCurrentUser()
      if (!user) return

      const userPortfolio = getPortfolioByClientId("1") || mockPortfolios[0]

      if (userPortfolio) {
        setPortfolio(userPortfolio)
        setHoldings(getHoldingsByPortfolioId(userPortfolio.id))
        setTransactions(getTransactionsByPortfolioId(userPortfolio.id))
      }

      setLoading(false)
    }

    loadDashboardData()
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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Portfolio Dashboard</h1>
              <p className="text-muted-foreground">Welcome back! Here's an overview of your investment portfolio.</p>
            </div>
          </div>

          <PortfolioOverview portfolio={portfolio} />

          <div className="grid gap-6 md:grid-cols-3">
            <AllocationChart portfolio={portfolio} />
            <RecentTransactions transactions={transactions} />
          </div>

          <HoldingsTable holdings={holdings} />
        </main>
      </div>
    </AuthGuard>
  )
}
