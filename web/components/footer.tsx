"use client"

import { useLanguage } from "@/hooks/use-language"
import { t } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

export function Footer() {
  const { language, setLanguage } = useLanguage()

  return (
    <footer className="border-t border-border py-12 px-4 bg-card/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-2">
            <h4 className="font-bold text-foreground">Kanke</h4>
            <p className="text-sm text-muted-foreground">Connecting buyers, sellers, and agents with VR tours</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-foreground text-sm">Platform</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>
                <Link href="/browse" className="hover:text-primary transition-colors">
                  {t("nav.browse", language)}
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="hover:text-primary transition-colors">
                  {t("nav.login", language)}
                </Link>
              </li>
              <li>
                <Link href="/auth/signup" className="hover:text-primary transition-colors">
                  {t("nav.signup", language)}
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-foreground text-sm">Support</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">Help Center</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Contact Us</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-foreground text-sm">Languages</h4>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2 w-fit bg-transparent">
                  <span>{language === "en" ? "English" : language === "am" ? "አማርኛ" : "Afaan Oromoo"}</span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem onClick={() => setLanguage("en")} className={language === "en" ? "bg-accent" : ""}>
                  English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("am")} className={language === "am" ? "bg-accent" : ""}>
                  አማርኛ
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("om")} className={language === "om" ? "bg-accent" : ""}>
                  Afaan Oromoo
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
          <p>© 2025 Kanke - Ethiopian VR Real Estate Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
