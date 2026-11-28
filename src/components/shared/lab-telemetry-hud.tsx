"use client";

import { CheckCircle, Drop, Leaf, Prohibit } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { CoverageRadialGauge } from "@/components/shared/coverage-radial-gauge";
import { useT } from "@/lib/i18n/use-t";
import { formatSkinTypeLabel } from "@/lib/rules/skin-advisor";
import type { SkinProfile } from "@/types/domain";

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
  const { locale } = useT();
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
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-hud-accent/15 blur-2xl"
      />

      <div className="relative space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-hud-border bg-hud-fg/10 px-3 py-1 text-xs font-semibold text-hud-accent">
            <Leaf className="size-3.5" weight="regular" aria-hidden="true" />
            <span>{locale === "en" ? "Skin Companion" : "Trợ lý làn da"}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-hud-muted">
            <Drop className="size-3.5 text-hud-accent" weight="light" aria-hidden="true" />
            <span>{locale === "en" ? "Ready" : "Sẵn sàng phân tích"}</span>
          </span>
        </div>

        <CoverageRadialGauge
          percentage={routinePercent}
          label={
            totalSteps > 0
              ? locale === "en"
                ? "Today's Routine"
                : "Nhịp Routine hôm nay"
              : locale === "en"
                ? "Your Scan Activity"
                : "Tiến độ chăm da hôm nay"
          }
          sublabel={
            totalSteps > 0
              ? `${completedSteps}/${totalSteps} bước hoàn thành • ${totalScans} lần quét`
              : `Chưa có routine • ${totalScans} lần phân tích đã lưu`
          }
          tone="hud"
          size={84}
        />

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <div className="rounded-2xl border border-hud-border bg-hud-fg/5 p-3">
            <p className="text-xs text-hud-muted">
              {locale === "en" ? "Avoided ingredients" : "Thành phần đang kiêng"}
            </p>
            <p className="mt-1 flex items-center gap-1.5 font-display text-base font-bold text-hud-fg">
              <Prohibit className="size-4 text-hud-accent" weight="regular" aria-hidden="true" />
              <span>{shieldCount} chất</span>
            </p>
          </div>
          <div className="rounded-2xl border border-hud-border bg-hud-fg/5 p-3">
            <p className="text-xs text-hud-muted">
              {locale === "en" ? "Skin profile" : "Loại da hiện tại"}
            </p>
            <p className="mt-1 flex items-center gap-1.5 font-display text-base font-bold text-hud-fg">
              <CheckCircle className="size-4 text-hud-accent" weight="regular" aria-hidden="true" />
              <span>
                {profile
                  ? formatSkinTypeLabel(profile.skinType, locale)
                  : locale === "en"
                    ? "Not set"
                    : "Chưa khảo sát"}
              </span>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
