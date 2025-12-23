"use client"

import { useResumeStore } from "@/lib/store/resume-store"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function PersonalInfoForm() {
  const { resumeData, setPersonalInfo } = useResumeStore()
  const { personalInfo } = resumeData

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input
            id="fullName"
            placeholder="John Doe"
            value={personalInfo.fullName}
            onChange={(e) => setPersonalInfo({ fullName: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            value={personalInfo.email}
            onChange={(e) => setPersonalInfo({ email: e.target.value })}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            placeholder="+91 98765 43210"
            value={personalInfo.phone}
            onChange={(e) => setPersonalInfo({ phone: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            placeholder="Mumbai, India"
            value={personalInfo.location}
            onChange={(e) => setPersonalInfo({ location: e.target.value })}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="linkedin">LinkedIn</Label>
          <Input
            id="linkedin"
            placeholder="linkedin.com/in/johndoe"
            value={personalInfo.linkedin}
            onChange={(e) => setPersonalInfo({ linkedin: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="portfolio">Portfolio / GitHub</Label>
          <Input
            id="portfolio"
            placeholder="github.com/johndoe"
            value={personalInfo.portfolio}
            onChange={(e) => setPersonalInfo({ portfolio: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="summary">Professional Summary</Label>
        <Textarea
          id="summary"
          placeholder="A brief summary of your professional background and career goals..."
          className="min-h-[100px]"
          value={personalInfo.summary}
          onChange={(e) => setPersonalInfo({ summary: e.target.value })}
        />
      </div>
    </div>
  )
}
