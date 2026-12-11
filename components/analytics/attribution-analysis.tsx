"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { formatPercent, formatCurrency, getPerformanceColor } from "@/lib/utils/formatters"
import type { Holding } from "@/lib/types"

interface AttributionAnalysisProps {
  holdings: Holding[]
}

export function AttributionAnalysis({ holdings }: AttributionAnalysisProps) {
  // Calculate sector attribution
  const sectorAttribution = holdings.reduce(
    (acc, holding) => {
      const sector = holding.type === "stock" ? "Technology" : holding.type === "etf" ? "Diversified" : "Fixed Income"
      const contribution = (holding.unrealizedGainLoss / holding.marketValue) * 100

      if (!acc[sector]) {
        acc[sector] = { sector, contribution: 0, weight: 0, count: 0 }
      }

      acc[sector].contribution += contribution
      acc[sector].weight += holding.marketValue
      acc[sector].count += 1

      return acc
    },
    {} as Record<string, { sector: string; contribution: number; weight: number; count: number }>,
  )

  const sectorData = Object.values(sectorAttribution).map((item) => ({
    ...item,
    avgContribution: item.contribution / item.count,
  }))

  // Top contributors and detractors
  const sortedHoldings = [...holdings].sort((a, b) => b.unrealizedGainLoss - a.unrealizedGainLoss)
  const topContributors = sortedHoldings.slice(0, 5)
  const topDetractors = sortedHoldings.slice(-3).reverse()

  // Asset allocation contribution
  const allocationData = [
    { name: "Stock Selection", contribution: 2.3, benchmark: 1.8 },
    { name: "Sector Allocation", contribution: 0.8, benchmark: 0.5 },
    { name: "Asset Allocation", contribution: 1.2, benchmark: 1.0 },
    { name: "Currency Effect", contribution: -0.3, benchmark: 0.0 },
  ]

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border rounded-lg p-3 shadow-md">
          <p className="font-medium">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {formatPercent(entry.value)}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Performance Attribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={allocationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis tickFormatter={(value) => `${value}%`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="contribution" fill="#3b82f6" name="Portfolio" />
                  <Bar dataKey="benchmark" fill="#10b981" name="Benchmark" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sector Contribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sectorData.map((sector) => (
                <div key={sector.sector} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{sector.sector}</span>
                    <span className={`text-sm font-medium ${getPerformanceColor(sector.avgContribution)}`}>
                      {sector.avgContribution > 0 ? "+" : ""}
                      {formatPercent(sector.avgContribution)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${sector.avgContribution > 0 ? "bg-green-500" : "bg-red-500"}`}
                      style={{ width: `${Math.min(Math.abs(sector.avgContribution) * 10, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Contributors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topContributors.map((holding, index) => (
                <div key={holding.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">{holding.symbol}</div>
                    <div className="text-sm text-muted-foreground truncate max-w-[150px]">{holding.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-green-600">+{formatCurrency(holding.unrealizedGainLoss)}</div>
                    <div className="text-xs text-muted-foreground">
                      {formatPercent(holding.unrealizedGainLossPercent)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Detractors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topDetractors.map((holding, index) => (
                <div key={holding.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">{holding.symbol}</div>
                    <div className="text-sm text-muted-foreground truncate max-w-[150px]">{holding.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-red-600">{formatCurrency(holding.unrealizedGainLoss)}</div>
                    <div className="text-xs text-muted-foreground">
                      {formatPercent(holding.unrealizedGainLossPercent)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
