"use client"

import type { ResumeData } from "@/lib/store/resume-store"
import { Mail, Phone, MapPin, Linkedin, ExternalLink, Briefcase, GraduationCap, Code } from "lucide-react"

interface ModernPortfolioProps {
  data: ResumeData
}

export function ModernPortfolio({ data }: ModernPortfolioProps) {
  const { personalInfo, experience, projects, skills, education } = data

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-transparent to-cyan-500/20" />
        <div className="relative mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold tracking-tight md:text-6xl">{personalInfo.fullName || "Your Name"}</h1>
            <p className="mt-6 text-xl text-gray-400">{personalInfo.summary || "Professional Summary"}</p>

            <div className="mt-8 flex flex-wrap gap-4">
              {personalInfo.email && (
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400 hover:bg-emerald-500/20"
                >
                  <Mail className="h-4 w-4" /> Contact Me
                </a>
              )}
              {personalInfo.linkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gray-700 px-4 py-2 text-sm hover:border-gray-600"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16">
        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-20">
            <div className="mb-8 flex items-center gap-3">
              <Briefcase className="h-6 w-6 text-emerald-500" />
              <h2 className="text-2xl font-bold">Work Experience</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {experience.map((exp) => (
                <div key={exp.id} className="rounded-xl border border-gray-800 bg-gray-900/50 p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">{exp.position}</h3>
                      <p className="text-emerald-400">{exp.company}</p>
                    </div>
                    <span className="rounded-full bg-gray-800 px-3 py-1 text-xs text-gray-400">
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-gray-400">{exp.description}</p>
                  {exp.location && (
                    <p className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                      <MapPin className="h-3 w-3" /> {exp.location}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="mb-20">
            <div className="mb-8 flex items-center gap-3">
              <Code className="h-6 w-6 text-emerald-500" />
              <h2 className="text-2xl font-bold">Projects</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="group rounded-xl border border-gray-800 bg-gray-900/50 p-6 transition-all hover:border-emerald-500/50"
                >
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold">{project.name}</h3>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-emerald-400"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="mt-3 text-sm text-gray-400">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.split(",").map((tech, i) => (
                      <span key={i} className="rounded-full bg-gray-800 px-2 py-1 text-xs text-gray-300">
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="mb-20">
            <div className="mb-8 flex items-center gap-3">
              <Code className="h-6 w-6 text-emerald-500" />
              <h2 className="text-2xl font-bold">Skills & Technologies</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill) => (
                <div key={skill.id} className="rounded-xl border border-gray-800 bg-gray-900/50 p-6">
                  <h3 className="font-semibold text-emerald-400">{skill.category}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {skill.skills.split(",").map((s, i) => (
                      <span key={i} className="text-sm text-gray-400">
                        {s.trim()}
                        {i < skill.skills.split(",").length - 1 ? " •" : ""}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <div className="mb-8 flex items-center gap-3">
              <GraduationCap className="h-6 w-6 text-emerald-500" />
              <h2 className="text-2xl font-bold">Education</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {education.map((edu) => (
                <div key={edu.id} className="rounded-xl border border-gray-800 bg-gray-900/50 p-6">
                  <h3 className="font-semibold">
                    {edu.degree} in {edu.field}
                  </h3>
                  <p className="text-emerald-400">{edu.institution}</p>
                  <p className="mt-2 text-sm text-gray-500">
                    {edu.startDate} - {edu.endDate}
                  </p>
                  {edu.gpa && <p className="mt-1 text-sm text-gray-400">GPA: {edu.gpa}</p>}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Contact Footer */}
      <footer className="border-t border-gray-800 bg-gray-900/50">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <h2 className="text-2xl font-bold">Get in Touch</h2>
          <div className="mt-6 flex flex-wrap gap-6">
            {personalInfo.email && (
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-gray-400 hover:text-emerald-400"
              >
                <Mail className="h-5 w-5" /> {personalInfo.email}
              </a>
            )}
            {personalInfo.phone && (
              <span className="flex items-center gap-2 text-gray-400">
                <Phone className="h-5 w-5" /> {personalInfo.phone}
              </span>
            )}
            {personalInfo.location && (
              <span className="flex items-center gap-2 text-gray-400">
                <MapPin className="h-5 w-5" /> {personalInfo.location}
              </span>
            )}
          </div>
          <p className="mt-8 text-sm text-gray-600">Built with ResumeForge AI</p>
        </div>
      </footer>
    </div>
  )
}
