import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Software Engineer at Google",
    content: "ResumeForge helped me land interviews at FAANG companies. The ATS score checker was a game-changer!",
    avatar: "/indian-woman-professional-headshot.png",
  },
  {
    name: "Rahul Verma",
    role: "MBA Graduate, IIM-A",
    content: "The AI suggestions for bullet points made my resume stand out. Got 3 offers within a month of using it.",
    avatar: "/indian-man-headshot.png",
  },
  {
    name: "Ananya Patel",
    role: "Product Manager at Flipkart",
    content: "Love the portfolio feature! My username.resume-forge.com site looks professional and loads super fast.",
    avatar: "/images/testimonials/aisha-patel.png",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-border bg-muted/30 py-20 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Loved by job seekers</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join thousands who landed their dream jobs with ResumeForge AI.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="rounded-xl border border-border bg-card p-6">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-emerald-500 text-emerald-500" />
                ))}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{`"${testimonial.content}"`}</p>
              <div className="mt-6 flex items-center gap-3">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full object-cover"
                  width={48}
                  height={48}
                />
                <div>
                  <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
