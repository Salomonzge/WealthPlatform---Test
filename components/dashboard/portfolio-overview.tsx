"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency, formatPercent, getPerformanceColor } from "@/lib/utils/formatters"
import type { Portfolio } from "@/lib/types"

interface PortfolioOverviewProps {
  portfolio: Portfolio
}

export function PortfolioOverview({ portfolio }: PortfolioOverviewProps) {
  const performanceItems = [
    { label: "Today", value: portfolio.performance.daily, period: "1D" },
    { label: "This Week", value: portfolio.performance.weekly, period: "1W" },
    { label: "This Month", value: portfolio.performance.monthly, period: "1M" },
    { label: "This Year", value: portfolio.performance.yearly, period: "1Y" },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="md:col-span-2 lg:col-span-1 bg-gradient-to-br from-primary/5 via-background to-background border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Portfolio Value</CardTitle>
          <div className="w-4 h-4 bg-primary/20 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-balance">{formatCurrency(portfolio.totalValue)}</div>
          <div className="flex items-center justify-between mt-2">
            <p className="text-sm text-muted-foreground">Cash: {formatCurrency(portfolio.cashBalance)}</p>
            <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
              {((portfolio.cashBalance / portfolio.totalValue) * 100).toFixed(1)}% liquid
            </div>
          </div>
        </CardContent>
      </Card>

      {performanceItems.map((item) => (
        <Card key={item.label} className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{item.label}</CardTitle>
            <div className="text-xs font-mono bg-muted px-2 py-1 rounded text-muted-foreground">{item.period}</div>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getPerformanceColor(item.value)}`}>
              {item.value > 0 ? "+" : ""}
              {formatPercent(item.value)}
            </div>
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-muted-foreground">
                {item.value > 0 ? "↗" : item.value < 0 ? "↘" : "→"} Performance
              </p>
              <div
                className={`text-xs px-2 py-1 rounded-full ${
                  item.value > 0
                    ? "bg-green-100 text-green-700"
                    : item.value < 0
                      ? "bg-red-100 text-red-700"
                      : "bg-gray-100 text-gray-700"
                }`}
              >
                {item.value > 0 ? "Gain" : item.value < 0 ? "Loss" : "Flat"}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
