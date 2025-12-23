"use client"

import { useResumeStore } from "@/lib/store/resume-store"
import { ModernTemplate } from "@/components/builder/templates/modern-template"
import { ClassicTemplate } from "@/components/builder/templates/classic-template"
import { MinimalTemplate } from "@/components/builder/templates/minimal-template"
import { ProfessionalTemplate } from "@/components/builder/templates/professional-template"
import { CreativeTemplate } from "@/components/builder/templates/creative-template"

interface ResumePreviewProps {
  zoom: number
}

export function ResumePreview({ zoom }: ResumePreviewProps) {
  const { resumeData } = useResumeStore()
  const { templateId } = resumeData

  const renderTemplate = () => {
    switch (templateId) {
      case "classic":
        return <ClassicTemplate data={resumeData} />
      case "minimal":
        return <MinimalTemplate data={resumeData} />
      case "professional":
        return <ProfessionalTemplate data={resumeData} />
      case "creative":
        return <CreativeTemplate data={resumeData} />
      case "modern":
      default:
        return <ModernTemplate data={resumeData} />
    }
  }

  return (
    <div className="origin-top transition-transform duration-200" style={{ transform: `scale(${zoom / 100})` }}>
      <div
        className="bg-white shadow-xl"
        style={{
          width: "210mm",
          minHeight: "297mm",
          padding: "20mm",
        }}
      >
        {renderTemplate()}
      </div>
    </div>
  )
}
