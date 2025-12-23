import { NextResponse } from "next/server"
import Razorpay from "razorpay"
import { PLANS, type PlanId } from "@/lib/razorpay"
import { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } from "@/lib/razorpay-server"

const razorpay = new Razorpay({
  key_id: RAZORPAY_KEY_ID,
  key_secret: RAZORPAY_KEY_SECRET,
})

export async function POST(request: Request) {
  try {
    const { planId, userId, email } = await request.json()

    if (!planId || !PLANS[planId as PlanId]) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 })
    }

    const plan = PLANS[planId as PlanId]

    const order = await razorpay.orders.create({
      amount: plan.price * 100, // Convert to paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      notes: {
        planId,
        userId: userId || "guest",
        email: email || "",
      },
    })

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      planName: plan.name,
      keyId: RAZORPAY_KEY_ID,
    })
  } catch (error) {
    console.error("Error creating order:", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}
