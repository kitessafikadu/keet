"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { MessagesView } from "@/components/messages-view"
import { Suspense } from "react"
import { useLanguage } from "@/hooks/use-language"
import { t } from "@/lib/i18n"

export default function SellerChatPage() {
  const { language } = useLanguage()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Suspense fallback={<div className="p-8 text-center">Loading chat...</div>}>
          <MessagesView />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
