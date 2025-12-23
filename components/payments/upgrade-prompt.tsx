"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PaymentModal } from "@/components/payments/payment-modal"
import type { PlanId } from "@/lib/razorpay"
import { Crown, Sparkles, Zap } from "lucide-react"

interface UpgradePromptProps {
  feature: "pdf" | "ai" | "portfolio"
  onUpgradeSuccess?: () => void
}

const featureConfig = {
  pdf: {
    icon: Crown,
    title: "Download Your Resume",
    description: "Get a professionally formatted PDF of your resume",
    plan: "single" as PlanId,
    color: "amber",
  },
  ai: {
    icon: Sparkles,
    title: "AI-Powered Feedback",
    description: "Get personalized suggestions to improve your resume",
    plan: "ai_unlimited" as PlanId,
    color: "emerald",
  },
  portfolio: {
    icon: Zap,
    title: "Generate Portfolio",
    description: "Create a stunning portfolio website from your resume",
    plan: "lifetime" as PlanId,
    color: "blue",
  },
}

export function UpgradePrompt({ feature, onUpgradeSuccess }: UpgradePromptProps) {
  const [showPayment, setShowPayment] = useState(false)
  const config = featureConfig[feature]
  const Icon = config.icon

  return (
    <>
      <Card className="border-primary/50 bg-gradient-to-br from-primary/5 to-transparent">
        <CardContent className="flex flex-col items-center p-6 text-center">
          <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-${config.color}-500/10`}>
            <Icon className={`h-6 w-6 text-${config.color}-500`} />
          </div>
          <h3 className="text-lg font-semibold text-foreground">{config.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{config.description}</p>
          <Button className="mt-4 w-full" onClick={() => setShowPayment(true)}>
            Upgrade Now
          </Button>
        </CardContent>
      </Card>

      <PaymentModal
        open={showPayment}
        onOpenChange={setShowPayment}
        selectedPlan={config.plan}
        onSuccess={onUpgradeSuccess}
      />
    </>
  )
}
