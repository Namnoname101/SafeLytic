"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface CoverageRadialGaugeProps {
  percentage: number;
  label: string;
  sublabel?: string;
  size?: number;
  tone?: "default" | "hud";
  className?: string;
}

export function CoverageRadialGauge({
  percentage,
  label,
  sublabel,
  size = 92,
  tone = "default",
  className,
}: CoverageRadialGaugeProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percentage)));
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;

  const isHud = tone === "hud";

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div
        className="relative flex shrink-0 items-center justify-center"
        style={{ width: size, height: size }}
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          role="img"
          aria-label={`${label}: ${clamped}%`}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className={isHud ? "text-hud-fg/15" : "text-muted"}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className={isHud ? "text-hud-accent" : "text-primary"}
          />
        </svg>
        <span
          aria-hidden="true"
          className={cn(
            "absolute font-mono text-base font-bold tabular-nums",
            isHud ? "text-hud-fg" : "text-foreground",
          )}
        >
          {clamped}%
        </span>
      </div>

      <div className="min-w-0 space-y-0.5">
        <p
          className={cn(
            "font-display text-sm font-semibold leading-snug",
            isHud ? "text-hud-fg" : "text-foreground",
          )}
        >
          {label}
        </p>
        {sublabel && (
          <p
            className={cn(
              "text-xs leading-relaxed",
              isHud ? "text-hud-muted" : "text-muted-foreground",
            )}
          >
            {sublabel}
          </p>
        )}
      </div>
    </div>
  );
}
