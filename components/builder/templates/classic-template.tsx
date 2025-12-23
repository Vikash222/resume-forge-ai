import type { ResumeData } from "@/lib/store/resume-store"

interface ClassicTemplateProps {
  data: ResumeData
}

export function ClassicTemplate({ data }: ClassicTemplateProps) {
  const { personalInfo, education, experience, projects, skills } = data

  const formatDate = (date: string) => {
    if (!date) return ""
    const [year, month] = date.split("-")
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ]
    return `${monthNames[Number.parseInt(month) - 1]} ${year}`
  }

  return (
    <div className="font-serif text-gray-800" style={{ fontSize: "11pt", lineHeight: "1.5" }}>
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-gray-900">{personalInfo.fullName || "Your Name"}</h1>
        <div className="mt-2 text-sm text-gray-600">
          {[personalInfo.email, personalInfo.phone, personalInfo.location].filter(Boolean).join(" | ")}
        </div>
        <div className="mt-1 text-sm text-gray-600">
          {[personalInfo.linkedin, personalInfo.portfolio].filter(Boolean).join(" | ")}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-5">
          <h2 className="mb-2 border-b border-gray-300 pb-1 text-lg font-bold text-gray-900">Summary</h2>
          <p className="text-sm text-gray-700">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-5">
          <h2 className="mb-2 border-b border-gray-300 pb-1 text-lg font-bold text-gray-900">
            Professional Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900">{exp.position}</h3>
                    <p className="text-sm italic text-gray-600">
                      {exp.company}
                      {exp.location && `, ${exp.location}`}
                    </p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate)}
                  </span>
                </div>
                {exp.description && (
                  <div className="mt-2 text-sm text-gray-700 whitespace-pre-line">{exp.description}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-5">
          <h2 className="mb-2 border-b border-gray-300 pb-1 text-lg font-bold text-gray-900">Projects</h2>
          <div className="space-y-3">
            {projects.map((project) => (
              <div key={project.id}>
                <h3 className="font-bold text-gray-900">{project.name}</h3>
                {project.technologies && <p className="text-sm italic text-gray-500">{project.technologies}</p>}
                {project.description && (
                  <div className="mt-1 text-sm text-gray-700 whitespace-pre-line">{project.description}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-5">
          <h2 className="mb-2 border-b border-gray-300 pb-1 text-lg font-bold text-gray-900">Education</h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-gray-900">{edu.institution}</h3>
                  <p className="text-sm text-gray-700">
                    {edu.degree} {edu.field && `in ${edu.field}`}
                  </p>
                  {edu.gpa && <p className="text-sm text-gray-500">GPA: {edu.gpa}</p>}
                </div>
                <span className="text-sm text-gray-500">
                  {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div>
          <h2 className="mb-2 border-b border-gray-300 pb-1 text-lg font-bold text-gray-900">Skills</h2>
          <div className="space-y-1">
            {skills.map((skill) => (
              <p key={skill.id} className="text-sm">
                <strong>{skill.category}:</strong> {skill.skills}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
