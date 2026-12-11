"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="border border-border rounded-sm p-12 lg:p-16 bg-background">
            <div className="inline-flex items-center gap-2 mb-6">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                />
              </svg>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Get Started Today</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-foreground mb-6 text-balance">
              Ready to transform your wealth management?
            </h2>

            <p className="text-xl text-foreground/60 mb-10 max-w-2xl mx-auto text-pretty">
              Join hundreds of wealth managers who trust WealthPower to power their operations. Start your free trial today
              and experience the future of portfolio management.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button
                size="lg"
                asChild
                className="bg-primary text-primary-foreground hover:bg-accent h-14 px-10 text-lg font-medium rounded-sm"
              >
                <Link href="/login" className="flex items-center gap-2">
                  Get Started Free
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="h-14 px-10 text-lg font-medium rounded-sm border-border hover:bg-muted bg-transparent"
              >
                <Link href="#pricing">View Pricing</Link>
              </Button>
            </div>

            <p className="text-sm text-foreground/60 mt-8 flex items-center justify-center gap-6 flex-wrap">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                No credit card required
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                14-day free trial
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Cancel anytime
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
