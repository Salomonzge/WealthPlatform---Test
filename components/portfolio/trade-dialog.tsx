"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { formatCurrency } from "@/lib/utils/formatters"
import { mockMarketData } from "@/lib/mock-data"
import type { Transaction } from "@/lib/types"

interface TradeDialogProps {
  portfolioId: string
  onTradeExecuted: (trade: Partial<Transaction>) => void
}

export function TradeDialog({ portfolioId, onTradeExecuted }: TradeDialogProps) {
  const [open, setOpen] = useState(false)
  const [tradeType, setTradeType] = useState<"buy" | "sell">("buy")
  const [symbol, setSymbol] = useState("")
  const [quantity, setQuantity] = useState("")
  const [orderType, setOrderType] = useState<"market" | "limit">("market")
  const [limitPrice, setLimitPrice] = useState("")
  const [loading, setLoading] = useState(false)

  const selectedStock = mockMarketData.find((stock) => stock.symbol === symbol)
  const totalValue = selectedStock && quantity ? selectedStock.price * Number.parseInt(quantity) : 0

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const trade: Partial<Transaction> = {
        portfolioId,
        type: tradeType,
        symbol,
        quantity: Number.parseInt(quantity),
        price: orderType === "market" ? selectedStock?.price : Number.parseFloat(limitPrice),
        amount: totalValue,
        fee: 9.95,
        description: `${tradeType.toUpperCase()} ${quantity} shares of ${symbol}`,
        executedAt: new Date(),
        createdAt: new Date(),
      }

      onTradeExecuted(trade)
      setOpen(false)

      // Reset form
      setSymbol("")
      setQuantity("")
      setLimitPrice("")
    } catch (error) {
      console.error("Trade execution failed:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Place Trade</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Place Trade Order</DialogTitle>
          <DialogDescription>Execute a buy or sell order for your portfolio.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="trade-type">Order Type</Label>
              <Select value={tradeType} onValueChange={(value: "buy" | "sell") => setTradeType(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="buy">Buy</SelectItem>
                  <SelectItem value="sell">Sell</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="symbol">Symbol</Label>
              <Select value={symbol} onValueChange={setSymbol}>
                <SelectTrigger>
                  <SelectValue placeholder="Select symbol" />
                </SelectTrigger>
                <SelectContent>
                  {mockMarketData.map((stock) => (
                    <SelectItem key={stock.symbol} value={stock.symbol}>
                      {stock.symbol} - {stock.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {selectedStock && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{selectedStock.name}</CardTitle>
                <CardDescription>{selectedStock.symbol}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Current Price</span>
                  <span className="font-medium">{formatCurrency(selectedStock.price)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Change</span>
                  <span className={`font-medium ${selectedStock.change >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {selectedStock.change >= 0 ? "+" : ""}
                    {formatCurrency(selectedStock.change)} ({selectedStock.changePercent.toFixed(2)}%)
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Number of shares"
              min="1"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="order-type">Execution</Label>
              <Select value={orderType} onValueChange={(value: "market" | "limit") => setOrderType(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="market">Market Order</SelectItem>
                  <SelectItem value="limit">Limit Order</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {orderType === "limit" && (
              <div className="space-y-2">
                <Label htmlFor="limit-price">Limit Price</Label>
                <Input
                  id="limit-price"
                  type="number"
                  step="0.01"
                  value={limitPrice}
                  onChange={(e) => setLimitPrice(e.target.value)}
                  placeholder="0.00"
                  required
                />
              </div>
            )}
          </div>

          {totalValue > 0 && (
            <Alert>
              <AlertDescription>
                <div className="flex justify-between items-center">
                  <span>Estimated Total:</span>
                  <span className="font-medium">{formatCurrency(totalValue + 9.95)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>Trading Fee:</span>
                  <span>{formatCurrency(9.95)}</span>
                </div>
              </AlertDescription>
            </Alert>
          )}

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading || !symbol || !quantity}>
              {loading ? "Executing..." : `${tradeType === "buy" ? "Buy" : "Sell"} ${symbol}`}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
