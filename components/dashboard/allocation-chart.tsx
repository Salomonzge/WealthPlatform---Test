"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import type { Portfolio } from "@/lib/types"

interface AllocationChartProps {
  portfolio: Portfolio
}

const COLORS = {
  stocks: "oklch(0.55 0.15 258.338)", // primary blue
  bonds: "oklch(0.65 0.12 142.5)", // chart-2 green
  cash: "oklch(0.7 0.14 85.87)", // chart-3 yellow
  alternatives: "oklch(0.6 0.16 12.17)", // chart-4 orange
}

export function AllocationChart({ portfolio }: AllocationChartProps) {
  const data = [
    { name: "Stocks", value: portfolio.allocation.stocks, color: COLORS.stocks },
    { name: "Bonds", value: portfolio.allocation.bonds, color: COLORS.bonds },
    { name: "Cash", value: portfolio.allocation.cash, color: COLORS.cash },
    { name: "Alternatives", value: portfolio.allocation.alternatives, color: COLORS.alternatives },
  ].filter((item) => item.value > 0)

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0]
      return (
        <div className="bg-background border rounded-lg p-3 shadow-lg">
          <p className="font-medium">{data.name}</p>
          <p className="text-sm text-muted-foreground">{data.value}%</p>
        </div>
      )
    }
    return null
  }

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Asset Allocation
          <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">Target Mix</div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={65} outerRadius={110} paddingAngle={3} dataKey="value">
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-4">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm font-medium">{item.name}</span>
              </div>
              <span className="text-sm font-semibold">{item.value}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
