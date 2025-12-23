"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { FileText, Edit3, Layout, BarChart3, Save, User, LogOut, ChevronDown } from "lucide-react"
import { MobilePreviewModal } from "@/components/builder/mobile-preview-modal"
import { DownloadButton } from "@/components/builder/download-button"

type ActivePanel = "editor" | "templates" | "ats"

interface BuilderHeaderProps {
  activePanel: ActivePanel
  setActivePanel: (panel: ActivePanel) => void
}

export function BuilderHeader({ activePanel, setActivePanel }: BuilderHeaderProps) {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    await logout()
    router.push("/")
  }

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-background px-4">
      <div className="flex items-center gap-4 lg:gap-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
            <FileText className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="hidden font-bold text-foreground sm:inline">ResumeForge</span>
        </Link>

        <nav className="flex items-center gap-1">
          <button
            onClick={() => setActivePanel("editor")}
            className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium transition-colors sm:gap-2 sm:px-3 ${
              activePanel === "editor"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Edit3 className="h-4 w-4" />
            <span className="hidden sm:inline">Editor</span>
          </button>
          <button
            onClick={() => setActivePanel("templates")}
            className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium transition-colors sm:gap-2 sm:px-3 ${
              activePanel === "templates"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Layout className="h-4 w-4" />
            <span className="hidden sm:inline">Templates</span>
          </button>
          <button
            onClick={() => setActivePanel("ats")}
            className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium transition-colors sm:gap-2 sm:px-3 ${
              activePanel === "ats"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">ATS</span>
          </button>
        </nav>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <MobilePreviewModal />

        <Button variant="ghost" size="sm" className="hidden gap-2 lg:flex">
          <Save className="h-4 w-4" />
          Save
        </Button>

        <DownloadButton />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-1 sm:gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                {user?.email?.charAt(0).toUpperCase() || "U"}
              </div>
              <ChevronDown className="hidden h-4 w-4 sm:block" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem asChild>
              <Link href="/dashboard" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Dashboard
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2 text-destructive">
              <LogOut className="h-4 w-4" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
