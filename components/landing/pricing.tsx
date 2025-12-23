import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Single Resume",
    price: "49",
    description: "Perfect for a quick job application",
    features: ["1 resume download (PDF)", "All templates access", "Basic ATS score check", "Live preview editor"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Lifetime Pro",
    price: "199",
    description: "Best value for serious job seekers",
    features: [
      "Unlimited resume downloads",
      "All premium templates",
      "AI ATS review & feedback",
      "Portfolio website generator",
      "Custom subdomain",
      "Priority support",
    ],
    cta: "Go Pro",
    popular: true,
  },
  {
    name: "AI Unlimited",
    price: "299",
    description: "Maximum AI power for your career",
    features: [
      "Everything in Lifetime Pro",
      "Unlimited AI rewrites",
      "Bullet point optimization",
      "Skill gap analysis",
      "Industry-specific suggestions",
      "Resume version history",
    ],
    cta: "Unlock AI",
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="border-t border-border py-20 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Simple, transparent pricing</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose the plan that fits your needs. No hidden fees, no subscriptions.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-xl border ${
                plan.popular
                  ? "border-emerald-500 bg-gradient-to-b from-emerald-500/10 to-transparent"
                  : "border-border bg-card"
              } p-8`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-3 py-1 text-xs font-medium text-emerald-950">
                  Most Popular
                </span>
              )}

              <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-foreground">₹{plan.price}</span>
                <span className="text-sm text-muted-foreground">one-time</span>
              </div>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="h-5 w-5 shrink-0 text-emerald-500" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button className="mt-8 w-full" variant={plan.popular ? "default" : "outline"} asChild>
                <Link href="/signup">{plan.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
