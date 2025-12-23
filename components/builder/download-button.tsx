"use client"

import { useState } from "react"
import { useUserStore } from "@/lib/store/user-store"
import { Button } from "@/components/ui/button"
import { PaymentModal } from "@/components/payments/payment-modal"
import { Download, Loader2, Lock } from "lucide-react"

export function DownloadButton() {
  const { isPremium, downloadsRemaining } = useUserStore()
  const [loading, setLoading] = useState(false)
  const [showPayment, setShowPayment] = useState(false)

  const handleDownload = async () => {
    if (!isPremium && downloadsRemaining <= 0) {
      setShowPayment(true)
      return
    }

    setLoading(true)

    // Simulate PDF generation
    setTimeout(() => {
      // In production, this would call an API to generate PDF with Puppeteer
      alert("PDF download would start here. In production, this calls the server-side PDF generator.")
      setLoading(false)
    }, 2000)
  }

  const needsUpgrade = !isPremium && downloadsRemaining <= 0

  return (
    <>
      <Button size="sm" className="gap-2" onClick={handleDownload} disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="hidden sm:inline">Generating...</span>
          </>
        ) : needsUpgrade ? (
          <>
            <Lock className="h-4 w-4" />
            <span className="hidden sm:inline">Upgrade to Download</span>
          </>
        ) : (
          <>
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Download PDF</span>
          </>
        )}
      </Button>

      <PaymentModal
        open={showPayment}
        onOpenChange={setShowPayment}
        selectedPlan="single"
        onSuccess={() => {
          setShowPayment(false)
          handleDownload()
        }}
      />
    </>
  )
}
