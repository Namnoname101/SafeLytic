"use client";

import { type ReactNode, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AtelierHeader } from "@/components/layout/atelier-header";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import {
  FirstVisitGuide,
  openBeginnerGuide,
} from "@/components/shared/first-visit-guide";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { useT } from "@/lib/i18n/use-t";
import {
  useGuestModeFlag,
  useProfileHintFlag,
} from "@/lib/storage/onboarding-flags";

function needsInitialSkinSurvey(pathname: string): boolean {
  return (
    pathname === "/" ||
    pathname === "/profile" ||
    pathname === "/discover" ||
    pathname === "/routine" ||
    pathname === "/scan" ||
    pathname === "/compare" ||
    pathname === "/ingredients"
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { locale, t } = useT();
  const pathname = usePathname();
  const router = useRouter();
  const { profile, loading } = useSafeLyticData();
  const isGuestMode = useGuestModeFlag();
  const hasProfileHint = useProfileHintFlag();

  const gatedRoute = needsInitialSkinSurvey(pathname);
  const shouldRedirectToOnboarding =
    gatedRoute && !loading && !profile && !isGuestMode;

  useEffect(() => {
    if (shouldRedirectToOnboarding) {
      router.replace("/onboarding");
    }
  }, [router, shouldRedirectToOnboarding]);

  const waitingFirstRunDecision =
    gatedRoute && !isGuestMode && !hasProfileHint && (loading || !profile);

  return (
    <div
      data-slot="app-shell"
      className="min-h-dvh w-full overflow-x-hidden bg-background bg-atelier-paper bg-lab-grid text-foreground flex flex-col"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-reading focus:font-semibold focus:text-primary-foreground"
      >
        {t("nav.skipToContent")}
      </a>

      <AtelierHeader />

      <main
        id="main-content"
        className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-28 sm:px-8 md:pt-10 md:pb-16"
      >
        {waitingFirstRunDecision ? (
          <div className="flex min-h-[55vh] flex-col items-center justify-center gap-3 text-center">
            <Image
              src="/images/brand/safelytic-shield.png"
              alt=""
              width={48}
              height={48}
              className="size-12 animate-pulse object-contain"
            />
            <p className="text-reading font-medium text-foreground">
              {locale === "en"
                ? "Opening your 4-tap skin survey…"
                : "Đang mở khảo sát làn da đầu tiên của bạn…"}
            </p>
            <p className="max-w-sm text-subtitle text-muted-foreground">
              {locale === "en"
                ? "SafeLytic calibrates every ingredient check to your skin profile first."
                : "SafeLytic cần lập nhanh hồ sơ da (~20 giây) trước khi phân tích mỹ phẩm cho bạn."}
            </p>
          </div>
        ) : (
          children
        )}
      </main>

      <footer className="border-t border-border/50 bg-background/60 pb-24 md:pb-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-subtitle text-muted-foreground sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-2.5 max-w-xl">
            <Image
              src="/images/brand/safelytic-shield.png"
              alt=""
              width={24}
              height={24}
              className="mt-0.5 size-5 shrink-0 object-contain"
            />
            <div className="space-y-1">
              <p className="font-medium text-foreground/85">
                {t("common.appName")} Atelier · EU CosIng & INCI Monograph Engine
              </p>
              <p className="leading-relaxed">{t("disclaimer.bannerShort")}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-subtitle">
            <button
              type="button"
              onClick={() => openBeginnerGuide(0)}
              className="inline-flex min-h-11 items-center text-left transition-colors hover:text-foreground"
            >
              {locale === "vi" ? "Hướng dẫn người mới" : "Beginner Guide"}
            </button>
            <Link
              href="/onboarding"
              className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
            >
              {locale === "vi" ? "Khảo sát da" : "Skin Quiz"}
            </Link>
            <Link
              href="/compare"
              className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
            >
              {locale === "vi" ? "So sánh sản phẩm" : "Compare Products"}
            </Link>
            <Link
              href="/ingredients"
              className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
            >
              {t("nav.ingredients")}
            </Link>
            <Link
              href="/admin/curation"
              className="inline-flex min-h-11 items-center text-muted-foreground/75 transition-colors hover:text-foreground"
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
