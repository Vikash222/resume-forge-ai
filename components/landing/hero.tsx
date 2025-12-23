import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.15),rgba(255,255,255,0))]" />

      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-sm">
            <Sparkles className="h-4 w-4 text-emerald-500" />
            <span className="text-muted-foreground">AI-Powered Resume Builder</span>
          </div>

          <h1 className="max-w-4xl text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Create ATS-Friendly Resumes in{" "}
            <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">Minutes</span>
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            Build professional resumes with AI assistance, check your ATS score, and generate stunning portfolio
            websites. Land your dream job faster.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button size="lg" asChild className="gap-2">
              <Link href="/signup">
                Start Building Free
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#how-it-works">See How It Works</Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>ATS-optimized templates</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>AI-powered suggestions</span>
            </div>
          </div>

          <div className="mt-16 w-full max-w-5xl">
            <div className="relative rounded-xl border border-border bg-card p-2 shadow-2xl">
              <div className="absolute -inset-0.5 -z-10 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 blur-xl" />
              <img
                src="/resume-builder-app-interface-with-live-preview-dar.jpg"
                alt="ResumeForge AI interface showing resume builder with live preview"
                className="rounded-lg"
                width={1000}
                height={600}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
