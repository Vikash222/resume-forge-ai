// Razorpay configuration - shared types and plans only

export const PLANS = {
  single: {
    id: "single",
    name: "Single Resume",
    price: 49,
    priceId: "plan_single",
    features: ["1 resume download (PDF)", "All templates access", "Basic ATS score check", "Live preview editor"],
  },
  lifetime: {
    id: "lifetime",
    name: "Lifetime Pro",
    price: 199,
    priceId: "plan_lifetime",
    features: [
      "Unlimited resume downloads",
      "All premium templates",
      "AI ATS review & feedback",
      "Portfolio website generator",
      "Custom subdomain",
      "Priority support",
    ],
    popular: true,
  },
  ai_unlimited: {
    id: "ai_unlimited",
    name: "AI Unlimited",
    price: 299,
    priceId: "plan_ai_unlimited",
    features: [
      "Everything in Lifetime Pro",
      "Unlimited AI rewrites",
      "Bullet point optimization",
      "Skill gap analysis",
      "Industry-specific suggestions",
      "Resume version history",
    ],
  },
} as const

export type PlanId = keyof typeof PLANS

export interface RazorpayOrder {
  id: string
  amount: number
  currency: string
  receipt: string
}

export interface RazorpayPaymentResponse {
  razorpay_payment_id: string
  razorpay_order_id: string
  razorpay_signature: string
}
