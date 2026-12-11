"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatCurrency, formatPercent, getPerformanceColor } from "@/lib/utils/formatters"
import type { Holding } from "@/lib/types"

interface HoldingsTableProps {
  holdings: Holding[]
}

export function HoldingsTable({ holdings }: HoldingsTableProps) {
  const getTypeColor = (type: Holding["type"]) => {
    switch (type) {
      case "stock":
        return "default"
      case "etf":
        return "secondary"
      case "bond":
        return "outline"
      case "mutual_fund":
        return "secondary"
      case "alternative":
        return "outline"
      default:
        return "outline"
    }
  }

  const getTypeIcon = (type: Holding["type"]) => {
    switch (type) {
      case "stock":
        return "📈"
      case "etf":
        return "📊"
      case "bond":
        return "🏛️"
      case "mutual_fund":
        return "🏦"
      case "alternative":
        return "💎"
      default:
        return "💼"
    }
  }

  return (
    <Card className="col-span-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Portfolio Holdings</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="text-sm text-muted-foreground">{holdings.length} positions</div>
            <Button variant="outline" size="sm">
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Market Value</TableHead>
                <TableHead className="text-right">Gain/Loss</TableHead>
                <TableHead className="text-right">Weight</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {holdings.map((holding) => {
                const totalPortfolioValue = holdings.reduce((sum, h) => sum + h.marketValue, 0)
                const weight = (holding.marketValue / totalPortfolioValue) * 100

                return (
                  <TableRow key={holding.id} className="hover:bg-muted/50">
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{getTypeIcon(holding.type)}</span>
                        <div>
                          <div className="font-medium">{holding.symbol}</div>
                          <div className="text-sm text-muted-foreground max-w-[200px] truncate">{holding.name}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getTypeColor(holding.type)}>{holding.type.replace("_", " ").toUpperCase()}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-mono">{holding.quantity.toLocaleString()}</TableCell>
                    <TableCell className="text-right font-mono">{formatCurrency(holding.currentPrice)}</TableCell>
                    <TableCell className="text-right font-mono font-medium">
                      {formatCurrency(holding.marketValue)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className={getPerformanceColor(holding.unrealizedGainLoss)}>
                        <div className="font-medium font-mono">{formatCurrency(holding.unrealizedGainLoss)}</div>
                        <div className="text-xs">({formatPercent(holding.unrealizedGainLossPercent)})</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <span className="font-mono text-sm">{weight.toFixed(1)}%</span>
                        <div className="w-12 bg-muted rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${Math.min(weight * 2, 100)}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>

        <div className="mt-4 p-4 bg-muted/30 rounded-lg">
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-muted-foreground">Total Positions</div>
              <div className="font-semibold">{holdings.length}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Total Market Value</div>
              <div className="font-semibold">{formatCurrency(holdings.reduce((sum, h) => sum + h.marketValue, 0))}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Total Unrealized P&L</div>
              <div
                className={`font-semibold ${getPerformanceColor(holdings.reduce((sum, h) => sum + h.unrealizedGainLoss, 0))}`}
              >
                {formatCurrency(holdings.reduce((sum, h) => sum + h.unrealizedGainLoss, 0))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
