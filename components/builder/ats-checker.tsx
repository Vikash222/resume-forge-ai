"use client"

import { useState } from "react"
import { useResumeStore } from "@/lib/store/resume-store"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, CheckCircle2, XCircle, AlertCircle, Sparkles, Lock } from "lucide-react"

interface ATSResult {
  score: number
  matchedKeywords: string[]
  missingKeywords: string[]
  suggestions: string[]
}

export function AtsChecker() {
  const { resumeData } = useResumeStore()
  const [jobDescription, setJobDescription] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ATSResult | null>(null)

  const analyzeResume = () => {
    if (!jobDescription.trim()) return

    setLoading(true)

    // Simulate ATS analysis
    setTimeout(() => {
      const jdWords = jobDescription
        .toLowerCase()
        .split(/\W+/)
        .filter((w) => w.length > 3)
      const resumeText = JSON.stringify(resumeData).toLowerCase()
      const resumeWords = new Set(resumeText.split(/\W+/))

      const matchedKeywords = jdWords.filter((w) => resumeWords.has(w)).slice(0, 15)
      const missingKeywords = jdWords
        .filter((w) => !resumeWords.has(w))
        .filter((w, i, arr) => arr.indexOf(w) === i)
        .slice(0, 10)

      const score = Math.min(95, Math.max(30, (matchedKeywords.length / Math.max(jdWords.length / 3, 1)) * 100))

      setResult({
        score: Math.round(score),
        matchedKeywords: [...new Set(matchedKeywords)],
        missingKeywords,
        suggestions: [
          "Add more action verbs to your experience descriptions",
          "Include measurable achievements with numbers",
          "Ensure your skills section covers all required technologies",
        ],
      })
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="p-4">
      <h2 className="mb-4 text-lg font-semibold text-foreground">ATS Score Checker</h2>
      <p className="mb-6 text-sm text-muted-foreground">
        Paste a job description to check how well your resume matches the requirements.
      </p>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="jd">Job Description</Label>
          <Textarea
            id="jd"
            placeholder="Paste the job description here..."
            className="min-h-[150px]"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>

        <Button className="w-full gap-2" onClick={analyzeResume} disabled={loading || !jobDescription.trim()}>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            "Check ATS Score"
          )}
        </Button>
      </div>

      {result && (
        <div className="mt-6 space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between text-base">
                ATS Score
                <span
                  className={`text-2xl font-bold ${
                    result.score >= 70 ? "text-emerald-500" : result.score >= 50 ? "text-amber-500" : "text-destructive"
                  }`}
                >
                  {result.score}%
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={result.score} className="h-2" />
              <p className="mt-2 text-xs text-muted-foreground">
                {result.score >= 70
                  ? "Great match! Your resume aligns well with this job."
                  : result.score >= 50
                    ? "Good start. Add more relevant keywords to improve."
                    : "Consider revising your resume to better match the job requirements."}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Matched Keywords
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {result.matchedKeywords.length > 0 ? (
                  result.matchedKeywords.map((keyword) => (
                    <Badge key={keyword} variant="secondary" className="bg-emerald-500/10 text-emerald-600">
                      {keyword}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No matches found</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <XCircle className="h-4 w-4 text-destructive" />
                Missing Keywords
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {result.missingKeywords.length > 0 ? (
                  result.missingKeywords.map((keyword) => (
                    <Badge key={keyword} variant="secondary" className="bg-destructive/10 text-destructive">
                      {keyword}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">All keywords matched!</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <AlertCircle className="h-4 w-4 text-amber-500" />
                Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {result.suggestions.map((suggestion, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                    {suggestion}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="flex items-start gap-3 p-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground">Want AI-powered feedback?</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Upgrade to get detailed AI analysis, bullet point rewrites, and impact scoring.
                </p>
                <Button size="sm" className="mt-3 gap-2">
                  <Lock className="h-3 w-3" />
                  Upgrade to Pro
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
