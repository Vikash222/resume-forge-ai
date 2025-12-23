import { UserPlus, Edit3, BarChart, Download } from "lucide-react"

const steps = [
  {
    step: "01",
    icon: UserPlus,
    title: "Sign Up & Choose Method",
    description:
      "Create an account and choose how to build your resume - manually or let AI generate it based on your role and experience.",
  },
  {
    step: "02",
    icon: Edit3,
    title: "Build Your Resume",
    description:
      "Use our intuitive editor with live preview. Add your details through accordion forms and see changes in real-time.",
  },
  {
    step: "03",
    icon: BarChart,
    title: "Check ATS Score",
    description:
      "Paste a job description and get your ATS compatibility score with keyword matches and improvement suggestions.",
  },
  {
    step: "04",
    icon: Download,
    title: "Download & Apply",
    description:
      "Export your polished resume as PDF and optionally generate a portfolio website with your custom subdomain.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-border bg-muted/30 py-20 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">How it works</h2>
          <p className="mt-4 text-lg text-muted-foreground">From signup to job application in four simple steps.</p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-12 hidden h-0.5 w-full -translate-y-1/2 bg-gradient-to-r from-emerald-500 to-transparent lg:block" />
              )}
              <div className="relative flex flex-col items-center text-center">
                <div className="relative">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-emerald-500 bg-background">
                    <step.icon className="h-10 w-10 text-emerald-500" />
                  </div>
                  <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-emerald-950">
                    {step.step}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
