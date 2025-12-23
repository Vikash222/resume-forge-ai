"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { FileText, MoreVertical, Edit, Copy, Download, Trash2, Plus } from "lucide-react"

interface Resume {
  id: string
  name: string
  template: string
  lastModified: string
  atsScore: number
}

// Mock data - in production this would come from Firebase
const mockResumes: Resume[] = [
  {
    id: "1",
    name: "Software Engineer Resume",
    template: "Modern",
    lastModified: "2024-01-15",
    atsScore: 85,
  },
  {
    id: "2",
    name: "Product Manager Resume",
    template: "Professional",
    lastModified: "2024-01-10",
    atsScore: 72,
  },
  {
    id: "3",
    name: "Data Analyst Resume",
    template: "Minimal",
    lastModified: "2024-01-05",
    atsScore: 68,
  },
]

export function ResumeList() {
  const [resumes, setResumes] = useState<Resume[]>(mockResumes)

  const handleDelete = (id: string) => {
    setResumes(resumes.filter((r) => r.id !== id))
  }

  const handleDuplicate = (resume: Resume) => {
    const newResume: Resume = {
      ...resume,
      id: crypto.randomUUID(),
      name: `${resume.name} (Copy)`,
      lastModified: new Date().toISOString().split("T")[0],
    }
    setResumes([newResume, ...resumes])
  }

  if (resumes.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <FileText className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-foreground">No resumes yet</h3>
          <p className="mt-2 text-center text-sm text-muted-foreground">Create your first resume to get started</p>
          <Button asChild className="mt-4 gap-2">
            <Link href="/builder">
              <Plus className="h-4 w-4" />
              Create Resume
            </Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {resumes.map((resume) => (
        <Card key={resume.id} className="transition-shadow hover:shadow-md">
          <CardContent className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">{resume.name}</h3>
                <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{resume.template} template</span>
                  <span>•</span>
                  <span>Modified {resume.lastModified}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Badge
                variant="secondary"
                className={
                  resume.atsScore >= 80
                    ? "bg-emerald-500/10 text-emerald-600"
                    : resume.atsScore >= 60
                      ? "bg-amber-500/10 text-amber-600"
                      : "bg-destructive/10 text-destructive"
                }
              >
                ATS: {resume.atsScore}%
              </Badge>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href={`/builder?id=${resume.id}`} className="flex items-center gap-2">
                      <Edit className="h-4 w-4" />
                      Edit
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDuplicate(resume)} className="flex items-center gap-2">
                    <Copy className="h-4 w-4" />
                    Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Download PDF
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => handleDelete(resume.id)}
                    className="flex items-center gap-2 text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
