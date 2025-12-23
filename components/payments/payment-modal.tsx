"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PLANS, type PlanId } from "@/lib/razorpay"
import { Check, Loader2, Lock, Shield } from "lucide-react"

interface PaymentModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  selectedPlan?: PlanId
  onSuccess?: () => void
}

declare global {
  interface Window {
    Razorpay: new (
      options: Record<string, unknown>,
    ) => {
      open: () => void
      on: (event: string, callback: () => void) => void
    }
  }
}

export function PaymentModal({ open, onOpenChange, selectedPlan = "lifetime", onSuccess }: PaymentModalProps) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [currentPlan, setCurrentPlan] = useState<PlanId>(selectedPlan)

  const plan = PLANS[currentPlan]

  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (typeof window !== "undefined" && window.Razorpay) {
        resolve(true)
        return
      }

      const script = document.createElement("script")
      script.src = "https://checkout.razorpay.com/v1/checkout.js"
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.body.appendChild(script)
    })
  }

  const handlePayment = async () => {
    setLoading(true)

    try {
      const scriptLoaded = await loadRazorpayScript()
      if (!scriptLoaded) {
        throw new Error("Razorpay SDK failed to load")
      }

      // Create order
      const orderResponse = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId: currentPlan,
          userId: user?.uid,
          email: user?.email,
        }),
      })

      const orderData = await orderResponse.json()

      if (!orderResponse.ok) {
        throw new Error(orderData.error || "Failed to create order")
      }

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "ResumeForge AI",
        description: `${plan.name} Plan`,
        order_id: orderData.orderId,
        prefill: {
          email: user?.email || "",
          name: user?.displayName || "",
        },
        theme: {
          color: "#10B981",
        },
        handler: async (response: {
          razorpay_payment_id: string
          razorpay_order_id: string
          razorpay_signature: string
        }) => {
          // Verify payment
          const verifyResponse = await fetch("/api/payments/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...response,
              planId: currentPlan,
              userId: user?.uid,
            }),
          })

          const verifyData = await verifyResponse.json()

          if (verifyData.success) {
            onSuccess?.()
            onOpenChange(false)
          }
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (error) {
      console.error("Payment error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Upgrade Your Plan</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Plan Selector */}
          <div className="flex gap-2">
            {(Object.keys(PLANS) as PlanId[]).map((planId) => (
              <button
                key={planId}
                onClick={() => setCurrentPlan(planId)}
                className={`flex-1 rounded-lg border p-3 text-center transition-all ${
                  currentPlan === planId ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                }`}
              >
                <p className="text-xs font-medium text-foreground">{PLANS[planId].name}</p>
                <p className="mt-1 text-lg font-bold text-foreground">₹{PLANS[planId].price}</p>
            {("popular" in PLANS[planId]) && (PLANS[planId] as any).popular && (

                  <Badge className="mt-1" variant="secondary">
                    Popular
                  </Badge>
                )}
              </button>
            ))}
          </div>

          {/* Features */}
          <div className="rounded-lg border border-border p-4">
            <h3 className="font-medium text-foreground">{plan.name} includes:</h3>
            <ul className="mt-3 space-y-2">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Payment Button */}
          <Button className="w-full gap-2" size="lg" onClick={handlePayment} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" />
                Pay ₹{plan.price}
              </>
            )}
          </Button>

          {/* Security Badge */}
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Shield className="h-4 w-4" />
            Secured by Razorpay. 100% safe payment.
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
