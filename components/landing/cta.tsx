import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap } from "lucide-react"

export function CTA() {
  return (
    <section className="border-t border-border py-20 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-8 md:p-16">
          <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] opacity-10" />

          <div className="relative text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
              <Zap className="h-8 w-8 text-white" />
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              Ready to build your perfect resume?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-emerald-100">
              Join thousands of job seekers who landed their dream jobs. Start building your ATS-optimized resume today.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="gap-2 bg-white text-emerald-600 hover:bg-emerald-50"
                asChild
              >
                <Link href="/signup">
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10"
                asChild
              >
                <Link href="#pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
