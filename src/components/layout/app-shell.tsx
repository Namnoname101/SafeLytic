"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { FlaskConical, Languages, Moon, ShieldCheck, Sun } from "lucide-react";
import { DesktopSidebar } from "@/components/layout/desktop-sidebar";
import { DisclaimerBanner } from "@/components/layout/disclaimer-banner";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { useTheme } from "@/components/shared/theme-provider";
import { useT } from "@/lib/i18n/use-t";

export function AppShell({ children }: { children: ReactNode }) {
  const { locale, setLocale, t } = useT();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      data-slot="app-shell"
      className="min-h-dvh w-full overflow-x-hidden bg-background bg-lab-grid text-foreground flex flex-col md:flex-row"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-2xl focus:bg-primary focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
      >
        {t("nav.skipToContent")}
      </a>

      <DesktopSidebar />

      <div className="flex min-w-0 flex-1 flex-col md:pl-64">
        <header className="md:hidden sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-border bg-background/90 px-4 py-2 backdrop-blur-md">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-2xl px-1 font-display text-base font-bold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex size-8 items-center justify-center rounded-xl bg-secondary text-primary">
              <ShieldCheck className="size-4.5" aria-hidden="true" />
            </span>
            <span>{t("common.appName")}</span>
          </Link>

          <div className="flex items-center gap-1.5">
            <Link
              href="/ingredients"
              aria-label={t("nav.ingredients")}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-input bg-card px-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <FlaskConical className="size-3.5 text-primary" aria-hidden="true" />
              <span>INCI</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? t("nav.themeToggleLight") : t("nav.themeToggleDark")
              }
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-2xl border border-input bg-card text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
              {isDark ? (
                <Sun className="size-4" aria-hidden="true" />
              ) : (
                <Moon className="size-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setLocale(locale === "vi" ? "en" : "vi")}
              aria-label={
                locale === "vi" ? t("nav.switchToEn") : t("nav.switchToVi")
              }
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-2xl border border-input bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
              <Languages className="size-3.5" aria-hidden="true" />
              <span>{locale.toUpperCase()}</span>
            </button>
          </div>
        </header>

        <div className="mx-auto w-full max-w-5xl px-4 pt-3 md:px-8 md:pt-6">
          <DisclaimerBanner />
        </div>

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-5xl flex-1 px-4 pt-4 pb-[calc(6.5rem+env(safe-area-inset-bottom,0px))] md:px-8 md:py-6 focus:outline-none"
        >
          {children}
        </main>
      </div>

      <MobileBottomNav />
    </div>
  );
}
