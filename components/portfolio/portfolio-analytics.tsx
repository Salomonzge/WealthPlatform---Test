"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { formatCurrency } from "@/lib/utils/formatters"
import type { Portfolio, Holding } from "@/lib/types"

interface PortfolioAnalyticsProps {
  portfolio: Portfolio
  holdings: Holding[]
}

// Mock performance data for the chart
const performanceData = [
  { date: "Jan", value: 2200000, benchmark: 2180000 },
  { date: "Feb", value: 2250000, benchmark: 2220000 },
  { date: "Mar", value: 2180000, benchmark: 2200000 },
  { date: "Apr", value: 2320000, benchmark: 2280000 },
  { date: "May", value: 2380000, benchmark: 2340000 },
  { date: "Jun", value: 2450000, benchmark: 2400000 },
]

export function PortfolioAnalytics({ portfolio, holdings }: PortfolioAnalyticsProps) {
  // Calculate sector allocation from holdings
  const sectorData = holdings.reduce(
    (acc, holding) => {
      const sector = holding.type === "stock" ? "Technology" : holding.type === "etf" ? "Diversified" : "Fixed Income"
      acc[sector] = (acc[sector] || 0) + holding.marketValue
      return acc
    },
    {} as Record<string, number>,
  )

  const sectorChartData = Object.entries(sectorData).map(([sector, value]) => ({
    sector,
    value,
    percentage: (value / portfolio.totalValue) * 100,
  }))

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border rounded-lg p-3 shadow-md">
          <p className="font-medium">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Performance vs Benchmark</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis tickFormatter={(value) => formatCurrency(value).replace(".00", "")} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="Portfolio"
                  dot={{ fill: "#3b82f6" }}
                />
                <Line
                  type="monotone"
                  dataKey="benchmark"
                  stroke="#6b7280"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Benchmark"
                  dot={{ fill: "#6b7280" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sector Allocation</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectorChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="sector" />
                <YAxis tickFormatter={(value) => `${value.toFixed(0)}%`} />
                <Tooltip
                  formatter={(value: number) => [`${value.toFixed(1)}%`, "Allocation"]}
                  labelFormatter={(label) => `Sector: ${label}`}
                />
                <Bar dataKey="percentage" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Risk Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-blue-600">0.85</div>
              <div className="text-sm text-muted-foreground">Beta</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">1.24</div>
              <div className="text-sm text-muted-foreground">Sharpe Ratio</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-orange-600">12.5%</div>
              <div className="text-sm text-muted-foreground">Volatility</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-purple-600">-8.2%</div>
              <div className="text-sm text-muted-foreground">Max Drawdown</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
