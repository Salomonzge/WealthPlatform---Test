"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { CustodianConnection } from "@/lib/types"

export function CustodianConnections() {
  const [connections, setConnections] = useState<CustodianConnection[]>([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [custodian, setCustodian] = useState("")
  const [apiKey, setApiKey] = useState("")
  const [accountNumber, setAccountNumber] = useState("")

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // TODO: Implement API call to connect with custodian
      // const response = await fetch("/api/custodian/connect", {
      //   method: "POST",
      //   body: JSON.stringify({ custodian, apiKey, accountNumber }),
      // })

      console.log("[v0] Connecting to custodian:", { custodian, accountNumber })
      
      const newConnection: CustodianConnection = {
        id: `conn-${Date.now()}`,
        userId: "current-user",
        custodianName: custodian,
        accountNumber,
        status: "connected",
        lastSync: new Date(),
        isActive: true,
      }

      setConnections((prev) => [...prev, newConnection])
      setOpen(false)
      setCustodian("")
      setApiKey("")
      setAccountNumber("")
    } finally {
      setLoading(false)
    }
  }

  const handleDisconnect = async (connectionId: string) => {
    // TODO: Implement API call to disconnect custodian
    setConnections((prev) => prev.filter((c) => c.id !== connectionId))
  }

  const handleSync = async (connectionId: string) => {
    console.log("[v0] Syncing with custodian:", connectionId)
    // TODO: Implement API call to sync data from custodian
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Custodian Connections</CardTitle>
            <CardDescription>Manage connections with your custodian partners and data providers</CardDescription>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>Add Connection</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Connect Custodian</DialogTitle>
                <DialogDescription>Add a new custodian or data provider connection</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleConnect} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="custodian">Custodian Name</Label>
                  <Input
                    id="custodian"
                    placeholder="e.g., Schwab, Fidelity, E*TRADE"
                    value={custodian}
                    onChange={(e) => setCustodian(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="account">Account Number</Label>
                  <Input
                    id="account"
                    placeholder="Your custodian account number"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apiKey">API Key</Label>
                  <Input
                    id="apiKey"
                    type="password"
                    placeholder="Your custodian API key"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    required
                  />
                </div>
                <Alert>
                  <AlertDescription>
                    Your API credentials are encrypted and stored securely. Never share your credentials.
                  </AlertDescription>
                </Alert>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={loading}>
                    {loading ? "Connecting..." : "Connect"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          {connections.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No custodian connections yet. Add one to start syncing data.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {connections.map((conn) => (
                <div key={conn.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium">{conn.custodianName}</h4>
                    <p className="text-sm text-muted-foreground">Account: {conn.accountNumber}</p>
                    <p className="text-xs text-muted-foreground">Last sync: {conn.lastSync.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={conn.status === "connected" ? "default" : "secondary"}>{conn.status}</Badge>
                    <Button size="sm" variant="outline" onClick={() => handleSync(conn.id)}>
                      Sync
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => handleDisconnect(conn.id)} className="text-destructive">
                      Disconnect
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
