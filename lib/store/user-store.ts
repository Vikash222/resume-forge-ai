import { create } from "zustand"
import { persist } from "zustand/middleware"

export type SubscriptionPlan = "free" | "single" | "lifetime" | "ai_unlimited"

interface UserState {
  isPremium: boolean
  plan: SubscriptionPlan
  downloadsRemaining: number
  portfolioEnabled: boolean
  setPlan: (plan: SubscriptionPlan) => void
  setDownloadsRemaining: (count: number) => void
  decrementDownloads: () => void
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      isPremium: false,
      plan: "free",
      downloadsRemaining: 0,
      portfolioEnabled: false,

      setPlan: (plan) =>
        set({
          plan,
          isPremium: plan !== "free",
          portfolioEnabled: plan === "lifetime" || plan === "ai_unlimited",
          downloadsRemaining: plan === "single" ? 1 : plan === "free" ? 0 : 999999,
        }),

      setDownloadsRemaining: (count) => set({ downloadsRemaining: count }),

      decrementDownloads: () =>
        set((state) => ({
          downloadsRemaining: Math.max(0, state.downloadsRemaining - 1),
        })),
    }),
    {
      name: "user-storage",
    },
  ),
)
