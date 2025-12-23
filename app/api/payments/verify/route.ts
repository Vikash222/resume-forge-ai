import { NextResponse } from "next/server"
import crypto from "crypto"
import { RAZORPAY_KEY_SECRET } from "@/lib/razorpay-server"

export async function POST(request: Request) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, planId, userId } = await request.json()

    // Verify signature
    const body = razorpay_order_id + "|" + razorpay_payment_id
    const expectedSignature = crypto.createHmac("sha256", RAZORPAY_KEY_SECRET).update(body).digest("hex")

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
    }

    // Here you would typically:
    // 1. Update user's subscription status in database
    // 2. Store payment details
    // 3. Send confirmation email

    // For now, we'll return success
    return NextResponse.json({
      success: true,
      paymentId: razorpay_payment_id,
      planId,
    })
  } catch (error) {
    console.error("Error verifying payment:", error)
    return NextResponse.json({ error: "Payment verification failed" }, { status: 500 })
  }
}
