"use client";

import { motion } from "motion/react";
import { useT } from "@/lib/i18n/use-t";
import type { AnalysisFinding, FormulaIngredientItem } from "@/types/domain";

export interface InciSpectrumBarProps {
  items: FormulaIngredientItem[];
  findings: AnalysisFinding[];
}

export function InciSpectrumBar({ items, findings }: InciSpectrumBarProps) {
  const { t } = useT();
  if (items.length === 0) return null;

  const severityByPosition = new Map<number, AnalysisFinding["severity"]>();
  for (const f of findings) {
    const existing = severityByPosition.get(f.position);
    if (!existing || f.severity === "avoid") {
      severityByPosition.set(f.position, f.severity);
    }
  }

  const top5Count = items.filter((i) => i.position <= 5).length;
  const midCount = items.filter((i) => i.position > 5 && i.position <= 10).length;
  const tailCount = items.filter((i) => i.position > 10).length;

  return (
    <div className="space-y-3 rounded-[20px] border border-border bg-card-soft p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-xs font-bold uppercase tracking-wider text-foreground">
          {t("spectrum.title")}
        </p>
        <span className="font-mono text-xs text-muted-foreground">
          {t("spectrum.count", { count: items.length })}
        </span>
      </div>

      {/* Segmented Visual Spectrum */}
      <div
        className="flex h-4 w-full overflow-hidden rounded-full border border-border bg-background p-0.5 gap-0.5"
        role="img"
        aria-label={t("spectrum.ariaLabel", {
          total: items.length,
          top: top5Count,
          mid: midCount,
          tail: tailCount,
        })}
      >
        {items.map((item, idx) => {
          const sev = severityByPosition.get(item.position);
          const isMatched = item.matchedIngredientId !== null;
          const barColor =
            sev === "avoid"
              ? "bg-destructive"
              : sev === "caution"
                ? "bg-verdict-caution-border"
                : sev === "benefit"
                  ? "bg-verdict-compatible-border"
                  : isMatched
                    ? "bg-secondary"
                    : "bg-verdict-unknown-border/60";

          // Earlier INCI positions get slightly wider weight to reflect higher concentration
          const weight = item.position <= 5 ? 3 : item.position <= 10 ? 2 : 1;

          return (
            <motion.div
              key={`${item.position}-${item.rawName}`}
              title={`#${item.position} ${item.rawName}`}
              style={{ flexGrow: weight, transformOrigin: "left center" }}
              initial={{ scaleY: 0.3, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{
                duration: 0.28,
                delay: Math.min(idx * 0.015, 0.35),
                ease: "easeOut",
              }}
              className={`h-full rounded-full transition-opacity hover:opacity-80 ${barColor}`}
            />
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted-foreground">
        <span>{t("spectrum.top", { count: top5Count })}</span>
        <span>{t("spectrum.middle", { count: midCount })}</span>
        <span>{t("spectrum.tail", { count: tailCount })}</span>
      </div>

      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground pt-1">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-destructive" aria-hidden="true" />
          <span>{t("spectrum.legend.avoid")}</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-verdict-caution-border" aria-hidden="true" />
          <span>{t("spectrum.legend.caution")}</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-verdict-compatible-border" aria-hidden="true" />
          <span>{t("spectrum.legend.supportive")}</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-verdict-unknown-border/60" aria-hidden="true" />
          <span>{t("spectrum.legend.notInLibrary")}</span>
        </span>
      </div>
    </div>
  );
}
