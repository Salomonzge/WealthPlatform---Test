"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { formatCurrency, formatPercent } from "@/lib/utils/formatters"
import type { Portfolio } from "@/lib/types"

interface BenchmarkComparisonProps {
  portfolio: Portfolio
}

export function BenchmarkComparison({ portfolio }: BenchmarkComparisonProps) {
  // Mock benchmark comparison data
  const performanceData = [
    { date: "Jan", portfolio: 2200000, sp500: 2180000, bonds: 2150000 },
    { date: "Feb", portfolio: 2250000, sp500: 2220000, bonds: 2160000 },
    { date: "Mar", portfolio: 2180000, sp500: 2200000, bonds: 2170000 },
    { date: "Apr", portfolio: 2320000, sp500: 2280000, bonds: 2180000 },
    { date: "May", portfolio: 2380000, sp500: 2340000, bonds: 2190000 },
    { date: "Jun", portfolio: 2450000, sp500: 2400000, bonds: 2200000 },
  ]

  // Calculate returns
  const portfolioReturn = ((2450000 - 2200000) / 2200000) * 100
  const sp500Return = ((2400000 - 2180000) / 2180000) * 100
  const bondsReturn = ((2200000 - 2150000) / 2150000) * 100

  const returnsData = [
    { period: "1M", portfolio: 2.9, sp500: 2.1, bonds: 0.5 },
    { period: "3M", portfolio: 12.4, sp500: 9.6, bonds: 2.3 },
    { period: "6M", portfolio: portfolioReturn, sp500: sp500Return, bonds: bondsReturn },
    { period: "1Y", portfolio: 15.8, sp500: 12.3, bonds: 4.1 },
    { period: "3Y", portfolio: 8.9, sp500: 7.2, bonds: 3.8 },
  ]

  const riskMetrics = [
    { metric: "Volatility", portfolio: 12.5, sp500: 16.2, bonds: 4.8 },
    { metric: "Sharpe Ratio", portfolio: 1.24, sp500: 0.89, bonds: 0.65 },
    { metric: "Max Drawdown", portfolio: -8.2, sp500: -12.5, bonds: -3.1 },
    { metric: "Beta", portfolio: 0.85, sp500: 1.0, bonds: 0.15 },
  ]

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
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Performance vs Benchmarks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis tickFormatter={(value) => formatCurrency(value).replace(".00", "")} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="portfolio"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  name="Your Portfolio"
                  dot={{ fill: "#3b82f6" }}
                />
                <Line
                  type="monotone"
                  dataKey="sp500"
                  stroke="#10b981"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="S&P 500"
                  dot={{ fill: "#10b981" }}
                />
                <Line
                  type="monotone"
                  dataKey="bonds"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  strokeDasharray="3 3"
                  name="Bond Index"
                  dot={{ fill: "#f59e0b" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Returns Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={returnsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="period" />
                  <YAxis tickFormatter={(value) => `${value}%`} />
                  <Tooltip formatter={(value: number) => [`${value.toFixed(1)}%`, ""]} />
                  <Bar dataKey="portfolio" fill="#3b82f6" name="Portfolio" />
                  <Bar dataKey="sp500" fill="#10b981" name="S&P 500" />
                  <Bar dataKey="bonds" fill="#f59e0b" name="Bonds" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Risk Metrics Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {riskMetrics.map((metric) => (
                <div key={metric.metric} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{metric.metric}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="text-center p-2 bg-blue-50 rounded">
                      <div className="font-medium text-blue-700">
                        {metric.metric.includes("Ratio") || metric.metric.includes("Beta")
                          ? metric.portfolio.toFixed(2)
                          : formatPercent(metric.portfolio)}
                      </div>
                      <div className="text-blue-600">Portfolio</div>
                    </div>
                    <div className="text-center p-2 bg-green-50 rounded">
                      <div className="font-medium text-green-700">
                        {metric.metric.includes("Ratio") || metric.metric.includes("Beta")
                          ? metric.sp500.toFixed(2)
                          : formatPercent(metric.sp500)}
                      </div>
                      <div className="text-green-600">S&P 500</div>
                    </div>
                    <div className="text-center p-2 bg-yellow-50 rounded">
                      <div className="font-medium text-yellow-700">
                        {metric.metric.includes("Ratio") || metric.metric.includes("Beta")
                          ? metric.bonds.toFixed(2)
                          : formatPercent(metric.bonds)}
                      </div>
                      <div className="text-yellow-600">Bonds</div>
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
