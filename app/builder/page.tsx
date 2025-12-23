"use client"

import { useState } from "react"
import { BuilderHeader } from "@/components/builder/builder-header"
import { ResumeEditor } from "@/components/builder/resume-editor"
import { ResumePreview } from "@/components/builder/resume-preview"
import { TemplateSelector } from "@/components/builder/template-selector"
import { AtsChecker } from "@/components/builder/ats-checker"
import { ProtectedRoute } from "@/components/auth/protected-route"

type ActivePanel = "editor" | "templates" | "ats"

export default function BuilderPage() {
  const [activePanel, setActivePanel] = useState<ActivePanel>("editor")
  const [previewZoom, setPreviewZoom] = useState(100)

  return (
    <ProtectedRoute>
      <div className="flex h-screen flex-col bg-muted/30">
        <BuilderHeader activePanel={activePanel} setActivePanel={setActivePanel} />

        <div className="flex flex-1 overflow-hidden">
          {/* Left Panel - Editor/Templates/ATS */}
          <div className="w-full flex-shrink-0 overflow-y-auto border-r border-border bg-background md:w-[450px] lg:w-[500px]">
            {activePanel === "editor" && <ResumeEditor />}
            {activePanel === "templates" && <TemplateSelector />}
            {activePanel === "ats" && <AtsChecker />}
          </div>

          {/* Right Panel - Live Preview */}
          <div className="hidden flex-1 flex-col bg-muted/50 md:flex">
            <div className="flex items-center justify-between border-b border-border bg-background px-4 py-2">
              <span className="text-sm font-medium text-foreground">Live Preview</span>
              <div className="flex items-center gap-2">
                <button
                  className="rounded px-2 py-1 text-xs text-muted-foreground hover:bg-muted"
                  onClick={() => setPreviewZoom(Math.max(50, previewZoom - 10))}
                >
                  -
                </button>
                <span className="text-xs text-muted-foreground">{previewZoom}%</span>
                <button
                  className="rounded px-2 py-1 text-xs text-muted-foreground hover:bg-muted"
                  onClick={() => setPreviewZoom(Math.min(150, previewZoom + 10))}
                >
                  +
                </button>
              </div>
            </div>
            <div className="flex flex-1 items-start justify-center overflow-auto p-8">
              <ResumePreview zoom={previewZoom} />
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
