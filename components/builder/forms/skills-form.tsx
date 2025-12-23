"use client"

import { useResumeStore, type Skill } from "@/lib/store/resume-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Plus, Trash2 } from "lucide-react"

export function SkillsForm() {
  const { resumeData, addSkill, updateSkill, removeSkill } = useResumeStore()
  const { skills } = resumeData

  const handleAddSkill = () => {
    const newSkill: Skill = {
      id: crypto.randomUUID(),
      category: "",
      skills: "",
    }
    addSkill(newSkill)
  }

  return (
    <div className="space-y-4">
      {skills.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-6 text-center">
          <p className="text-sm text-muted-foreground">No skills added yet</p>
        </div>
      ) : (
        skills.map((skill) => (
          <Card key={skill.id} className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 h-8 w-8 text-muted-foreground hover:text-destructive"
              onClick={() => removeSkill(skill.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input
                    placeholder="Programming Languages"
                    value={skill.category}
                    onChange={(e) => updateSkill(skill.id, { category: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Skills</Label>
                  <Input
                    placeholder="JavaScript, Python, Java, C++"
                    value={skill.skills}
                    onChange={(e) => updateSkill(skill.id, { skills: e.target.value })}
                  />
                  <p className="text-xs text-muted-foreground">Separate skills with commas</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}

      <Button variant="outline" className="w-full gap-2 bg-transparent" onClick={handleAddSkill}>
        <Plus className="h-4 w-4" />
        Add Skill Category
      </Button>
    </div>
  )
}
