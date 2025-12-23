import { create } from "zustand"
import { persist } from "zustand/middleware"

export type PortfolioTemplate = "minimal" | "modern" | "creative" | "developer" | "elegant"

interface PortfolioSettings {
  isPublished: boolean
  customSlug: string
  selectedTemplate: PortfolioTemplate
  sections: {
    about: boolean
    experience: boolean
    projects: boolean
    skills: boolean
    education: boolean
    contact: boolean
  }
  theme: "light" | "dark" | "auto"
  accentColor: string
}

interface PortfolioStore extends PortfolioSettings {
  setPublished: (isPublished: boolean) => void
  setSlug: (slug: string) => void
  setTemplate: (template: PortfolioTemplate) => void
  toggleSection: (section: keyof PortfolioSettings["sections"]) => void
  setTheme: (theme: "light" | "dark" | "auto") => void
  setAccentColor: (color: string) => void
}

export const usePortfolioStore = create<PortfolioStore>()(
  persist(
    (set) => ({
      isPublished: false,
      customSlug: "",
      selectedTemplate: "modern",
      sections: {
        about: true,
        experience: true,
        projects: true,
        skills: true,
        education: true,
        contact: true,
      },
      theme: "dark",
      accentColor: "#10b981",

      setPublished: (isPublished) => set({ isPublished }),
      setSlug: (customSlug) => set({ customSlug }),
      setTemplate: (selectedTemplate) => set({ selectedTemplate }),
      toggleSection: (section) =>
        set((state) => ({
          sections: { ...state.sections, [section]: !state.sections[section] },
        })),
      setTheme: (theme) => set({ theme }),
      setAccentColor: (accentColor) => set({ accentColor }),
    }),
    {
      name: "portfolio-storage",
    },
  ),
)
