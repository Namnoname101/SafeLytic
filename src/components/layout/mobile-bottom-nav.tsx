"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Aperture,
  CalendarBlank,
  Compass,
  House,
  User,
} from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { t } = useT();

  const items = [
    { href: "/", label: t("nav.home"), Icon: House, primary: false },
    { href: "/discover", label: t("nav.discover"), Icon: Compass, primary: false },
    { href: "/scan", label: t("nav.scan"), Icon: Aperture, primary: true },
    { href: "/routine", label: t("nav.routine"), Icon: CalendarBlank, primary: false },
    { href: "/profile", label: t("nav.profile"), Icon: User, primary: false },
  ];

  return (
    <nav
      aria-label={t("nav.mobileNavLabel")}
      className="fixed bottom-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 md:hidden"
    >
      <div className="grid grid-cols-5 items-center rounded-full border border-border/80 bg-card/88 px-2 py-1.5 shadow-[0_12px_36px_-10px_rgba(16,33,58,0.18)] backdrop-blur-xl">
        {items.map(({ href, label, Icon, primary }) => {
          const active =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);

          if (primary) {
            return (
              <Link
                key={href}
                href={href}
                data-tour="mobile-nav-scan"
                aria-current={active ? "page" : undefined}
                className="flex flex-col items-center justify-center rounded-full text-eyebrow font-medium tracking-[0.08em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  className={cn(
                    "-mt-6 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md ring-4 ring-background transition-transform active:scale-95",
                    active && "outline outline-2 outline-offset-2 outline-primary/50",
                  )}
                >
                  <Icon className="size-6" weight="regular" />
                </span>
                <span
                  className={cn(
                    "mt-0.5 text-eyebrow font-semibold tracking-[0.08em] text-primary",
                    active && "underline underline-offset-4",
                  )}
                >
                  {label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={href}
              href={href}
              data-tour={
                href === "/" ? "mobile-nav-home" : `mobile-nav-${href.slice(1)}`
              }
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-full px-0 text-eyebrow font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {active && (
                <motion.span
                  layoutId="atelier-mobile-pill"
                  transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                  className="absolute inset-x-1.5 inset-y-1 -z-10 rounded-full bg-primary/10"
                />
              )}
              <Icon
                className="size-4.5"
                weight={active ? "fill" : "light"}
              />
              <span className="max-w-full whitespace-nowrap text-eyebrow tracking-[0.08em]">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
