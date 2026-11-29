"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Aperture,
  Flask,
  Moon,
  Question,
  Sun,
} from "@phosphor-icons/react";
import { motion } from "motion/react";
import { openBeginnerGuide } from "@/components/shared/first-visit-guide";
import { useTheme } from "@/components/shared/theme-provider";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { useT } from "@/lib/i18n/use-t";
import { formatSkinTypeLabel } from "@/lib/rules/skin-advisor";
import { cn } from "@/lib/utils";

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AtelierHeader() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useT();
  const { theme, toggleTheme } = useTheme();
  const { profile } = useSafeLyticData();
  const isDark = theme === "dark";

  const navItems = [
    { href: "/discover", label: t("nav.discover") },
    { href: "/ingredients", label: t("nav.ingredients") },
    { href: "/routine", label: t("nav.routine") },
    { href: "/profile", label: t("nav.profile") },
  ];

  const skinBadgeText = profile
    ? formatSkinTypeLabel(profile.skinType, locale)
    : locale === "vi"
      ? "Khảo sát da"
      : "Skin Quiz";

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:gap-4 lg:px-8">
        {/* Left: Official Shield Logo & Two-Tone Brand Wordmark */}
        <Link
          href="/"
          className="group inline-flex min-h-11 items-center gap-2 rounded-full pr-2 text-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Image
            src="/images/brand/safelytic-shield.png"
            alt=""
            width={36}
            height={36}
            priority
            className="size-8 shrink-0 object-contain drop-shadow-[0_2px_6px_rgba(27,77,137,0.18)] transition-transform duration-300 group-hover:scale-105 sm:size-9"
          />
          <span className="font-display text-title font-bold tracking-tight">
            <span className="text-[#163C6B] dark:text-foreground">Safe</span>
            <span className="text-[#4F92CE] dark:text-[#78B5EE]">Lytic</span>
          </span>
        </Link>

        {/* Center: Airy Editorial Navigation (Desktop) */}
        <nav
          aria-label={t("nav.mainNavLabel")}
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                data-tour={`nav-${item.href.slice(1)}`}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-11 items-center whitespace-nowrap px-2.5 py-2 text-chip lg:px-3.5 xl:text-subtitle font-medium transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="atelier-nav-indicator"
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className="absolute inset-x-2.5 -bottom-[13px] lg:inset-x-3.5 h-[2px] rounded-full bg-primary"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Minimal Action Cluster */}
        <div className="flex items-center gap-1.5 lg:gap-2">
          {/* Mobile shortcut to Ingredients */}
          <Link
            href="/ingredients"
            aria-label={t("nav.ingredients")}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border/70 bg-card/80 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
          >
            <Flask className="size-5" weight="light" />
          </Link>

          {/* Compact Skin Profile Pill (Desktop) */}
          <Link
            href={profile ? "/profile" : "/onboarding"}
            className="hidden lg:inline-flex min-h-11 items-center gap-2 rounded-full border border-border/70 bg-card/70 px-3 py-1.5 text-chip font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span
              className={cn(
                "size-1.5 rounded-full",
                profile ? "bg-primary" : "bg-amber-500/80",
              )}
            />
            <span>{skinBadgeText}</span>
          </Link>

          {/* Primary Scan Button */}
          <Link
            href="/scan"
            data-tour="nav-scan"
            aria-current={pathname === "/scan" ? "page" : undefined}
            className={cn(
              "hidden min-h-11 items-center gap-2 rounded-full bg-primary px-4 py-2 text-chip font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:inline-flex",
              pathname === "/scan" && "ring-2 ring-primary/30 ring-offset-2 ring-offset-background",
            )}
          >
            <Aperture className="size-4" weight="regular" />
            <span className="hidden lg:inline">{t("nav.scanProduct")}</span>
            <span className="lg:hidden">{t("nav.scan")}</span>
          </Link>

          {/* Beginner Step-by-Step Guide Trigger */}
          <button
            type="button"
            data-tour="header-guide-trigger"
            onClick={() => openBeginnerGuide(0)}
            aria-label={t("nav.guideOpen")}
            title={t("nav.guideTitle")}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border/70 bg-card/70 text-muted-foreground transition-colors hover:border-primary/45 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Question className="size-5" weight="light" />
          </button>

          {/* Minimal Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isDark ? t("nav.themeToggleLight") : t("nav.themeToggleDark")
            }
            className="inline-flex size-11 items-center justify-center rounded-full border border-border/70 bg-card/70 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isDark ? (
              <Sun className="size-5" weight="light" />
            ) : (
              <Moon className="size-5" weight="light" />
            )}
          </button>

          {/* Locale Toggle */}
          <button
            type="button"
            onClick={() => setLocale(locale === "vi" ? "en" : "vi")}
            aria-label={
              locale === "vi" ? t("nav.switchToEn") : t("nav.switchToVi")
            }
            className="inline-flex size-11 items-center justify-center rounded-full border border-border/70 bg-card/70 p-0 text-chip font-semibold tracking-wider text-foreground/80 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {locale.toUpperCase()}
          </button>
        </div>
      </div>
    </header>
  );
}
