"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { formatPercent } from "@/lib/utils/formatters"
import type { Portfolio } from "@/lib/types"

interface RebalanceDialogProps {
  portfolio: Portfolio
  onRebalance: (newAllocation: Portfolio["allocation"]) => void
}

export function RebalanceDialog({ portfolio, onRebalance }: RebalanceDialogProps) {
  const [open, setOpen] = useState(false)
  const [allocation, setAllocation] = useState(portfolio.allocation)
  const [loading, setLoading] = useState(false)

  const totalAllocation = Object.values(allocation).reduce((sum, value) => sum + value, 0)
  const isValidAllocation = Math.abs(totalAllocation - 100) < 0.01

  const handleAllocationChange = (key: keyof Portfolio["allocation"], value: string) => {
    const numValue = Number.parseFloat(value) || 0
    setAllocation((prev) => ({
      ...prev,
      [key]: numValue,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValidAllocation) return

    setLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))
      onRebalance(allocation)
      setOpen(false)
    } catch (error) {
      console.error("Rebalancing failed:", error)
    } finally {
      setLoading(false)
    }
  }

  const allocationItems = [
    { key: "stocks" as const, label: "Stocks", color: "bg-blue-500" },
    { key: "bonds" as const, label: "Bonds", color: "bg-green-500" },
    { key: "cash" as const, label: "Cash", color: "bg-yellow-500" },
    { key: "alternatives" as const, label: "Alternatives", color: "bg-purple-500" },
  ]

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Rebalance Portfolio</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Portfolio Rebalancing</DialogTitle>
          <DialogDescription>
            Adjust your asset allocation to match your investment strategy and risk tolerance.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Current Allocation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {allocationItems.map((item) => (
                <div key={item.key} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{item.label}</span>
                    <span>{formatPercent(portfolio.allocation[item.key])}</span>
                  </div>
                  <Progress value={portfolio.allocation[item.key]} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Target Allocation</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {allocationItems.map((item) => (
                  <div key={item.key} className="space-y-2">
                    <Label htmlFor={item.key}>{item.label} (%)</Label>
                    <Input
                      id={item.key}
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      value={allocation[item.key]}
                      onChange={(e) => handleAllocationChange(item.key, e.target.value)}
                    />
                  </div>
                ))}

                <Alert variant={isValidAllocation ? "default" : "destructive"}>
                  <AlertDescription>
                    Total Allocation: {totalAllocation.toFixed(1)}%{!isValidAllocation && " (Must equal 100%)"}
                  </AlertDescription>
                </Alert>

                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={loading || !isValidAllocation}>
                    {loading ? "Rebalancing..." : "Execute Rebalancing"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
