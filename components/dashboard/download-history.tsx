"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileText, Clock } from "lucide-react"

interface DownloadRecord {
  id: string
  resumeName: string
  date: string
  format: string
}

// Mock data
const mockDownloads: DownloadRecord[] = [
  {
    id: "1",
    resumeName: "Software Engineer Resume",
    date: "2024-01-15 14:30",
    format: "PDF",
  },
  {
    id: "2",
    resumeName: "Software Engineer Resume",
    date: "2024-01-14 09:15",
    format: "PDF",
  },
  {
    id: "3",
    resumeName: "Product Manager Resume",
    date: "2024-01-10 16:45",
    format: "PDF",
  },
]

export function DownloadHistory() {
  if (mockDownloads.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Download className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-foreground">No downloads yet</h3>
          <p className="mt-2 text-center text-sm text-muted-foreground">Download a resume to see your history here</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Clock className="h-5 w-5" />
          Download History
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockDownloads.map((download) => (
            <div key={download.id} className="flex items-center justify-between rounded-lg border border-border p-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-muted">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{download.resumeName}</p>
                  <p className="text-xs text-muted-foreground">{download.date}</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                {download.format}
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
