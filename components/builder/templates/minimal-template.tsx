import type { ResumeData } from "@/lib/store/resume-store"

interface MinimalTemplateProps {
  data: ResumeData
}

export function MinimalTemplate({ data }: MinimalTemplateProps) {
  const { personalInfo, education, experience, projects, skills } = data

  const formatDate = (date: string) => {
    if (!date) return ""
    const [year, month] = date.split("-")
    return `${month}/${year}`
  }

  return (
    <div className="font-sans text-gray-800" style={{ fontSize: "10pt", lineHeight: "1.4" }}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-light tracking-tight text-gray-900">{personalInfo.fullName || "Your Name"}</h1>
        <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-500">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          {personalInfo.portfolio && <span>{personalInfo.portfolio}</span>}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-6">
          <p className="text-xs leading-relaxed text-gray-600">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="mb-3 text-xs font-medium uppercase tracking-widest text-gray-400">Experience</h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xs font-medium text-gray-900">{exp.position}</h3>
                  <span className="text-xs text-gray-400">
                    {formatDate(exp.startDate)} — {exp.current ? "Present" : formatDate(exp.endDate)}
                  </span>
                </div>
                <p className="text-xs text-gray-500">{exp.company}</p>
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
        <div className="mb-6">
          <h2 className="mb-3 text-xs font-medium uppercase tracking-widest text-gray-400">Projects</h2>
          <div className="space-y-3">
            {projects.map((project) => (
              <div key={project.id}>
                <h3 className="text-xs font-medium text-gray-900">{project.name}</h3>
                {project.technologies && <p className="text-xs text-gray-400">{project.technologies}</p>}
                {project.description && (
                  <div className="mt-1 text-xs text-gray-600 whitespace-pre-line">{project.description}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-6">
          <h2 className="mb-3 text-xs font-medium uppercase tracking-widest text-gray-400">Education</h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex items-baseline justify-between">
                <div>
                  <h3 className="text-xs font-medium text-gray-900">{edu.institution}</h3>
                  <p className="text-xs text-gray-500">
                    {edu.degree} {edu.field && `— ${edu.field}`}
                  </p>
                </div>
                <span className="text-xs text-gray-400">{formatDate(edu.endDate)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div>
          <h2 className="mb-3 text-xs font-medium uppercase tracking-widest text-gray-400">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <div key={skill.id} className="text-xs text-gray-600">
                {skill.skills}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
