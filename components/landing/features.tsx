import { FileText, Sparkles, BarChart3, Globe, Download, Palette } from "lucide-react"

const features = [
  {
    icon: FileText,
    title: "Smart Resume Editor",
    description: "Two-column layout with live A4 preview. Fill forms on the left, see results instantly on the right.",
  },
  {
    icon: Sparkles,
    title: "AI Writing Assistant",
    description: "Get AI-powered suggestions to improve bullet points, rewrite experience, and add impact metrics.",
  },
  {
    icon: BarChart3,
    title: "ATS Score Checker",
    description:
      "Check your resume against job descriptions. Get keyword matches, missing skills, and improvement tips.",
  },
  {
    icon: Palette,
    title: "Professional Templates",
    description: "Choose from 15+ ATS-friendly templates designed for students, engineers, and business professionals.",
  },
  {
    icon: Download,
    title: "PDF Export",
    description: "Download clean, ATS-safe PDFs generated server-side using Puppeteer for perfect formatting.",
  },
  {
    icon: Globe,
    title: "Portfolio Website",
    description: "Auto-generate a stunning portfolio website from your resume with a custom subdomain.",
  },
]

export function Features() {
  return (
    <section id="features" className="border-t border-border py-20 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Everything you need to land your dream job
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Powerful features designed to make your job search easier and more effective.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-xl border border-border bg-card p-6 transition-colors hover:border-emerald-500/50 hover:bg-muted/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/10">
                <feature.icon className="h-6 w-6 text-emerald-500" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
