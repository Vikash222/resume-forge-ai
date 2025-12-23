"use client"

import type { ResumeData } from "@/lib/store/resume-store"
import { Mail, Linkedin, ExternalLink, ArrowUpRight } from "lucide-react"

interface CreativePortfolioProps {
  data: ResumeData
}

export function CreativePortfolio({ data }: CreativePortfolioProps) {
  const { personalInfo, experience, projects, skills, education } = data

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-rose-50">
      {/* Header */}
      <header className="relative py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative">
            <div className="absolute -left-4 top-0 h-32 w-1 bg-gradient-to-b from-orange-500 to-rose-500" />
            <h1 className="text-6xl font-black tracking-tight text-gray-900 md:text-7xl">
              {personalInfo.fullName?.split(" ").map((word, i) => (
                <span key={i} className="block">
                  {word}
                </span>
              )) || "Your Name"}
            </h1>
          </div>
          <p className="mt-8 max-w-xl text-xl text-gray-600">{personalInfo.summary || "Professional Summary"}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            {personalInfo.email && (
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
              >
                <Mail className="h-4 w-4" /> Email Me
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {personalInfo.linkedin && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-gray-900 px-5 py-2.5 text-sm font-medium hover:bg-gray-900 hover:text-white"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-20">
        {/* Projects - Featured Section */}
        {projects.length > 0 && (
          <section className="mb-24">
            <h2 className="mb-12 text-sm font-bold uppercase tracking-widest text-orange-600">Selected Works</h2>
            <div className="space-y-8">
              {projects.map((project, i) => (
                <div
                  key={project.id}
                  className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-lg transition-all hover:shadow-xl"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-sm font-medium text-orange-500">0{i + 1}</span>
                      <h3 className="mt-2 text-2xl font-bold text-gray-900">{project.name}</h3>
                      <p className="mt-3 text-gray-600">{project.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.technologies.split(",").map((tech, j) => (
                          <span
                            key={j}
                            className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
                          >
                            {tech.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-gray-100 p-3 text-gray-600 transition-colors hover:bg-orange-500 hover:text-white"
                      >
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-24">
            <h2 className="mb-12 text-sm font-bold uppercase tracking-widest text-orange-600">Experience</h2>
            <div className="space-y-12">
              {experience.map((exp) => (
                <div
                  key={exp.id}
                  className="relative pl-8 before:absolute before:left-0 before:top-2 before:h-3 before:w-3 before:rounded-full before:bg-orange-500"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-bold text-gray-900">{exp.position}</h3>
                    <span className="text-gray-400">@</span>
                    <span className="text-xl text-orange-600">{exp.company}</span>
                  </div>
                  <p className="mt-1 text-sm text-gray-500">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate} {exp.location && `• ${exp.location}`}
                  </p>
                  <p className="mt-3 text-gray-600">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="mb-24">
            <h2 className="mb-12 text-sm font-bold uppercase tracking-widest text-orange-600">Expertise</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {skills.map((skill) => (
                <div key={skill.id} className="rounded-2xl bg-white p-6 shadow-md">
                  <h3 className="text-lg font-bold text-gray-900">{skill.category}</h3>
                  <p className="mt-3 text-gray-600">{skill.skills}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <h2 className="mb-12 text-sm font-bold uppercase tracking-widest text-orange-600">Education</h2>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id} className="rounded-2xl bg-white p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900">
                    {edu.degree} in {edu.field}
                  </h3>
                  <p className="text-orange-600">{edu.institution}</p>
                  <p className="mt-2 text-sm text-gray-500">
                    {edu.startDate} - {edu.endDate}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-500">
        Built with ResumeForge AI
      </footer>
    </div>
  )
}
