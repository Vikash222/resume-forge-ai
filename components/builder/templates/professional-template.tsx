import type { ResumeData } from "@/lib/store/resume-store"
import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react"

interface ProfessionalTemplateProps {
  data: ResumeData
}

export function ProfessionalTemplate({ data }: ProfessionalTemplateProps) {
  const { personalInfo, education, experience, projects, skills } = data

  const formatDate = (date: string) => {
    if (!date) return ""
    const [year, month] = date.split("-")
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    return `${monthNames[Number.parseInt(month) - 1]} ${year}`
  }

  return (
    <div className="font-sans text-gray-800" style={{ fontSize: "10pt", lineHeight: "1.4" }}>
      {/* Header with sidebar style */}
      <div className="mb-6 flex gap-6">
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900">{personalInfo.fullName || "Your Name"}</h1>
          {personalInfo.summary && <p className="mt-3 text-xs text-gray-600">{personalInfo.summary}</p>}
        </div>
        <div className="w-48 shrink-0 rounded-lg bg-gray-50 p-4 text-xs">
          {personalInfo.email && (
            <div className="mb-2 flex items-center gap-2">
              <Mail className="h-3 w-3 text-gray-400" />
              <span className="text-gray-600">{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="mb-2 flex items-center gap-2">
              <Phone className="h-3 w-3 text-gray-400" />
              <span className="text-gray-600">{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="mb-2 flex items-center gap-2">
              <MapPin className="h-3 w-3 text-gray-400" />
              <span className="text-gray-600">{personalInfo.location}</span>
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="mb-2 flex items-center gap-2">
              <Linkedin className="h-3 w-3 text-gray-400" />
              <span className="text-gray-600">{personalInfo.linkedin}</span>
            </div>
          )}
          {personalInfo.portfolio && (
            <div className="flex items-center gap-2">
              <Globe className="h-3 w-3 text-gray-400" />
              <span className="text-gray-600">{personalInfo.portfolio}</span>
            </div>
          )}
        </div>
      </div>

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-5">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase text-gray-700">
            <span className="h-0.5 w-4 bg-blue-500" />
            Work Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id} className="border-l-2 border-blue-100 pl-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xs font-semibold text-gray-900">{exp.position}</h3>
                    <p className="text-xs font-medium text-blue-600">{exp.company}</p>
                  </div>
                  <span className="text-xs text-gray-400">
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
        <div className="mb-5">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase text-gray-700">
            <span className="h-0.5 w-4 bg-blue-500" />
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((project) => (
              <div key={project.id} className="border-l-2 border-blue-100 pl-4">
                <h3 className="text-xs font-semibold text-gray-900">{project.name}</h3>
                {project.technologies && <p className="text-xs text-blue-600">{project.technologies}</p>}
                {project.description && (
                  <div className="mt-1 text-xs text-gray-600 whitespace-pre-line">{project.description}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-6">
        {/* Education */}
        {education.length > 0 && (
          <div className="flex-1">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase text-gray-700">
              <span className="h-0.5 w-4 bg-blue-500" />
              Education
            </h2>
            <div className="space-y-2">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="text-xs font-semibold text-gray-900">{edu.institution}</h3>
                  <p className="text-xs text-gray-600">
                    {edu.degree} {edu.field && `in ${edu.field}`}
                  </p>
                  <p className="text-xs text-gray-400">
                    {formatDate(edu.endDate)} {edu.gpa && `• ${edu.gpa}`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="flex-1">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase text-gray-700">
              <span className="h-0.5 w-4 bg-blue-500" />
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
  )
}
