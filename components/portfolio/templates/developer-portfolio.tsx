"use client"

import type { ResumeData } from "@/lib/store/resume-store"
import { Mail, Linkedin, ExternalLink, Terminal, Folder, FileCode } from "lucide-react"

interface DeveloperPortfolioProps {
  data: ResumeData
}

export function DeveloperPortfolio({ data }: DeveloperPortfolioProps) {
  const { personalInfo, experience, projects, skills, education } = data

  return (
    <div className="min-h-screen bg-gray-900 font-mono text-gray-100">
      {/* Terminal Header */}
      <header className="border-b border-gray-800">
        <div className="mx-auto max-w-5xl px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <div className="h-3 w-3 rounded-full bg-green-500" />
            <span className="ml-4 text-sm text-gray-500">portfolio.tsx — {personalInfo.fullName || "developer"}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        {/* Hero */}
        <section className="mb-16">
          <div className="flex items-center gap-2 text-green-400">
            <Terminal className="h-5 w-5" />
            <span>~</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold text-white">
            <span className="text-purple-400">const</span> developer = {"{"}
          </h1>
          <div className="ml-8 mt-2 space-y-1">
            <p>
              <span className="text-cyan-400">name:</span>{" "}
              <span className="text-yellow-300">"{personalInfo.fullName || "Your Name"}"</span>,
            </p>
            <p>
              <span className="text-cyan-400">role:</span>{" "}
              <span className="text-yellow-300">"Full Stack Developer"</span>,
            </p>
            {personalInfo.location && (
              <p>
                <span className="text-cyan-400">location:</span>{" "}
                <span className="text-yellow-300">"{personalInfo.location}"</span>,
              </p>
            )}
            {personalInfo.email && (
              <p>
                <span className="text-cyan-400">email:</span>{" "}
                <span className="text-yellow-300">"{personalInfo.email}"</span>,
              </p>
            )}
          </div>
          <p className="text-4xl font-bold text-white">{"}"}</p>

          <p className="mt-6 text-gray-400">
            <span className="text-gray-600">// </span>
            {personalInfo.summary || "Building cool stuff with code"}
          </p>

          <div className="mt-8 flex gap-4">
            {personalInfo.email && (
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 rounded border border-green-500 px-4 py-2 text-green-400 hover:bg-green-500/10"
              >
                <Mail className="h-4 w-4" /> email()
              </a>
            )}
            {personalInfo.linkedin && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-gray-600 px-4 py-2 text-gray-400 hover:bg-gray-800"
              >
                <Linkedin className="h-4 w-4" /> linkedin()
              </a>
            )}
          </div>
        </section>

        {/* Projects */}
        {projects.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-2 text-green-400">
              <Folder className="h-5 w-5" />
              <span>~/projects</span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-lg border border-gray-800 bg-gray-800/50 p-5 transition-all hover:border-green-500/50"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <FileCode className="h-5 w-5 text-purple-400" />
                      <h3 className="font-bold text-white">{project.name}</h3>
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-green-400"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="mt-3 text-sm text-gray-400">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.split(",").map((tech, i) => (
                      <span key={i} className="text-xs text-cyan-400">
                        #{tech.trim().toLowerCase().replace(/\s/g, "")}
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
          <section className="mb-16">
            <div className="flex items-center gap-2 text-green-400">
              <Terminal className="h-5 w-5" />
              <span>~/skills</span>
            </div>
            <div className="mt-6 space-y-4">
              {skills.map((skill) => (
                <div key={skill.id} className="rounded-lg border border-gray-800 p-4">
                  <p className="text-purple-400">{skill.category}:</p>
                  <p className="mt-2 text-sm text-gray-300">
                    [
                    {skill.skills
                      .split(",")
                      .map((s) => `"${s.trim()}"`)
                      .join(", ")}
                    ]
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-2 text-green-400">
              <Terminal className="h-5 w-5" />
              <span>~/experience</span>
            </div>
            <div className="mt-6 space-y-6">
              {experience.map((exp) => (
                <div key={exp.id} className="rounded-lg border border-gray-800 p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-white">{exp.position}</h3>
                      <p className="text-cyan-400">{exp.company}</p>
                    </div>
                    <span className="text-sm text-gray-500">
                      {exp.startDate} - {exp.current ? "present" : exp.endDate}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-gray-400">
                    <span className="text-gray-600">// </span>
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <div className="flex items-center gap-2 text-green-400">
              <Terminal className="h-5 w-5" />
              <span>~/education</span>
            </div>
            <div className="mt-6 space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="rounded-lg border border-gray-800 p-4">
                  <p className="text-white">
                    {edu.degree} <span className="text-gray-500">in</span> {edu.field}
                  </p>
                  <p className="text-cyan-400">{edu.institution}</p>
                  <p className="mt-1 text-sm text-gray-500">
                    {edu.startDate} - {edu.endDate}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-gray-800 py-6 text-center text-sm text-gray-600">
        <span className="text-gray-500">{"// "}</span>Built with ResumeForge AI
      </footer>
    </div>
  )
}
