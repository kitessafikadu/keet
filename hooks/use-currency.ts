"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Currency } from "@/lib/currency"

interface CurrencyStore {
  currency: Currency
  setCurrency: (currency: Currency) => void
}

export const useCurrencyStore = create<CurrencyStore>()(
  persist(
    (set) => ({
      currency: "etb",
      setCurrency: (currency: Currency) => set({ currency }),
    }),
    {
      name: "currency-storage",
    },
  ),
)

export function useCurrency() {
  const { currency, setCurrency } = useCurrencyStore()
  return { currency, setCurrency }
}
