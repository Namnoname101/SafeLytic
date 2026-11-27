"use client";

import type { ReactNode } from "react";
import { ShieldCheck, Sparkles, Upload } from "lucide-react";
import { motion } from "motion/react";

export interface ScannerViewfinderProps {
  children?: ReactNode;
  title: string;
  subtitle: string;
  inputId: string;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function ScannerViewfinder({
  title,
  subtitle,
  inputId,
  onFileChange,
}: ScannerViewfinderProps) {
  return (
    <div className="space-y-4">
      <label
        htmlFor={inputId}
        className="group relative flex min-h-52 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[24px] border border-primary/30 bg-card-soft p-6 text-center transition-colors hover:border-primary"
      >
        {/* 4 Optical Viewfinder Corner Reticles */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-4 size-6 rounded-tl-xl border-l-2 border-t-2 border-primary"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 size-6 rounded-tr-xl border-r-2 border-t-2 border-primary"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-4 size-6 rounded-bl-xl border-b-2 border-l-2 border-primary"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 right-4 size-6 rounded-br-xl border-b-2 border-r-2 border-primary"
        />

        {/* Animated Optical Laser Scan Beam */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60"
          animate={{ y: [-68, 68, -68] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 flex flex-col items-center gap-2.5">
          <span className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-secondary text-primary shadow-sm transition-transform group-hover:scale-105">
            <Upload className="size-6" aria-hidden="true" />
          </span>
          <span className="font-display text-base font-bold text-foreground">
            {title}
          </span>
          <span className="max-w-md text-xs leading-relaxed text-muted-foreground">
            {subtitle}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-foreground">
            <ShieldCheck className="size-3.5 text-primary" aria-hidden="true" />
            <span>JPEG / PNG / WEBP • AUTO EXIF STRIP</span>
          </span>
        </div>

        <input
          id={inputId}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic"
          capture="environment"
          onChange={onFileChange}
          className="sr-only"
        />
      </label>

      {/* 4-Stage Pipeline Status Strip */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { step: "01", label: "EXIF Strip & Blur Gate" },
          { step: "02", label: "Barcode & Vision/OCR" },
          { step: "03", label: "User Confirmation" },
          { step: "04", label: "Rule Engine (<200ms)" },
        ].map((item) => (
          <div
            key={item.step}
            className="flex items-center gap-2 rounded-2xl border border-border bg-card px-3 py-2 text-xs"
          >
            <span className="font-mono font-bold text-primary">
              {item.step}
            </span>
            <span className="truncate font-medium text-muted-foreground">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Sparkles className="size-3.5 text-primary shrink-0" aria-hidden="true" />
        <span>
          Nhận diện tự động mã vạch EAN/UPC, ảnh chai/tên sản phẩm, nhãn EU/ASEAN INCI & FDA OTC.
        </span>
      </div>
    </div>
  );
}
