import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Language } from "@/lib/i18n"

interface LanguageStore {
  language: Language
  setLanguage: (lang: Language) => void
}

export const useLanguage = create<LanguageStore>()(
  persist(
    (set) => ({
      language: "en" as Language,
      setLanguage: (lang: Language) => set({ language: lang }),
    }),
    {
      name: "language-store",
    },
  ),
)
