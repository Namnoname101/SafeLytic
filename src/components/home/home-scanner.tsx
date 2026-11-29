"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Aperture } from "@phosphor-icons/react";
import { buttonVariants } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";
import { scanEntryHref, type ScanMethod } from "@/lib/scan/scan-entry";
import { cn } from "@/lib/utils";

export interface HomeScannerProps {
  showSampleLink: boolean;
  statusBadge?: ReactNode;
}

const SCAN_METHODS: readonly ScanMethod[] = ["photo", "search", "paste"];

const CORNER_MARKS = [
  "left-[12%] top-[20%] rounded-tl-xl border-l-3 border-t-3",
  "right-[12%] top-[20%] rounded-tr-xl border-r-3 border-t-3",
  "bottom-[24%] left-[12%] rounded-bl-xl border-b-3 border-l-3",
  "bottom-[24%] right-[12%] rounded-br-xl border-b-3 border-r-3",
];

export function HomeScanner({ showSampleLink, statusBadge }: HomeScannerProps) {
  const { t } = useT();

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="relative w-full max-w-[320px] sm:max-w-[360px]">
        <div
          aria-hidden="true"
          className="absolute -inset-4 rounded-full bg-primary/10 blur-3xl"
        />
        <ScannerArch
          label={t("dashboard.scanner.cta")}
          imageAlt={t("dashboard.scanner.imageAlt")}
        />
        {statusBadge && (
          <div className="pointer-events-none absolute -right-2 top-6 z-20 flex items-center gap-2 rounded-2xl border border-border/80 bg-card/92 px-4 py-2.5 text-chip font-medium text-foreground shadow-lg backdrop-blur-md">
            {statusBadge}
          </div>
        )}
      </div>

      <ul className="flex flex-wrap justify-center gap-2">
        {SCAN_METHODS.map((method) => (
          <li key={method}>
            <Link
              href={scanEntryHref({ method })}
              className="inline-flex min-h-11 items-center rounded-full border border-border/80 bg-card/70 px-4 text-chip font-medium text-foreground/85 transition-colors hover:border-primary/45 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t(`dashboard.scanner.methods.${method}`)}
            </Link>
          </li>
        ))}
      </ul>

      {showSampleLink && (
        <Link
          href={scanEntryHref({ sample: true })}
          className="inline-flex min-h-11 items-center rounded-full px-2 text-subtitle font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t("dashboard.scanner.samplePrompt")}
        </Link>
      )}
    </div>
  );
}

function ScannerArch({ label, imageAlt }: { label: string; imageAlt: string }) {
  return (
    <Link
      href={scanEntryHref({})}
      className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[150px_150px_28px_28px] border border-border/70 bg-card shadow-[0_24px_60px_-20px_rgba(24,44,35,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:aspect-[3/4]"
    >
      {/* Before the image so the link's accessible name starts with the visible label. */}
      <span
        data-tour="home-scanner"
        className={cn(
          buttonVariants({ size: "lg" }),
          "absolute inset-x-4 bottom-5 z-10 mx-auto w-fit rounded-full px-6 shadow-lg group-hover:bg-primary/90",
        )}
      >
        <Aperture className="size-4" weight="regular" aria-hidden="true" />
        <span>{label}</span>
      </span>
      <Image
        src="/images/atelier/hero-botanical-studio.jpg"
        alt={imageAlt}
        fill
        sizes="(max-width: 1024px) 320px, 360px"
        preload
        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/25 via-transparent to-transparent"
      />
      {CORNER_MARKS.map((placement) => (
        <span
          key={placement}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute size-7 border-white/90 drop-shadow-[0_1px_2px_rgb(0_0_0/0.35)]",
            placement,
          )}
        />
      ))}
    </Link>
  );
}
