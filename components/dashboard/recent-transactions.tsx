"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatCurrency, formatDate } from "@/lib/utils/formatters"
import type { Transaction } from "@/lib/types"

interface RecentTransactionsProps {
  transactions: Transaction[]
  limit?: number
}

export function RecentTransactions({ transactions, limit = 5 }: RecentTransactionsProps) {
  const recentTransactions = transactions
    .sort((a, b) => new Date(b.executedAt).getTime() - new Date(a.executedAt).getTime())
    .slice(0, limit)

  const getTransactionTypeColor = (type: Transaction["type"]) => {
    switch (type) {
      case "buy":
        return "bg-green-100 text-green-800"
      case "sell":
        return "bg-red-100 text-red-800"
      case "dividend":
        return "bg-blue-100 text-blue-800"
      case "deposit":
        return "bg-emerald-100 text-emerald-800"
      case "withdrawal":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTransactionIcon = (type: Transaction["type"]) => {
    switch (type) {
      case "buy":
        return "↗"
      case "sell":
        return "↘"
      case "dividend":
        return "💰"
      case "deposit":
        return "⬇"
      case "withdrawal":
        return "⬆"
      default:
        return "•"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentTransactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="text-lg">{getTransactionIcon(transaction.type)}</div>
                <div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className={getTransactionTypeColor(transaction.type)}>
                      {transaction.type.toUpperCase()}
                    </Badge>
                    {transaction.symbol && <span className="font-medium text-sm">{transaction.symbol}</span>}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{transaction.description}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(new Date(transaction.executedAt))}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium">
                  {transaction.type === "sell" || transaction.type === "withdrawal" ? "-" : "+"}
                  {formatCurrency(Math.abs(transaction.amount))}
                </div>
                {transaction.quantity && (
                  <div className="text-xs text-muted-foreground">
                    {transaction.quantity} shares @ {formatCurrency(transaction.price || 0)}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
