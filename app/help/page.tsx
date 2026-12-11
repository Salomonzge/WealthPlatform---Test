"use client"

import { useState } from "react"
import { AuthGuard } from "@/components/auth/auth-guard"
import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { MessageCircle, Mail, Phone, BookOpen, Video, FileQuestion } from "lucide-react"

export default function HelpPage() {
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmitTicket = () => {
    if (!subject || !message) {
      alert("Please fill in all fields")
      return
    }
    alert("Support ticket submitted successfully! We'll get back to you within 24 hours.")
    setSubject("")
    setMessage("")
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto py-6 space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Help & Support</h1>
            <p className="text-muted-foreground">
              Get assistance with WealthPower platform features and functionality.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="cursor-pointer hover:border-primary transition-colors">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <CardTitle>Documentation</CardTitle>
                </div>
                <CardDescription>Browse our comprehensive guides and tutorials</CardDescription>
              </CardHeader>
            </Card>

            <Card className="cursor-pointer hover:border-primary transition-colors">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-primary" />
                  <CardTitle>Video Tutorials</CardTitle>
                </div>
                <CardDescription>Watch step-by-step video guides</CardDescription>
              </CardHeader>
            </Card>

            <Card className="cursor-pointer hover:border-primary transition-colors">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <CardTitle>Live Chat</CardTitle>
                </div>
                <CardDescription>Chat with our support team in real-time</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Contact Support</CardTitle>
                <CardDescription>Submit a support ticket and we'll get back to you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Brief description of your issue"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Provide details about your question or issue..."
                    rows={6}
                  />
                </div>
                <Button className="w-full" onClick={handleSubmitTicket}>
                  Submit Ticket
                </Button>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>support@wealthpower.com</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>+1 (800) 123-4567</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <FileQuestion className="h-5 w-5" />
                  <CardTitle>Frequently Asked Questions</CardTitle>
                </div>
                <CardDescription>Quick answers to common questions</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>How do I connect my custodian account?</AccordionTrigger>
                    <AccordionContent>
                      Navigate to Portfolio → Custodian Connections tab, click "Add Custodian", select your provider,
                      and enter your API credentials. The platform will automatically sync your holdings.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>How do I execute a trade?</AccordionTrigger>
                    <AccordionContent>
                      Go to Portfolio page, click "New Trade", select the security, enter the quantity and order type,
                      review the details, and click "Execute Trade". The order will be sent to your connected custodian.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>How do I generate a report?</AccordionTrigger>
                    <AccordionContent>
                      Visit the Reports page, select the report type you need (Performance, Tax Summary, etc.), choose
                      your date range, and click "Generate Report". The report will be available for download in PDF or
                      Excel format.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4">
                    <AccordionTrigger>Can I customize my dashboard?</AccordionTrigger>
                    <AccordionContent>
                      Yes! Go to Settings → Preferences to customize your currency, date format, and notification
                      preferences. More dashboard customization options are coming soon.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-5">
                    <AccordionTrigger>Is my data secure?</AccordionTrigger>
                    <AccordionContent>
                      Absolutely. We use bank-level encryption (AES-256), secure API connections, and never store your
                      brokerage passwords. Enable two-factor authentication in Settings for additional security.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
