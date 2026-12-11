"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-16 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.88_0.008_85_/_0.1)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.88_0.008_85_/_0.1)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 mb-8">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm font-medium text-foreground">Trusted by 500+ wealth advisors</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] text-balance text-foreground tracking-tight">
            Institutional Wealth
            <br />
            Management Platform
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed text-pretty">
            Execute trades, connect custodians, and manage portfolios with enterprise-grade tools. Built for wealth
            managers who demand precision and reliability.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 text-base font-semibold professional-shadow transition-all hover:scale-[1.02]"
            >
              <Link href="/questionnaire">Start Assessment</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="h-12 px-8 text-base font-semibold border-border hover:bg-muted/50 transition-all bg-transparent"
            >
              <Link href="#features">Explore Platform</Link>
            </Button>
          </div>

          <div className="mt-16 pt-8 border-t border-border/50">
            <p className="text-sm text-muted-foreground mb-6">Integrated with leading custodians</p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
              <span className="text-lg font-semibold text-foreground">Schwab</span>
              <span className="text-lg font-semibold text-foreground">Fidelity</span>
              <span className="text-lg font-semibold text-foreground">E*TRADE</span>
              <span className="text-lg font-semibold text-foreground">TD Ameritrade</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
