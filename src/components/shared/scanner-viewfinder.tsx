"use client";

import type { ChangeEvent } from "react";
import { Aperture, Camera } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useT } from "@/lib/i18n/use-t";

export interface ScannerViewfinderProps {
  title: string;
  subtitle?: string;
  inputId?: string;
  onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export function ScannerViewfinder({
  title,
  subtitle,
  inputId = "photo-upload-input",
  onFileChange,
}: ScannerViewfinderProps) {
  const { t } = useT();

  return (
    <label
      htmlFor={inputId}
      className="group relative flex min-h-56 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[28px] border border-dashed border-primary/35 bg-card/75 px-6 py-9 text-center transition-all hover:border-primary/65 hover:bg-card focus-within:ring-2 focus-within:ring-ring"
    >
      {/* Subtle animated horizontal optical sweep */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent"
        animate={{ y: [-78, 78, -78] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Minimalist L-corner framing brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-5 size-4 rounded-tl-md border-l border-t border-primary/45 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 size-4 rounded-tr-md border-r border-t border-primary/45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-5 size-4 rounded-bl-md border-b border-l border-primary/45 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 right-5 size-4 rounded-br-md border-b border-r border-primary/45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
      />

      {/* Center optical aperture */}
      <div className="relative flex size-16 items-center justify-center rounded-full border border-primary/25 bg-primary/8 text-primary transition-transform duration-300 group-hover:scale-105">
        <Aperture className="size-7" weight="light" aria-hidden="true" />
      </div>

      <p className="mt-4 font-display text-title font-medium tracking-tight text-foreground">
        {title}
      </p>

      {subtitle && (
        <p className="mt-1.5 max-w-md text-reading leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      )}

      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/85 px-3.5 py-1.5 text-chip font-medium text-foreground/80">
        <Camera className="size-3.5 text-primary" weight="regular" aria-hidden="true" />
        <span>{t("scanner.photoKindsHint")}</span>
      </span>

      <input
        id={inputId}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={onFileChange}
        className="sr-only"
      />
    </label>
  );
}
