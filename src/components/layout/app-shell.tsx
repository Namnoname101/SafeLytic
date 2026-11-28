"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { AtelierHeader } from "@/components/layout/atelier-header";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { BotanicalMonogram } from "@/components/shared/atelier-art";
import {
  FirstVisitGuide,
  openBeginnerGuide,
} from "@/components/shared/first-visit-guide";
import { useT } from "@/lib/i18n/use-t";

export function AppShell({ children }: { children: ReactNode }) {
  const { locale, t } = useT();

  return (
    <div
      data-slot="app-shell"
      className="min-h-dvh w-full overflow-x-hidden bg-background bg-atelier-paper bg-lab-grid text-foreground flex flex-col"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        {t("nav.skipToContent")}
      </a>

      <AtelierHeader />

      <main
        id="main-content"
        className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-28 sm:px-8 md:pt-10 md:pb-16"
      >
        {children}
      </main>

      <footer className="border-t border-border/50 bg-background/60 pb-24 md:pb-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-xs text-muted-foreground sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-2.5 max-w-xl">
            <BotanicalMonogram className="mt-0.5 size-4 shrink-0 text-primary/70" />
            <div className="space-y-1">
              <p className="font-medium text-foreground/85">
                {t("common.appName")} Atelier · EU CosIng & INCI Monograph Engine
              </p>
              <p className="leading-relaxed">{t("disclaimer.bannerShort")}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <button
              type="button"
              onClick={() => openBeginnerGuide(0)}
              className="text-left transition-colors hover:text-foreground"
            >
              {locale === "vi" ? "Hướng dẫn người mới" : "Beginner Guide"}
            </button>
            <Link
              href="/onboarding"
              className="transition-colors hover:text-foreground"
            >
              {locale === "vi" ? "Khảo sát da" : "Skin Quiz"}
            </Link>
            <Link
              href="/compare"
              className="transition-colors hover:text-foreground"
            >
              {locale === "vi" ? "So sánh sản phẩm" : "Compare Products"}
            </Link>
            <Link
              href="/ingredients"
              className="transition-colors hover:text-foreground"
            >
              {t("nav.ingredients")}
            </Link>
            <Link
              href="/admin/curation"
              className="text-muted-foreground/75 transition-colors hover:text-foreground"
            >
              {t("nav.adminCuration")}
            </Link>
          </div>
        </div>
      </footer>

      <FirstVisitGuide />

      <MobileBottomNav />
    </div>
  );
}
