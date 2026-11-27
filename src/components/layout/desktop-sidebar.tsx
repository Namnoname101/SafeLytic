"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  CalendarCheck2,
  ClipboardCheck,
  Compass,
  FlaskConical,
  Home,
  Languages,
  Moon,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
  UserCheck,
} from "lucide-react";
import { useTheme } from "@/components/shared/theme-provider";
import { Separator } from "@/components/ui/separator";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { INGREDIENTS_KB } from "@/lib/data/ingredients";
import { PRODUCTS_CATALOG } from "@/lib/data/products";
import { useT } from "@/lib/i18n/use-t";
import { evaluateRoutineConflicts } from "@/lib/rules/routine-conflict-engine";
import { formatSkinTypeLabel } from "@/lib/rules/skin-advisor";
import { cn } from "@/lib/utils";
import { CURRENT_RULE_VERSION } from "@/types/domain";

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

interface NavEntry {
  href: string;
  label: string;
  Icon: typeof Home;
  badgeText?: string;
  badgeTone?: "neutral" | "warn";
}

export function DesktopSidebar() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useT();
  const { theme, toggleTheme } = useTheme();
  const {
    profile,
    routine,
    feedbackReports,
    productSubmissions,
    communityProducts,
  } = useSafeLyticData();

  const conflictCount = routine
    ? evaluateRoutineConflicts(routine, profile).filter(
        (c) => c.type !== "smart_split",
      ).length
    : 0;
  const pendingFeedbackCount = feedbackReports.filter(
    (r) => r.status === "pending",
  ).length;
  const pendingSubmissionCount = productSubmissions.filter(
    (s) => s.status === "pending",
  ).length;
  const totalCurationPending = pendingFeedbackCount + pendingSubmissionCount;
  const totalCatalogCount =
    PRODUCTS_CATALOG.length + communityProducts.length;
  const shieldCount =
    (profile?.allergies.length ?? 0) +
    (profile?.watchlistIngredientIds.length ?? 0);

  const discoveryLinks: NavEntry[] = [
    { href: "/", label: t("nav.home"), Icon: Home },
    {
      href: "/discover",
      label: t("nav.discover"),
      Icon: Compass,
      badgeText: String(totalCatalogCount),
      badgeTone: "neutral",
    },
    {
      href: "/ingredients",
      label: t("nav.ingredients"),
      Icon: FlaskConical,
      badgeText: String(INGREDIENTS_KB.length),
      badgeTone: "neutral",
    },
  ];

  const personalLinks: NavEntry[] = [
    {
      href: "/routine",
      label: t("nav.routine"),
      Icon: CalendarCheck2,
      badgeText: conflictCount > 0 ? String(conflictCount) : undefined,
      badgeTone: conflictCount > 0 ? "warn" : "neutral",
    },
    { href: "/onboarding", label: t("nav.onboarding"), Icon: Sparkles },
    { href: "/profile", label: t("nav.profile"), Icon: User },
  ];

  const isDark = theme === "dark";

  const renderNavLink = ({
    href,
    label,
    Icon,
    badgeText,
    badgeTone,
  }: NavEntry) => {
    const active = isRouteActive(pathname, href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group relative flex min-h-11 items-center justify-between gap-2 rounded-2xl px-3 py-2 text-sm font-medium transition-all",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          active
            ? "bg-secondary text-secondary-foreground font-semibold shadow-xs"
            : "text-muted-foreground hover:bg-accent hover:text-foreground",
        )}
      >
        <span className="flex min-w-0 items-center gap-3">
          {active && (
            <span
              aria-hidden="true"
              className="h-4 w-1 shrink-0 rounded-full bg-primary"
            />
          )}
          <Icon className="size-4.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{label}</span>
        </span>

        {badgeText && (
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-mono text-xs font-semibold",
              badgeTone === "warn"
                ? "bg-verdict-avoid-bg text-verdict-avoid-fg border border-verdict-avoid-border"
                : active
                  ? "bg-card text-foreground"
                  : "bg-muted text-muted-foreground",
            )}
          >
            {badgeTone === "warn" && (
              <AlertTriangle className="size-3" aria-hidden="true" />
            )}
            <span>{badgeText}</span>
          </span>
        )}
      </Link>
    );
  };

  return (
    <aside
      data-slot="desktop-sidebar"
      className="hidden md:flex md:fixed md:inset-y-0 md:left-0 md:z-30 md:w-64 md:flex-col border-r border-border bg-card/95 backdrop-blur-md"
    >
      {/* Clean Brand Header */}
      <div className="flex items-center justify-between gap-2 px-4 pt-5 pb-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-primary/15 bg-secondary text-primary shadow-xs">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-base font-bold leading-tight text-foreground">
              {t("common.appName")}
            </p>
            <p className="font-mono text-xs font-medium text-muted-foreground">
              INCI LAB v{CURRENT_RULE_VERSION.slice(0, 3)}
            </p>
          </div>
        </Link>
      </div>

      {/* Primary Quick Scan Spotlight CTA */}
      <div className="px-3 pb-4">
        <Link
          href="/scan"
          aria-current={isRouteActive(pathname, "/scan") ? "page" : undefined}
          className={cn(
            "flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl px-4 py-2.5 font-display text-sm font-bold shadow-sm transition-all",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            isRouteActive(pathname, "/scan")
              ? "bg-primary text-primary-foreground ring-2 ring-secondary"
              : "bg-primary text-primary-foreground hover:bg-primary/90",
          )}
        >
          <ScanLine className="size-4.5 shrink-0" aria-hidden="true" />
          <span>{t("nav.scan")}</span>
        </Link>
      </div>

      <Separator />

      {/* Grouped Navigation Sections */}
      <nav
        aria-label={t("nav.mainNavLabel")}
        className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
      >
        <div className="space-y-1.5">
          <p className="px-3 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Khám phá &amp; Dữ liệu
          </p>
          <div className="space-y-1">{discoveryLinks.map(renderNavLink)}</div>
        </div>

        <div className="space-y-1.5">
          <p className="px-3 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Cá nhân &amp; Chu trình
          </p>
          <div className="space-y-1">{personalLinks.map(renderNavLink)}</div>
        </div>

        <div className="space-y-1.5">
          <p className="px-3 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Quản trị
          </p>
          {renderNavLink({
            href: "/admin/curation",
            label: t("nav.adminCuration"),
            Icon: ClipboardCheck,
            badgeText:
              totalCurationPending > 0
                ? String(totalCurationPending)
                : undefined,
            badgeTone: "neutral",
          })}
        </div>
      </nav>

      {/* Live Skin Profile Snapshot Card */}
      <div className="px-3 pb-3">
        <Link
          href={profile ? "/profile" : "/onboarding"}
          className="block rounded-2xl border border-border bg-card-soft p-3 transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
              <UserCheck className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-xs font-bold text-foreground">
                {profile?.displayName || "Chưa làm khảo sát da"}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {profile
                  ? `${formatSkinTypeLabel(profile.skinType, locale)} • ${shieldCount} chất tránh`
                  : "Thiết lập trong 60 giây"}
              </p>
            </div>
          </div>
        </Link>
      </div>

      <Separator />

      {/* Theme & Language Controls */}
      <div className="flex items-center gap-2 p-3">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            isDark ? t("nav.themeToggleLight") : t("nav.themeToggleDark")
          }
          className="inline-flex min-h-11 min-w-11 flex-1 items-center justify-center gap-2 rounded-2xl border border-input bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
        >
          {isDark ? (
            <Sun className="size-4 shrink-0" aria-hidden="true" />
          ) : (
            <Moon className="size-4 shrink-0" aria-hidden="true" />
          )}
          <span>{t(isDark ? "nav.themeLightLabel" : "nav.themeDarkLabel")}</span>
        </button>

        <button
          type="button"
          onClick={() => setLocale(locale === "vi" ? "en" : "vi")}
          aria-label={
            locale === "vi" ? t("nav.switchToEn") : t("nav.switchToVi")
          }
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-2xl border border-input bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
        >
          <Languages className="size-4 shrink-0" aria-hidden="true" />
          <span>{locale.toUpperCase()}</span>
        </button>
      </div>
    </aside>
  );
}
