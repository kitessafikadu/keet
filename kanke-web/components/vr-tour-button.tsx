"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"
import { VRScene } from "@/components/vr-scene"
import { useLanguage } from "@/hooks/use-language"
import { t } from "@/lib/i18n"
import { Glasses } from "lucide-react"

interface VRTourButtonProps {
  propertyId?: string
  propertyName?: string
  compact?: boolean
  onOpen?: () => void
}

export function VRTourButton({ propertyId, propertyName = "Property", compact = false, onOpen }: VRTourButtonProps) {
  const [showVR, setShowVR] = useState(false)
  const { language } = useLanguage()

  const handleOpen = () => {
    setShowVR(true)
    onOpen?.()
  }

  if (showVR) {
    return (
      <div className={compact ? "w-auto" : "w-full h-96 rounded-lg overflow-hidden border border-border"}>
        <VRScene propertyName={propertyName} onClose={() => setShowVR(false)} />
      </div>
    )
  }

  return (
    <Button
      onClick={handleOpen}
      variant={compact ? "outline" : "default"}
      size={compact ? "sm" : "default"}
      className="gap-2 w-full"
    >
      <Glasses className="w-4 h-4" />
      {!compact && t("vr.view_360_tour", language)}
      {compact && "360°"}
    </Button>
  )
}
