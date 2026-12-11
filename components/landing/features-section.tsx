import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: "📊",
    title: "Trade Execution",
    description:
      "Execute buy and sell orders with market and limit order support. Real-time tracking with institutional-grade reliability.",
  },
  {
    icon: "🔗",
    title: "Custodian Integration",
    description:
      "Seamless connections with Schwab, Fidelity, and E*TRADE. Automated sync and unified account management.",
  },
  {
    icon: "⚖️",
    title: "Portfolio Rebalancing",
    description:
      "Automated strategies to maintain target allocations. Precision rebalancing across all client portfolios.",
  },
  {
    icon: "📈",
    title: "Performance Analytics",
    description:
      "Attribution analysis, benchmark comparisons, and detailed reporting for institutional-grade insights.",
  },
  {
    icon: "📋",
    title: "Order Management",
    description: "Advanced OMS with complete tracking, execution history, and settlement status for every transaction.",
  },
  {
    icon: "🔒",
    title: "Enterprise Security",
    description: "Bank-grade infrastructure with SOC 2 compliance, encryption, and comprehensive audit trails.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-muted/20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-5 text-balance tracking-tight">
            Enterprise wealth management
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Everything wealth advisors need to execute trades, manage custodians, and serve clients with
            institutional-grade tools.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-border bg-card hover:border-primary/20 transition-all duration-300 professional-shadow hover:elevated-shadow group"
            >
              <CardContent className="p-7">
                <div className="text-4xl mb-4 transition-transform group-hover:scale-110 duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
