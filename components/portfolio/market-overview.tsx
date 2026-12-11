"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatCurrency, formatCompactNumber, getPerformanceColor } from "@/lib/utils/formatters"
import { mockMarketData } from "@/lib/mock-data"

export function MarketOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Symbol</TableHead>
              <TableHead>Name</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Change</TableHead>
              <TableHead className="text-right">Volume</TableHead>
              <TableHead className="text-right">Market Cap</TableHead>
              <TableHead className="text-right">P/E</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockMarketData.map((stock) => (
              <TableRow key={stock.symbol}>
                <TableCell className="font-medium">{stock.symbol}</TableCell>
                <TableCell className="max-w-[200px] truncate">{stock.name}</TableCell>
                <TableCell className="text-right">{formatCurrency(stock.price)}</TableCell>
                <TableCell className="text-right">
                  <div className={getPerformanceColor(stock.change)}>
                    <div>
                      {stock.change >= 0 ? "+" : ""}
                      {formatCurrency(stock.change)}
                    </div>
                    <div className="text-xs">({stock.changePercent.toFixed(2)}%)</div>
                  </div>
                </TableCell>
                <TableCell className="text-right">{formatCompactNumber(stock.volume)}</TableCell>
                <TableCell className="text-right">
                  {stock.marketCap > 0 ? formatCompactNumber(stock.marketCap) : "N/A"}
                </TableCell>
                <TableCell className="text-right">{stock.pe > 0 ? stock.pe.toFixed(1) : "N/A"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
