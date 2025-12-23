"use client"

import type { ResumeData } from "@/lib/store/resume-store"
import { Mail, Phone, MapPin, Linkedin, ExternalLink } from "lucide-react"

interface MinimalPortfolioProps {
  data: ResumeData
}

export function MinimalPortfolio({ data }: MinimalPortfolioProps) {
  const { personalInfo, experience, projects, skills, education } = data

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="border-b border-gray-200 py-16">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl font-light tracking-tight">{personalInfo.fullName || "Your Name"}</h1>
          <p className="mt-4 text-lg text-gray-600">{personalInfo.summary || "Professional Summary"}</p>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-500">
            {personalInfo.email && (
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-1 hover:text-gray-900">
                <Mail className="h-4 w-4" /> {personalInfo.email}
              </a>
            )}
            {personalInfo.phone && (
              <span className="flex items-center gap-1">
                <Phone className="h-4 w-4" /> {personalInfo.phone}
              </span>
            )}
            {personalInfo.location && (
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" /> {personalInfo.location}
              </span>
            )}
            {personalInfo.linkedin && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-gray-900"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-6 text-xs font-semibold uppercase tracking-widest text-gray-400">Experience</h2>
            <div className="space-y-8">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium">{exp.position}</h3>
                      <p className="text-gray-600">{exp.company}</p>
                    </div>
                    <span className="text-sm text-gray-400">
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-6 text-xs font-semibold uppercase tracking-widest text-gray-400">Projects</h2>
            <div className="space-y-6">
              {projects.map((project) => (
                <div key={project.id} className="group">
                  <div className="flex items-start justify-between">
                    <h3 className="font-medium">{project.name}</h3>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-gray-900"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-gray-600">{project.description}</p>
                  <p className="mt-2 text-xs text-gray-400">{project.technologies}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-6 text-xs font-semibold uppercase tracking-widest text-gray-400">Skills</h2>
            <div className="space-y-3">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <span className="text-sm font-medium">{skill.category}:</span>
                  <span className="ml-2 text-sm text-gray-600">{skill.skills}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <h2 className="mb-6 text-xs font-semibold uppercase tracking-widest text-gray-400">Education</h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-medium">
                    {edu.degree} in {edu.field}
                  </h3>
                  <p className="text-sm text-gray-600">{edu.institution}</p>
                  <p className="text-xs text-gray-400">
                    {edu.startDate} - {edu.endDate}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-400">
        Built with ResumeForge AI
      </footer>
    </div>
  )
}
