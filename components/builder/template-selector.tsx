"use client"

import { useResumeStore } from "@/lib/store/resume-store"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

const templates = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean design with emerald accents",
    preview: "/modern-resume-template.png",
    category: "All",
  },
  {
    id: "classic",
    name: "Classic",
    description: "Traditional professional layout",
    preview: "/classic-resume-template-preview.jpg",
    category: "Business",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Simple and elegant design",
    preview: "/minimal-resume-template-preview.jpg",
    category: "All",
  },
  {
    id: "professional",
    name: "Professional",
    description: "Corporate sidebar layout",
    preview: "/professional-resume-template-preview.jpg",
    category: "Business",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Modern with color accents",
    preview: "/creative-resume-template-preview.jpg",
    category: "Startup",
  },
]

export function TemplateSelector() {
  const { resumeData, setTemplateId } = useResumeStore()
  const { templateId } = resumeData

  return (
    <div className="p-4">
      <h2 className="mb-2 text-lg font-semibold text-foreground">Choose Template</h2>
      <p className="mb-4 text-sm text-muted-foreground">
        All templates are ATS-friendly and optimized for readability.
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        <Badge variant="secondary" className="cursor-pointer">
          All
        </Badge>
        <Badge variant="outline" className="cursor-pointer bg-transparent">
          Business
        </Badge>
        <Badge variant="outline" className="cursor-pointer bg-transparent">
          Startup
        </Badge>
        <Badge variant="outline" className="cursor-pointer bg-transparent">
          Students
        </Badge>
      </div>

      <div className="grid gap-3">
        {templates.map((template) => (
          <Card
            key={template.id}
            className={`cursor-pointer transition-all hover:border-primary ${
              templateId === template.id ? "border-2 border-primary" : ""
            }`}
            onClick={() => setTemplateId(template.id)}
          >
            <CardContent className="flex gap-3 p-3">
              <div className="relative h-20 w-14 shrink-0 overflow-hidden rounded border border-border bg-white">
                <img
                  src={template.preview || "/placeholder.svg"}
                  alt={template.name}
                  className="h-full w-full object-cover"
                />
                {templateId === template.id && (
                  <div className="absolute inset-0 flex items-center justify-center bg-primary/20">
                    <div className="rounded-full bg-primary p-1">
                      <Check className="h-3 w-3 text-primary-foreground" />
                    </div>
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-foreground">{template.name}</h3>
                  <Badge variant="outline" className="text-xs bg-transparent">
                    {template.category}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{template.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-4 rounded-lg border border-dashed border-border p-4 text-center">
        <p className="text-sm font-medium text-foreground">More templates coming soon!</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Industry-specific templates for Engineers, MBA, Design, etc.
        </p>
      </div>
    </div>
  )
}
