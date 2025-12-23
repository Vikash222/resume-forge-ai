"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Edit3, Sparkles, ArrowRight, Check } from "lucide-react"

type CreationMethod = "manual" | "ai" | null

export default function OnboardingPage() {
  const [selectedMethod, setSelectedMethod] = useState<CreationMethod>(null)
  const router = useRouter()

  const handleContinue = () => {
    if (selectedMethod === "manual") {
      router.push("/builder")
    } else if (selectedMethod === "ai") {
      router.push("/builder?mode=ai")
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          How would you like to create your resume?
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">Choose your preferred method to get started</p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Card
            className={`cursor-pointer transition-all hover:border-primary ${
              selectedMethod === "manual" ? "border-2 border-primary bg-primary/5" : ""
            }`}
            onClick={() => setSelectedMethod("manual")}
          >
            <CardHeader className="pb-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                <Edit3 className="h-7 w-7 text-foreground" />
              </div>
              <CardTitle className="mt-4">Manual Entry</CardTitle>
              <CardDescription>Fill in your details step by step with our intuitive form editor</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-left text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-500" />
                  Full control over content
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-500" />
                  Live preview as you type
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-500" />
                  Best for detailed resumes
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card
            className={`cursor-pointer transition-all hover:border-primary ${
              selectedMethod === "ai" ? "border-2 border-primary bg-primary/5" : ""
            }`}
            onClick={() => setSelectedMethod("ai")}
          >
            <CardHeader className="pb-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10">
                <Sparkles className="h-7 w-7 text-emerald-500" />
              </div>
              <CardTitle className="mt-4">AI-Generated</CardTitle>
              <CardDescription>Let AI create a resume based on your role and experience</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-left text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-500" />
                  Quick and effortless
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-500" />
                  Professional bullet points
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-500" />
                  Edit and customize later
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <Button size="lg" className="mt-10 gap-2" onClick={handleContinue} disabled={!selectedMethod}>
          Continue
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
