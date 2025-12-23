"use client"

import type { ResumeData } from "@/lib/store/resume-store"
import { Mail, Phone, Linkedin, ExternalLink, ArrowRight } from "lucide-react"

interface ElegantPortfolioProps {
  data: ResumeData
}

export function ElegantPortfolio({ data }: ElegantPortfolioProps) {
  const { personalInfo, experience, projects, skills, education } = data

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-stone-200 bg-stone-50/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-lg font-semibold text-stone-900">
            {personalInfo.fullName?.split(" ")[0] || "Portfolio"}
          </span>
          <div className="flex items-center gap-6 text-sm">
            <a href="#about" className="text-stone-600 hover:text-stone-900">
              About
            </a>
            <a href="#work" className="text-stone-600 hover:text-stone-900">
              Work
            </a>
            <a href="#contact" className="text-stone-600 hover:text-stone-900">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header id="about" className="pt-32 pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-stone-500">Hello, I'm</p>
              <h1 className="mt-4 text-5xl font-bold tracking-tight text-stone-900 md:text-6xl">
                {personalInfo.fullName || "Your Name"}
              </h1>
              <p className="mt-6 text-lg text-stone-600 leading-relaxed">
                {personalInfo.summary ||
                  "A passionate professional dedicated to creating exceptional work and meaningful experiences."}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                {personalInfo.email && (
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white hover:bg-stone-800"
                  >
                    Get in Touch <ArrowRight className="h-4 w-4" />
                  </a>
                )}
                {personalInfo.linkedin && (
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-6 py-3 text-sm font-medium text-stone-700 hover:border-stone-400"
                  >
                    <Linkedin className="h-4 w-4" /> Connect
                  </a>
                )}
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-stone-200 to-stone-300" />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-20">
        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-24">
            <h2 className="mb-12 text-sm font-semibold uppercase tracking-widest text-stone-500">Career Journey</h2>
            <div className="space-y-16">
              {experience.map((exp, i) => (
                <div key={exp.id} className="grid gap-6 lg:grid-cols-3">
                  <div>
                    <p className="text-sm text-stone-500">
                      {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                    </p>
                    {exp.location && <p className="mt-1 text-sm text-stone-400">{exp.location}</p>}
                  </div>
                  <div className="lg:col-span-2">
                    <h3 className="text-xl font-semibold text-stone-900">{exp.position}</h3>
                    <p className="text-stone-600">{exp.company}</p>
                    <p className="mt-4 text-stone-600 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section id="work" className="mb-24">
            <h2 className="mb-12 text-sm font-semibold uppercase tracking-widest text-stone-500">Featured Projects</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition-all hover:shadow-lg"
                >
                  <div className="aspect-video bg-gradient-to-br from-stone-100 to-stone-200" />
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <h3 className="text-lg font-semibold text-stone-900">{project.name}</h3>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-stone-400 hover:text-stone-900"
                        >
                          <ExternalLink className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                    <p className="mt-2 text-stone-600">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.split(",").map((tech, i) => (
                        <span
                          key={i}
                          className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600"
                        >
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="mb-24">
            <h2 className="mb-12 text-sm font-semibold uppercase tracking-widest text-stone-500">Expertise</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <h3 className="font-semibold text-stone-900">{skill.category}</h3>
                  <p className="mt-2 text-stone-600">{skill.skills}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="mb-24">
            <h2 className="mb-12 text-sm font-semibold uppercase tracking-widest text-stone-500">Education</h2>
            <div className="space-y-8">
              {education.map((edu) => (
                <div key={edu.id} className="grid gap-4 lg:grid-cols-3">
                  <p className="text-sm text-stone-500">
                    {edu.startDate} — {edu.endDate}
                  </p>
                  <div className="lg:col-span-2">
                    <h3 className="font-semibold text-stone-900">
                      {edu.degree} in {edu.field}
                    </h3>
                    <p className="text-stone-600">{edu.institution}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact */}
        <section id="contact" className="rounded-3xl bg-stone-900 p-12 text-center">
          <h2 className="text-3xl font-bold text-white">Let's Work Together</h2>
          <p className="mt-4 text-stone-400">Have a project in mind? I'd love to hear from you.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {personalInfo.email && (
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-stone-900 hover:bg-stone-100"
              >
                <Mail className="h-4 w-4" /> {personalInfo.email}
              </a>
            )}
            {personalInfo.phone && (
              <span className="inline-flex items-center gap-2 rounded-full border border-stone-700 px-6 py-3 text-sm text-stone-300">
                <Phone className="h-4 w-4" /> {personalInfo.phone}
              </span>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 py-8 text-center text-sm text-stone-500">
        Built with ResumeForge AI
      </footer>
    </div>
  )
}
