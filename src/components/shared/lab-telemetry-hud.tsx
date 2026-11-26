"use client";

import { Activity, Cpu, ShieldAlert, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { CoverageRadialGauge } from "@/components/shared/coverage-radial-gauge";
import { CURRENT_RULE_VERSION, type SkinProfile } from "@/types/domain";

export interface LabTelemetryHudProps {
  profile: SkinProfile | null;
  routinePercent: number;
  completedSteps: number;
  totalSteps: number;
  totalScans: number;
}

export function LabTelemetryHud({
  profile,
  routinePercent,
  completedSteps,
  totalSteps,
  totalScans,
}: LabTelemetryHudProps) {
  const shieldCount =
    (profile?.allergies.length ?? 0) +
    (profile?.watchlistIngredientIds.length ?? 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="glass-hud relative overflow-hidden rounded-[24px] border border-hud-border p-5 text-hud-fg shadow-lg"
    >
      {/* Subtle decorative clinical reticle glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-hud-accent/15 blur-2xl"
      />

      <div className="relative space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-hud-border bg-hud-fg/10 px-3 py-1 font-mono text-xs font-semibold text-hud-accent">
            <Cpu className="size-3.5" aria-hidden="true" />
            <span>ENGINE v{CURRENT_RULE_VERSION}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-hud-muted">
            <Activity className="size-3.5 text-hud-accent" aria-hidden="true" />
            <span>LOCAL-FIRST • &lt;200MS</span>
          </span>
        </div>

        <CoverageRadialGauge
          percentage={routinePercent}
          label="Nhịp Routine hôm nay"
          sublabel={`${completedSteps}/${totalSteps} bước hoàn thành • ${totalScans} lần quét đã lưu`}
          tone="hud"
          size={84}
        />

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <div className="rounded-2xl border border-hud-border bg-hud-fg/5 p-3">
            <p className="font-mono text-xs text-hud-muted">Lá chắn cá nhân</p>
            <p className="mt-1 flex items-center gap-1.5 font-display text-base font-bold text-hud-fg">
              <ShieldAlert className="size-4 text-hud-accent" aria-hidden="true" />
              <span>{shieldCount} chất khóa</span>
            </p>
          </div>
          <div className="rounded-2xl border border-hud-border bg-hud-fg/5 p-3">
            <p className="font-mono text-xs text-hud-muted">Chế độ phân tích</p>
            <p className="mt-1 flex items-center gap-1.5 font-display text-base font-bold text-hud-fg">
              <ShieldCheck className="size-4 text-hud-accent" aria-hidden="true" />
              <span>{profile ? profile.skinType.toUpperCase() : "GUEST"}</span>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
