"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { usePortfolioStore, type PortfolioTemplate } from "@/lib/store/portfolio-store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Globe, ExternalLink, Copy, Check, Eye, Palette } from "lucide-react"

const templates: { id: PortfolioTemplate; name: string; description: string; preview: string }[] = [
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean, whitespace-focused design",
    preview: "bg-white border-gray-200",
  },
  {
    id: "modern",
    name: "Modern",
    description: "Dark theme with emerald accents",
    preview: "bg-gray-900 border-emerald-500",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Warm tones, bold typography",
    preview: "bg-orange-50 border-orange-500",
  },
  {
    id: "developer",
    name: "Developer",
    description: "Terminal-inspired, code aesthetic",
    preview: "bg-gray-900 border-green-500",
  },
  {
    id: "elegant",
    name: "Elegant",
    description: "Sophisticated, professional look",
    preview: "bg-stone-50 border-stone-400",
  },
]

export function PortfolioSection() {
  const { user } = useAuth()
  const { isPublished, customSlug, selectedTemplate, sections, setPublished, setSlug, setTemplate, toggleSection } =
    usePortfolioStore()

  const [copied, setCopied] = useState(false)
  const slug = customSlug || user?.email?.split("@")[0] || "user"
  const portfolioUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/portfolio/${slug}`

  const handleCopy = () => {
    navigator.clipboard.writeText(portfolioUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handlePreview = () => {
    window.open(`/portfolio/${slug}`, "_blank")
  }

  return (
    <div className="space-y-6">
      {/* URL & Status Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Portfolio Website
            </span>
            <Badge variant={isPublished ? "default" : "secondary"}>{isPublished ? "Published" : "Unpublished"}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* URL Preview */}
          <div className="rounded-lg border border-border bg-muted/50 p-4">
            <p className="mb-2 text-sm text-muted-foreground">Your portfolio URL</p>
            <div className="flex items-center gap-2">
              <code className="flex-1 truncate rounded bg-background px-3 py-2 text-sm font-medium">
                {portfolioUrl}
              </code>
              <Button variant="outline" size="icon" onClick={handleCopy} className="shrink-0 bg-transparent">
                {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              </Button>
              <Button variant="outline" size="icon" onClick={handlePreview} className="shrink-0 bg-transparent">
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Settings */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="published">Make portfolio public</Label>
                <p className="text-sm text-muted-foreground">Allow anyone with the link to view your portfolio</p>
              </div>
              <Switch id="published" checked={isPublished} onCheckedChange={setPublished} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="slug">Custom URL slug</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                  className="max-w-xs"
                  placeholder="your-name"
                />
              </div>
            </div>
          </div>

          {/* Preview Button */}
          <Button onClick={handlePreview} className="w-full gap-2 bg-emerald-600 hover:bg-emerald-700">
            <Eye className="h-4 w-4" />
            Preview Portfolio
          </Button>
        </CardContent>
      </Card>

      {/* Template Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Palette className="h-5 w-5" />
            Choose Template
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => setTemplate(template.id)}
                className={`rounded-xl border-2 p-4 text-left transition-all ${
                  selectedTemplate === template.id
                    ? "border-emerald-500 bg-emerald-500/10"
                    : "border-border hover:border-muted-foreground/50"
                }`}
              >
                <div className={`mb-3 h-20 rounded-lg border ${template.preview}`} />
                <h3 className="font-semibold text-foreground">{template.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{template.description}</p>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Sections Toggle */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Portfolio Sections</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Object.entries(sections).map(([key, enabled]) => (
              <div key={key} className="flex items-center justify-between rounded-lg border border-border p-3">
                <span className="text-sm font-medium capitalize text-foreground">{key}</span>
                <Switch checked={enabled} onCheckedChange={() => toggleSection(key as keyof typeof sections)} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
