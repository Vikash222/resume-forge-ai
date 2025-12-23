"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { PersonalInfoForm } from "@/components/builder/forms/personal-info-form"
import { EducationForm } from "@/components/builder/forms/education-form"
import { ExperienceForm } from "@/components/builder/forms/experience-form"
import { ProjectsForm } from "@/components/builder/forms/projects-form"
import { SkillsForm } from "@/components/builder/forms/skills-form"
import { User, GraduationCap, Briefcase, FolderKanban, Wrench } from "lucide-react"

export function ResumeEditor() {
  return (
    <div className="p-4">
      <h2 className="mb-4 text-lg font-semibold text-foreground">Resume Details</h2>

      <Accordion type="multiple" defaultValue={["personal"]} className="space-y-2">
        <AccordionItem value="personal" className="rounded-lg border border-border bg-card">
          <AccordionTrigger className="px-4 py-3 hover:no-underline">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10">
                <User className="h-4 w-4 text-primary" />
              </div>
              <span className="font-medium">Personal Information</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4">
            <PersonalInfoForm />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="education" className="rounded-lg border border-border bg-card">
          <AccordionTrigger className="px-4 py-3 hover:no-underline">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-500/10">
                <GraduationCap className="h-4 w-4 text-blue-500" />
              </div>
              <span className="font-medium">Education</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4">
            <EducationForm />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="experience" className="rounded-lg border border-border bg-card">
          <AccordionTrigger className="px-4 py-3 hover:no-underline">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-amber-500/10">
                <Briefcase className="h-4 w-4 text-amber-500" />
              </div>
              <span className="font-medium">Experience</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4">
            <ExperienceForm />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="projects" className="rounded-lg border border-border bg-card">
          <AccordionTrigger className="px-4 py-3 hover:no-underline">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-500/10">
                <FolderKanban className="h-4 w-4 text-emerald-500" />
              </div>
              <span className="font-medium">Projects</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4">
            <ProjectsForm />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="skills" className="rounded-lg border border-border bg-card">
          <AccordionTrigger className="px-4 py-3 hover:no-underline">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-rose-500/10">
                <Wrench className="h-4 w-4 text-rose-500" />
              </div>
              <span className="font-medium">Skills</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4">
            <SkillsForm />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
