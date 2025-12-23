"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useResumeStore, type ResumeData } from "@/lib/store/resume-store"
import { usePortfolioStore } from "@/lib/store/portfolio-store"
import { MinimalPortfolio } from "./templates/minimal-portfolio"
import { ModernPortfolio } from "./templates/modern-portfolio"
import { CreativePortfolio } from "./templates/creative-portfolio"
import { DeveloperPortfolio } from "./templates/developer-portfolio"
import { ElegantPortfolio } from "./templates/elegant-portfolio"

interface PortfolioViewProps {
  slug: string
}

export function PortfolioView({ slug }: PortfolioViewProps) {
  const { resumeData } = useResumeStore()
  const { selectedTemplate } = usePortfolioStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  const templates: Record<string, React.ComponentType<{ data: ResumeData }>> = {
    minimal: MinimalPortfolio,
    modern: ModernPortfolio,
    creative: CreativePortfolio,
    developer: DeveloperPortfolio,
    elegant: ElegantPortfolio,
  }

  const SelectedTemplate = templates[selectedTemplate] || ModernPortfolio

  return <SelectedTemplate data={resumeData} />
}
