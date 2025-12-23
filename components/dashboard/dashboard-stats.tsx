"use client"

import { useUserStore } from "@/lib/store/user-store"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, Download, BarChart3, Globe } from "lucide-react"

export function DashboardStats() {
  const { plan, downloadsRemaining, portfolioEnabled } = useUserStore()

  const stats = [
    {
      label: "Resumes Created",
      value: "3",
      icon: FileText,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      label: "Downloads",
      value: downloadsRemaining > 999 ? "Unlimited" : String(downloadsRemaining),
      icon: Download,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      label: "Avg. ATS Score",
      value: "78%",
      icon: BarChart3,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
    {
      label: "Portfolio",
      value: portfolioEnabled ? "Active" : "Inactive",
      icon: Globe,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="flex items-center gap-4 p-4">
            <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
