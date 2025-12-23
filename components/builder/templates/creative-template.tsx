import type { ResumeData } from "@/lib/store/resume-store"

interface CreativeTemplateProps {
  data: ResumeData
}

export function CreativeTemplate({ data }: CreativeTemplateProps) {
  const { personalInfo, education, experience, projects, skills } = data

  const formatDate = (date: string) => {
    if (!date) return ""
    const [year, month] = date.split("-")
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    return `${monthNames[Number.parseInt(month) - 1]} ${year}`
  }

  return (
    <div className="font-sans text-gray-800" style={{ fontSize: "10pt", lineHeight: "1.4" }}>
      {/* Header */}
      <div className="mb-6 rounded-lg bg-gradient-to-r from-indigo-50 to-purple-50 p-6">
        <h1 className="text-2xl font-bold text-gray-900">{personalInfo.fullName || "Your Name"}</h1>
        <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
        </div>
        <div className="mt-1 flex flex-wrap gap-3 text-xs text-indigo-600">
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          {personalInfo.portfolio && <span>• {personalInfo.portfolio}</span>}
        </div>
        {personalInfo.summary && <p className="mt-3 text-xs text-gray-600">{personalInfo.summary}</p>}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="col-span-2 space-y-5">
          {/* Experience */}
          {experience.length > 0 && (
            <div>
              <h2 className="mb-3 inline-block rounded bg-indigo-100 px-3 py-1 text-sm font-bold text-indigo-700">
                Experience
              </h2>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xs font-semibold text-gray-900">{exp.position}</h3>
                        <p className="text-xs text-indigo-600">{exp.company}</p>
                      </div>
                      <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                        {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate)}
                      </span>
                    </div>
                    {exp.description && (
                      <div className="mt-2 text-xs text-gray-600 whitespace-pre-line">{exp.description}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div>
              <h2 className="mb-3 inline-block rounded bg-purple-100 px-3 py-1 text-sm font-bold text-purple-700">
                Projects
              </h2>
              <div className="space-y-3">
                {projects.map((project) => (
                  <div key={project.id}>
                    <h3 className="text-xs font-semibold text-gray-900">{project.name}</h3>
                    {project.technologies && (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {project.technologies.split(",").map((tech, i) => (
                          <span key={i} className="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-600">
                            {tech.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                    {project.description && (
                      <div className="mt-1 text-xs text-gray-600 whitespace-pre-line">{project.description}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Education */}
          {education.length > 0 && (
            <div>
              <h2 className="mb-3 inline-block rounded bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700">
                Education
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="text-xs font-semibold text-gray-900">{edu.institution}</h3>
                    <p className="text-xs text-gray-600">
                      {edu.degree} {edu.field && `in ${edu.field}`}
                    </p>
                    <p className="text-xs text-gray-400">{formatDate(edu.endDate)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <h2 className="mb-3 inline-block rounded bg-amber-100 px-3 py-1 text-sm font-bold text-amber-700">
                Skills
              </h2>
              <div className="space-y-2">
                {skills.map((skill) => (
                  <div key={skill.id}>
                    <h3 className="text-xs font-semibold text-gray-700">{skill.category}</h3>
                    <p className="text-xs text-gray-600">{skill.skills}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
