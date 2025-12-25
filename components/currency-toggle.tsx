"use client"

import { Button } from "@/components/ui/button"
import { useCurrency } from "@/hooks/use-currency"

export function CurrencyToggle() {
  const { currency, setCurrency } = useCurrency()

  return (
    <div className="flex gap-2 border border-border rounded-lg p-1">
      <Button
        variant={currency === "etb" ? "default" : "ghost"}
        size="sm"
        onClick={() => setCurrency("etb")}
        className="text-xs"
      >
        ETB
      </Button>
      <Button
        variant={currency === "usd" ? "default" : "ghost"}
        size="sm"
        onClick={() => setCurrency("usd")}
        className="text-xs"
      >
        USD
      </Button>
    </div>
  )
}
