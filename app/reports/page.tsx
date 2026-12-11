"use client"

import { useState } from "react"
import { AuthGuard } from "@/components/auth/auth-guard"
import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Calendar, Download, FileText, TrendingUp, PieChart, BarChart3 } from "lucide-react"

export default function ReportsPage() {
  const [generating, setGenerating] = useState(false)

  const handleGenerateReport = async (type: string) => {
    setGenerating(true)
    // Simulate API call to generate report
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setGenerating(false)
    alert(`${type} report generated successfully!`)
  }

  const recentReports = [
    { id: 1, name: "Monthly Portfolio Performance", date: "2024-01-15", type: "Performance", status: "Ready" },
    { id: 2, name: "Q4 Tax Summary", date: "2024-01-10", type: "Tax", status: "Ready" },
    { id: 3, name: "Annual Review 2023", date: "2024-01-05", type: "Annual", status: "Ready" },
    { id: 4, name: "Risk Analysis Report", date: "2023-12-28", type: "Risk", status: "Ready" },
  ]

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto py-6 space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Reports & Documents</h1>
            <p className="text-muted-foreground">
              Generate comprehensive reports, statements, and compliance documents.
            </p>
          </div>

          <Tabs defaultValue="generate" className="space-y-6">
            <TabsList>
              <TabsTrigger value="generate">Generate Reports</TabsTrigger>
              <TabsTrigger value="history">Report History</TabsTrigger>
              <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
            </TabsList>

            <TabsContent value="generate" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      <CardTitle>Performance Report</CardTitle>
                    </div>
                    <CardDescription>
                      Detailed portfolio performance analysis with returns, benchmarks, and attribution
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      className="w-full"
                      onClick={() => handleGenerateReport("Performance")}
                      disabled={generating}
                    >
                      {generating ? "Generating..." : "Generate Report"}
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <PieChart className="h-5 w-5 text-primary" />
                      <CardTitle>Asset Allocation</CardTitle>
                    </div>
                    <CardDescription>
                      Current allocation breakdown by asset class, sector, and geography
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      className="w-full"
                      onClick={() => handleGenerateReport("Asset Allocation")}
                      disabled={generating}
                    >
                      {generating ? "Generating..." : "Generate Report"}
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-primary" />
                      <CardTitle>Risk Analysis</CardTitle>
                    </div>
                    <CardDescription>
                      Comprehensive risk metrics including VaR, volatility, and stress tests
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      className="w-full"
                      onClick={() => handleGenerateReport("Risk Analysis")}
                      disabled={generating}
                    >
                      {generating ? "Generating..." : "Generate Report"}
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      <CardTitle>Tax Summary</CardTitle>
                    </div>
                    <CardDescription>
                      Realized gains/losses, dividends, and tax-loss harvesting opportunities
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      className="w-full"
                      onClick={() => handleGenerateReport("Tax Summary")}
                      disabled={generating}
                    >
                      {generating ? "Generating..." : "Generate Report"}
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      <CardTitle>Monthly Statement</CardTitle>
                    </div>
                    <CardDescription>Complete portfolio statement with all transactions and holdings</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      className="w-full"
                      onClick={() => handleGenerateReport("Monthly Statement")}
                      disabled={generating}
                    >
                      {generating ? "Generating..." : "Generate Report"}
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      <CardTitle>Custom Report</CardTitle>
                    </div>
                    <CardDescription>Build your own report with custom metrics and date ranges</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      className="w-full"
                      onClick={() => handleGenerateReport("Custom Report")}
                      disabled={generating}
                    >
                      {generating ? "Generating..." : "Generate Report"}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="history" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Reports</CardTitle>
                  <CardDescription>Download previously generated reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentReports.map((report) => (
                      <div
                        key={report.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <FileText className="h-8 w-8 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{report.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {report.date} • {report.type}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant="secondary">{report.status}</Badge>
                          <Button size="sm" variant="outline">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="scheduled" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Scheduled Reports</CardTitle>
                  <CardDescription>Manage automated report generation schedules</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No Scheduled Reports</h3>
                    <p className="text-muted-foreground mb-4">
                      Set up automated report generation to receive regular updates
                    </p>
                    <Button>Create Schedule</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </AuthGuard>
  )
}
