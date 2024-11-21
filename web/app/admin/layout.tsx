"use client"

import type React from "react"

import { useAuth } from "@/hooks/use-auth"
import { useLanguage } from "@/hooks/use-language"
import { t } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { BarChart3, Users, Home, Settings, LogOut, Menu } from "lucide-react"
import { useState } from "react"

const ADMIN_USERS = ["admin@keet.et", "admin@ethiopianre.et"]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { user, logout } = useAuth()
  const { language } = useLanguage()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push("/auth/login")
    } else if ((user.user_type as string) !== "admin" && !ADMIN_USERS.includes(user.email.toLowerCase())) {
      router.push("/")
    } else {
      setIsAdmin(true)
    }
  }, [user, router])

  if (!isAdmin) {
    return null
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const menuItems = [
    { label: "Analytics", href: "/admin", icon: BarChart3 },
    { label: "Users", href: "/admin/users", icon: Users },
    { label: "Properties", href: "/admin/properties", icon: Home },
    { label: "Settings", href: "/admin/settings", icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="md:hidden border-b border-border bg-card">
        <div className="flex items-center justify-between p-4">
          <Link href="/admin" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-primary-foreground text-sm font-bold">
              KE
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2">
            <Menu className="w-6 h-6" />
          </button>
          <LanguageSwitcher />
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${sidebarOpen ? "block" : "hidden"} md:block w-64 border-r border-border bg-card min-h-screen`}
        >
          <div className="p-6 space-y-8">
            {/* Logo */}
            <Link href="/admin" className="hidden md:flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
                KE
              </div>
              <span className="font-bold text-foreground">Admin Panel</span>
            </Link>

            {/* Menu */}
            <nav className="space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/10 text-foreground hover:text-primary transition-colors"
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            {/* User Info */}
            <div className="border-t border-border pt-6 space-y-4">
              <div className="px-4 space-y-2">
                <p className="text-sm text-muted-foreground">Admin</p>
                <p className="font-semibold text-foreground truncate">{user?.full_name}</p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </div>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" onClick={handleLogout}>
                <LogOut className="w-4 h-4" />
                {t("nav.logout", language)}
              </Button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-screen">{children}</main>
      </div>
    </div>
  )
}
