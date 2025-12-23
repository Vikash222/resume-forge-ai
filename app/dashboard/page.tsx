"use client"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { useUserStore } from "@/lib/store/user-store"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { ResumeList } from "@/components/dashboard/resume-list"
import { DownloadHistory } from "@/components/dashboard/download-history"
import { PortfolioSection } from "@/components/dashboard/portfolio-section"
import { SubscriptionCard } from "@/components/dashboard/subscription-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function DashboardPage() {
  const { user } = useAuth()
  const { plan, isPremium, portfolioEnabled } = useUserStore()

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-muted/30">
        <DashboardHeader />

        <main className="container px-4 py-8 md:px-6">
          {/* Welcome Section */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground md:text-3xl">
                Welcome back, {user?.displayName || user?.email?.split("@")[0] || "User"}
              </h1>
              <p className="mt-1 text-muted-foreground">Manage your resumes and track your progress</p>
            </div>
            <Button asChild className="gap-2">
              <Link href="/builder">
                <Plus className="h-4 w-4" />
                New Resume
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <DashboardStats />

          {/* Main Content */}
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {/* Main Column */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="resumes">
                <TabsList className="mb-4">
                  <TabsTrigger value="resumes">My Resumes</TabsTrigger>
                  <TabsTrigger value="downloads">Downloads</TabsTrigger>
                  {portfolioEnabled && <TabsTrigger value="portfolio">Portfolio</TabsTrigger>}
                </TabsList>

                <TabsContent value="resumes">
                  <ResumeList />
                </TabsContent>

                <TabsContent value="downloads">
                  <DownloadHistory />
                </TabsContent>

                {portfolioEnabled && (
                  <TabsContent value="portfolio">
                    <PortfolioSection />
                  </TabsContent>
                )}
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <SubscriptionCard />
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
