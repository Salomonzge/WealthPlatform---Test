"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts"
import { formatPercent, formatCurrency } from "@/lib/utils/formatters"
import type { Portfolio, Holding } from "@/lib/types"

interface RiskAnalysisProps {
  portfolio: Portfolio
  holdings: Holding[]
}

export function RiskAnalysis({ portfolio, holdings }: RiskAnalysisProps) {
  // Mock risk analysis data
  const riskData = [
    { subject: "Market Risk", A: 65, B: 80, fullMark: 100 },
    { subject: "Credit Risk", A: 25, B: 40, fullMark: 100 },
    { subject: "Liquidity Risk", A: 15, B: 30, fullMark: 100 },
    { subject: "Currency Risk", A: 35, B: 50, fullMark: 100 },
    { subject: "Interest Rate Risk", A: 45, B: 60, fullMark: 100 },
    { subject: "Concentration Risk", A: 30, B: 70, fullMark: 100 },
  ]

  // Calculate Value at Risk (VaR) - simplified
  const portfolioValue = portfolio.totalValue
  const var95 = portfolioValue * 0.05 // 5% VaR
  const var99 = portfolioValue * 0.08 // 8% VaR

  // Stress test scenarios
  const stressScenarios = [
    {
      name: "Market Crash (-30%)",
      impact: -portfolioValue * 0.3,
      probability: "2%",
      color: "text-red-600",
    },
    {
      name: "Recession (-15%)",
      impact: -portfolioValue * 0.15,
      probability: "8%",
      color: "text-orange-600",
    },
    {
      name: "Interest Rate Spike",
      impact: -portfolioValue * 0.12,
      probability: "15%",
      color: "text-yellow-600",
    },
    {
      name: "Currency Devaluation",
      impact: -portfolioValue * 0.08,
      probability: "12%",
      color: "text-blue-600",
    },
  ]

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Risk Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={riskData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="Current Portfolio" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Radar name="Benchmark" dataKey="B" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm">Current Portfolio</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm">Benchmark</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Value at Risk (VaR)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-orange-600">{formatCurrency(var95)}</div>
              <div className="text-sm text-muted-foreground">95% VaR (1 day)</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-red-600">{formatCurrency(var99)}</div>
              <div className="text-sm text-muted-foreground">99% VaR (1 day)</div>
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">Risk Interpretation</h4>
            <p className="text-sm text-muted-foreground">
              There is a 5% chance that your portfolio could lose more than {formatCurrency(var95)} in a single day.
            </p>
            <p className="text-sm text-muted-foreground">
              There is a 1% chance that your portfolio could lose more than {formatCurrency(var99)} in a single day.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Stress Test Scenarios</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {stressScenarios.map((scenario) => (
              <div key={scenario.name} className="p-4 border rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium">{scenario.name}</h4>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">{scenario.probability}</span>
                </div>
                <div className={`text-xl font-bold ${scenario.color}`}>{formatCurrency(scenario.impact)}</div>
                <div className="text-sm text-muted-foreground">
                  {formatPercent((scenario.impact / portfolioValue) * 100)} of portfolio value
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
