"use client"

import { useResumeStore, type Project } from "@/lib/store/resume-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Plus, Trash2 } from "lucide-react"

export function ProjectsForm() {
  const { resumeData, addProject, updateProject, removeProject } = useResumeStore()
  const { projects } = resumeData

  const handleAddProject = () => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: "",
      description: "",
      technologies: "",
      link: "",
      startDate: "",
      endDate: "",
    }
    addProject(newProject)
  }

  return (
    <div className="space-y-4">
      {projects.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-6 text-center">
          <p className="text-sm text-muted-foreground">No projects added yet</p>
        </div>
      ) : (
        projects.map((project) => (
          <Card key={project.id} className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 h-8 w-8 text-muted-foreground hover:text-destructive"
              onClick={() => removeProject(project.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Project Name</Label>
                    <Input
                      placeholder="E-commerce Platform"
                      value={project.name}
                      onChange={(e) => updateProject(project.id, { name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Link</Label>
                    <Input
                      placeholder="github.com/user/project"
                      value={project.link}
                      onChange={(e) => updateProject(project.id, { link: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Technologies Used</Label>
                  <Input
                    placeholder="React, Node.js, MongoDB, AWS"
                    value={project.technologies}
                    onChange={(e) => updateProject(project.id, { technologies: e.target.value })}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Start Date</Label>
                    <Input
                      type="month"
                      value={project.startDate}
                      onChange={(e) => updateProject(project.id, { startDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>End Date</Label>
                    <Input
                      type="month"
                      value={project.endDate}
                      onChange={(e) => updateProject(project.id, { endDate: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    placeholder="• Built a full-stack e-commerce platform&#10;• Implemented payment gateway integration&#10;• Achieved 99.9% uptime"
                    className="min-h-[100px]"
                    value={project.description}
                    onChange={(e) => updateProject(project.id, { description: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}

      <Button variant="outline" className="w-full gap-2 bg-transparent" onClick={handleAddProject}>
        <Plus className="h-4 w-4" />
        Add Project
      </Button>
    </div>
  )
}
