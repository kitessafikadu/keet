"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/hooks/use-language";
import { useAuth } from "@/hooks/use-auth";
import { t } from "@/lib/i18n";
import { LanguageSwitcher } from "./language-switcher";
import { MessageSquare, User, LogOut, Search, PlusCircle, Shield, LayoutDashboard, Menu, X } from "lucide-react";

export function Navbar() {
  const router = useRouter();
  const { language } = useLanguage();
  const { user, isAuthenticated, logout } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    router.push("/auth/login");
  };

  const authed = mounted && isAuthenticated && user;
  const isAdmin = authed && user.user_type === "admin";
  const canAddProperty = authed && (user.user_type === "seller" || user.user_type === "agent");

  const profileHref = authed
    ? isAdmin
      ? "/admin"
      : `/profile/${user.user_type}/${user.id}`
    : "/auth/login";

  const chatHref = authed && !isAdmin
    ? `/profile/${user.user_type}/${user.id}/chat`
    : "/auth/login";

  return (
    <nav className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center text-primary-foreground font-bold shadow-lg">
            K
          </div>
          <h1 className="text-2xl font-bold text-foreground">Keet</h1>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/browse"
            className="text-foreground hover:text-primary transition-colors flex items-center gap-1.5"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">{t("nav.browse", language)}</span>
          </Link>

          {authed && (
            <Link
              href="/dashboard"
              className="text-foreground hover:text-primary transition-colors flex items-center gap-1.5"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden md:inline">Dashboard</span>
            </Link>
          )}

          {canAddProperty && (
            <Link
              href="/property/add"
              className="text-foreground hover:text-primary transition-colors flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden md:inline">Add Property</span>
            </Link>
          )}

          {authed && !isAdmin && (
            <Link
              href={chatHref}
              className="text-foreground hover:text-primary transition-colors flex items-center gap-1.5"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">{t("nav.chat", language)}</span>
            </Link>
          )}

          {authed ? (
            <>
              <Link
                href={profileHref}
                className="text-foreground hover:text-primary transition-colors flex items-center gap-1.5"
              >
                {isAdmin ? <Shield className="w-4 h-4" /> : <User className="w-4 h-4" />}
                <span className="hidden sm:inline">
                  {isAdmin ? "Admin" : user.full_name?.split(" ")[0] || t("nav.profile", language)}
                </span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="text-foreground hover:text-primary transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {t("nav.logout", language)}
                </span>
              </button>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="text-foreground hover:text-primary transition-colors text-sm sm:text-base"
              >
                {t("nav.login", language)}
              </Link>
              <Link
                href="/auth/signup"
                className="hidden sm:inline-block px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                {t("nav.signup", language)}
              </Link>
            </>
          )}
          <LanguageSwitcher />
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-1.5 rounded-md text-foreground hover:bg-muted"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-3 space-y-2">
          <Link
            href="/browse"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm text-foreground hover:text-primary"
          >
            {t("nav.browse", language)}
          </Link>
          {authed && (
            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm text-foreground hover:text-primary"
            >
              Dashboard
            </Link>
          )}
          {canAddProperty && (
            <Link
              href="/property/add"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm text-foreground hover:text-primary"
            >
              Add Property
            </Link>
          )}
          {authed && !isAdmin && (
            <Link
              href={chatHref}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm text-foreground hover:text-primary"
            >
              {t("nav.chat", language)}
            </Link>
          )}
          {authed ? (
            <>
              <Link
                href={profileHref}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm text-foreground hover:text-primary"
              >
                {isAdmin ? "Admin Panel" : t("nav.profile", language)}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="block w-full text-left py-2 text-sm text-destructive"
              >
                {t("nav.logout", language)}
              </button>
            </>
          ) : (
            <div className="flex gap-3 pt-2">
              <Link
                href="/auth/login"
                onClick={() => setMobileOpen(false)}
                className="text-sm text-foreground hover:text-primary py-1.5"
              >
                {t("nav.login", language)}
              </Link>
              <Link
                href="/auth/signup"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-sm font-medium"
              >
                {t("nav.signup", language)}
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
