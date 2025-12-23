"use client"

import { useResumeStore } from "@/lib/store/resume-store"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"
import { ModernTemplate } from "@/components/builder/templates/modern-template"
import { ClassicTemplate } from "@/components/builder/templates/classic-template"
import { MinimalTemplate } from "@/components/builder/templates/minimal-template"
import { ProfessionalTemplate } from "@/components/builder/templates/professional-template"
import { CreativeTemplate } from "@/components/builder/templates/creative-template"

export function MobilePreviewModal() {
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
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 md:hidden bg-transparent">
          <Eye className="h-4 w-4" />
          Preview
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-[95vw] overflow-auto p-0">
        <DialogHeader className="border-b border-border p-4">
          <DialogTitle>Resume Preview</DialogTitle>
        </DialogHeader>
        <div className="overflow-auto p-4">
          <div
            className="mx-auto bg-white shadow-lg"
            style={{
              width: "210mm",
              minHeight: "297mm",
              padding: "15mm",
              transform: "scale(0.4)",
              transformOrigin: "top left",
            }}
          >
            {renderTemplate()}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
