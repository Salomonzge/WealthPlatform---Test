"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { formatPercent, getPerformanceColor } from "@/lib/utils/formatters"
import type { Portfolio, Holding } from "@/lib/types"

interface PerformanceMetricsProps {
  portfolio: Portfolio
  holdings: Holding[]
}

export function PerformanceMetrics({ portfolio, holdings }: PerformanceMetricsProps) {
  // Calculate advanced metrics
  const totalInvested = holdings.reduce((sum, h) => sum + h.averageCost * h.quantity, 0)
  const totalValue = holdings.reduce((sum, h) => sum + h.marketValue, 0)
  const totalGainLoss = totalValue - totalInvested
  const totalReturn = totalInvested > 0 ? (totalGainLoss / totalInvested) * 100 : 0

  // Calculate diversification score (simplified)
  const uniqueTypes = new Set(holdings.map((h) => h.type)).size
  const diversificationScore = Math.min((uniqueTypes / 4) * 100, 100)

  // Risk metrics (mock calculations)
  const volatility = 15.2
  const sharpeRatio = 1.24
  const beta = 0.85
  const maxDrawdown = -8.2

  const metrics = [
    {
      title: "Total Return",
      value: formatPercent(totalReturn),
      description: "Since inception",
      color: getPerformanceColor(totalReturn),
      progress: Math.abs(totalReturn),
    },
    {
      title: "Sharpe Ratio",
      value: sharpeRatio.toFixed(2),
      description: "Risk-adjusted return",
      color: sharpeRatio > 1 ? "text-green-600" : "text-yellow-600",
      progress: (sharpeRatio / 2) * 100,
    },
    {
      title: "Beta",
      value: beta.toFixed(2),
      description: "Market correlation",
      color: beta < 1 ? "text-green-600" : "text-red-600",
      progress: beta * 100,
    },
    {
      title: "Volatility",
      value: formatPercent(volatility),
      description: "Annual volatility",
      color: volatility < 20 ? "text-green-600" : "text-red-600",
      progress: volatility,
    },
    {
      title: "Max Drawdown",
      value: formatPercent(maxDrawdown),
      description: "Worst decline",
      color: "text-red-600",
      progress: Math.abs(maxDrawdown),
    },
    {
      title: "Diversification",
      value: `${diversificationScore.toFixed(0)}%`,
      description: "Portfolio spread",
      color: diversificationScore > 75 ? "text-green-600" : "text-yellow-600",
      progress: diversificationScore,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {metrics.map((metric) => (
        <Card key={metric.title}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
            <p className="text-xs text-muted-foreground mb-2">{metric.description}</p>
            <Progress value={Math.min(metric.progress, 100)} className="h-2" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
