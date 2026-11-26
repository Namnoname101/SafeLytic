"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarCheck2,
  Compass,
  Home,
  ScanLine,
  User,
} from "lucide-react";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const { t } = useT();

  const items = [
    { href: "/", label: t("nav.home"), Icon: Home, primary: false },
    { href: "/discover", label: t("nav.discover"), Icon: Compass, primary: false },
    { href: "/scan", label: t("nav.scan"), Icon: ScanLine, primary: true },
    { href: "/routine", label: t("nav.routine"), Icon: CalendarCheck2, primary: false },
    { href: "/profile", label: t("nav.profile"), Icon: User, primary: false },
  ] as const;

  return (
    <nav
      data-slot="mobile-bottom-nav"
      aria-label={t("nav.mobileNavLabel")}
      className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/90 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-5 items-end gap-0.5 px-1 pt-1.5 pb-1.5">
        {items.map(({ href, label, Icon, primary }) => {
          const active = isRouteActive(pathname, href);
          // M1: disable prefetch until M4 routes are created
          const prefetch = href === "/" ? undefined : false;

          if (primary) {
            return (
              <li key={href} className="flex justify-center">
                <Link
                  href={href}
                  prefetch={prefetch}
                  aria-current={active ? "page" : undefined}
                  className="group -mt-5 flex min-h-12 min-w-12 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <span
                    className={cn(
                      "flex min-h-14 min-w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-4 ring-background transition-transform duration-150 group-active:scale-95",
                      active && "ring-secondary",
                    )}
                  >
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="whitespace-nowrap">{label}</span>
                </Link>
              </li>
            );
          }

          return (
            <li key={href} className="flex justify-center">
              <Link
                href={href}
                prefetch={prefetch}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-12 min-w-12 w-full flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1 text-xs font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  active
                    ? "bg-secondary/70 text-foreground font-semibold"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                <Icon className="size-5 shrink-0" aria-hidden="true" />
                <span className="truncate max-w-full">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
