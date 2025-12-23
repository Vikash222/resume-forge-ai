"use client"

import { useState } from "react"
import { useUserStore } from "@/lib/store/user-store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PaymentModal } from "@/components/payments/payment-modal"
import { PLANS } from "@/lib/razorpay"
import { Crown, Check, Sparkles } from "lucide-react"

export function SubscriptionCard() {
  const { plan, isPremium } = useUserStore()
  const [showPayment, setShowPayment] = useState(false)

  const currentPlan = PLANS[plan as keyof typeof PLANS] || null

  return (
    <>
      <Card className={isPremium ? "border-primary bg-gradient-to-br from-primary/5 to-transparent" : ""}>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Crown className={`h-5 w-5 ${isPremium ? "text-amber-500" : "text-muted-foreground"}`} />
              Subscription
            </span>
            <Badge variant={isPremium ? "default" : "secondary"}>{isPremium ? currentPlan?.name : "Free"}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {isPremium && currentPlan ? (
            <>
              <p className="text-sm text-muted-foreground">You have access to all {currentPlan.name} features:</p>
              <ul className="space-y-2">
                {currentPlan.features.slice(0, 4).map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              {plan !== "ai_unlimited" && (
                <Button variant="outline" className="w-full gap-2 bg-transparent" onClick={() => setShowPayment(true)}>
                  <Sparkles className="h-4 w-4" />
                  Upgrade to AI Unlimited
                </Button>
              )}
            </>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">
                Upgrade to unlock premium features like unlimited downloads, AI feedback, and portfolio websites.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  Unlimited PDF downloads
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  AI-powered feedback
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  Portfolio website
                </li>
              </ul>
              <Button className="w-full gap-2" onClick={() => setShowPayment(true)}>
                <Crown className="h-4 w-4" />
                Upgrade Now
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      <PaymentModal open={showPayment} onOpenChange={setShowPayment} selectedPlan="lifetime" />
    </>
  )
}
