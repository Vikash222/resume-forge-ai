import type { ResumeData } from "@/lib/store/resume-store"
import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react"

interface ModernTemplateProps {
  data: ResumeData
}

export function ModernTemplate({ data }: ModernTemplateProps) {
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
      <div className="mb-6 border-b-2 border-emerald-500 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">{personalInfo.fullName || "Your Name"}</h1>

        <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-600">
          {personalInfo.email && (
            <span className="flex items-center gap-1">
              <Mail className="h-3 w-3" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {personalInfo.location}
            </span>
          )}
          {personalInfo.linkedin && (
            <span className="flex items-center gap-1">
              <Linkedin className="h-3 w-3" />
              {personalInfo.linkedin}
            </span>
          )}
          {personalInfo.portfolio && (
            <span className="flex items-center gap-1">
              <Globe className="h-3 w-3" />
              {personalInfo.portfolio}
            </span>
          )}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-5">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-emerald-600">Professional Summary</h2>
          <p className="text-xs text-gray-700">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-5">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-emerald-600">Experience</h2>
          <div className="space-y-3">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xs font-semibold text-gray-900">{exp.position}</h3>
                    <p className="text-xs text-gray-600">
                      {exp.company}
                      {exp.location && ` • ${exp.location}`}
                    </p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate)}
                  </span>
                </div>
                {exp.description && (
                  <div className="mt-1 text-xs text-gray-700 whitespace-pre-line">{exp.description}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-5">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-emerald-600">Projects</h2>
          <div className="space-y-3">
            {projects.map((project) => (
              <div key={project.id}>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xs font-semibold text-gray-900">
                      {project.name}
                      {project.link && <span className="ml-2 font-normal text-emerald-600">({project.link})</span>}
                    </h3>
                    {project.technologies && <p className="text-xs text-gray-500">{project.technologies}</p>}
                  </div>
                  {(project.startDate || project.endDate) && (
                    <span className="text-xs text-gray-500">
                      {formatDate(project.startDate)} - {formatDate(project.endDate)}
                    </span>
                  )}
                </div>
                {project.description && (
                  <div className="mt-1 text-xs text-gray-700 whitespace-pre-line">{project.description}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-5">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-emerald-600">Education</h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex items-start justify-between">
                <div>
                  <h3 className="text-xs font-semibold text-gray-900">
                    {edu.degree} {edu.field && `in ${edu.field}`}
                  </h3>
                  <p className="text-xs text-gray-600">
                    {edu.institution}
                    {edu.gpa && ` • ${edu.gpa}`}
                  </p>
                  {edu.achievements && <p className="mt-1 text-xs text-gray-500">{edu.achievements}</p>}
                </div>
                <span className="text-xs text-gray-500">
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
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-emerald-600">Skills</h2>
          <div className="space-y-1">
            {skills.map((skill) => (
              <div key={skill.id} className="text-xs">
                <span className="font-semibold text-gray-900">{skill.category}:</span>{" "}
                <span className="text-gray-700">{skill.skills}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
