"use client"

import { useState, useEffect } from "react"
import { AuthGuard } from "@/components/auth/auth-guard"
import { Header } from "@/components/layout/header"
import { TradeDialog } from "@/components/portfolio/trade-dialog"
import { RebalanceDialog } from "@/components/portfolio/rebalance-dialog"
import { OrderManagement } from "@/components/portfolio/order-management"
import { CustodianConnections } from "@/components/portfolio/custodian-connections"
import { MarketOverview } from "@/components/portfolio/market-overview"
import { PortfolioAnalytics } from "@/components/portfolio/portfolio-analytics"
import { HoldingsTable } from "@/components/dashboard/holdings-table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { authService } from "@/lib/auth"
import { canTrade } from "@/lib/permissions"
import {
  mockPortfolios,
  getPortfolioByClientId,
  getHoldingsByPortfolioId,
  getTransactionsByPortfolioId,
} from "@/lib/mock-data"
import type { Portfolio, Holding, Transaction } from "@/lib/types"

export default function PortfolioPage() {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null)
  const [holdings, setHoldings] = useState<Holding[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPortfolioData = () => {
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

    loadPortfolioData()
  }, [])

  const handleTradeExecuted = (trade: Partial<Transaction>) => {
    setTransactions((prev) => [{ ...trade, id: Date.now().toString() } as Transaction, ...prev])
  }

  const handleRebalance = (newAllocation: Portfolio["allocation"]) => {
    if (portfolio) {
      setPortfolio({ ...portfolio, allocation: newAllocation })
    }
  }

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
              <h1 className="text-3xl font-bold tracking-tight">Portfolio Management</h1>
              <p className="text-muted-foreground">
                Manage your investments, execute trades, connect custodians, and track orders.
              </p>
            </div>
            {canTrade(authService.getCurrentUser()?.role) ? (
              <div className="flex space-x-2">
                <RebalanceDialog portfolio={portfolio} onRebalance={handleRebalance} />
                <TradeDialog portfolioId={portfolio.id} onTradeExecuted={handleTradeExecuted} />
              </div>
            ) : (
              <span className="text-xs rounded-full bg-muted px-3 py-1 text-muted-foreground">
                Read-only · trades are placed by your advisor
              </span>
            )}
          </div>

          <Tabs defaultValue="holdings" className="space-y-6">
            <TabsList>
              <TabsTrigger value="holdings">Holdings</TabsTrigger>
              <TabsTrigger value="orders">Orders</TabsTrigger>
              {canTrade(authService.getCurrentUser()?.role) && <TabsTrigger value="custodians">Custodians</TabsTrigger>}
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="market">Market</TabsTrigger>
            </TabsList>

            <TabsContent value="holdings" className="space-y-6">
              <HoldingsTable holdings={holdings} />
            </TabsContent>

            <TabsContent value="orders" className="space-y-6">
              <OrderManagement portfolioId={portfolio.id} />
            </TabsContent>

            <TabsContent value="custodians" className="space-y-6">
              <CustodianConnections />
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <PortfolioAnalytics portfolio={portfolio} holdings={holdings} />
            </TabsContent>

            <TabsContent value="market" className="space-y-6">
              <MarketOverview />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </AuthGuard>
  )
}
