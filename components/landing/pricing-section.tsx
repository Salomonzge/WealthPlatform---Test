"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const plans = [
  {
    name: "Starter",
    price: "$299",
    description: "Perfect for independent advisors",
    features: [
      "Up to 50 client accounts",
      "Basic portfolio analytics",
      "Client portal access",
      "Email support",
      "Mobile app access",
    ],
  },
  {
    name: "Professional",
    price: "$799",
    description: "For growing wealth management firms",
    features: [
      "Up to 200 client accounts",
      "Advanced analytics & reporting",
      "Custom branding",
      "Priority support",
      "API access",
      "Automated rebalancing",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large institutions",
    features: [
      "Unlimited client accounts",
      "White-label solution",
      "Dedicated account manager",
      "24/7 phone support",
      "Custom integrations",
      "SLA guarantee",
    ],
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="inline-flex items-center gap-2 mb-6">
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
              />
            </svg>
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Pricing</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-foreground mb-6 text-balance">
            Simple, transparent pricing
          </h2>
          <p className="text-xl text-foreground/60 text-pretty">
            Choose the plan that fits your business. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative group hover:-translate-y-2 transition-all duration-300 ${
                plan.popular ? "border-primary shadow-lg scale-105" : "border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="bg-primary text-primary-foreground text-xs font-semibold px-4 py-1.5 rounded-sm shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <CardHeader className="relative z-10">
                <CardTitle className="text-2xl font-serif font-semibold">{plan.name}</CardTitle>
                <CardDescription className="text-base">{plan.description}</CardDescription>
                <div className="mt-6">
                  <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-foreground/60 text-lg">/month</span>}
                </div>
              </CardHeader>

              <CardContent className="relative z-10">
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-foreground font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="relative z-10">
                <Button
                  asChild
                  className={`w-full h-12 text-base font-medium rounded-sm ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-accent"
                      : "bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                >
                  <Link href="/login">{plan.price === "Custom" ? "Contact Sales" : "Start Free Trial"}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
