"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { MessagesView } from "@/components/messages-view"
import { useLanguage } from "@/hooks/use-language"
import { t } from "@/lib/i18n"

export default function AgentChatPage() {
  const { language } = useLanguage()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">{t("messages.title", language)}</h1>
          <p className="text-muted-foreground mt-2">Manage your client conversations and inquiries</p>
        </div>
        <MessagesView />
      </main>
      <Footer />
    </div>
  )
}
