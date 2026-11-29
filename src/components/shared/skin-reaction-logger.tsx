"use client";

import { useState } from "react";
import {
  CheckCircle,
  Drop,
  NotePencil,
  Prohibit,
  Trash,
  WarningCircle,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { useT } from "@/lib/i18n/use-t";
import { SafeLyticRepository } from "@/lib/storage/repository";
import { cn } from "@/lib/utils";
import type { ReactionStatus } from "@/types/domain";

export const REACTION_BADGE_CLASS: Record<ReactionStatus, string> = {
  soothing:
    "border-verdict-compatible-border bg-verdict-compatible-bg text-verdict-compatible-fg",
  tingling:
    "border-verdict-caution-border bg-verdict-caution-bg text-verdict-caution-fg",
  breakout: "border-verdict-avoid-border bg-verdict-avoid-bg text-verdict-avoid-fg",
  irritated: "border-verdict-avoid-border bg-verdict-avoid-bg text-verdict-avoid-fg",
};

const REACTION_STATUSES = Object.keys(REACTION_BADGE_CLASS) as ReactionStatus[];

const DAY_PRESETS = [1, 7, 14, 30] as const;

export function SkinReactionLogger({
  productId,
  productName,
  brand,
}: {
  productId?: string;
  productName: string;
  brand?: string;
}) {
  const { t } = useT();
  const { reactionLogs } = useSafeLyticData();

  const [status, setStatus] = useState<ReactionStatus>("soothing");
  const [dayCount, setDayCount] = useState<number>(7);
  const [note, setNote] = useState<string>("");
  const [saving, setSaving] = useState(false);

  const matchingLogs = reactionLogs.filter(
    (entry) =>
      (productId && entry.productId === productId) ||
      entry.productName.toLowerCase() === productName.toLowerCase(),
  );

  const handleSave = async () => {
    setSaving(true);
    try {
      await SafeLyticRepository.saveReactionLog({
        productId,
        productName,
        brand,
        status,
        dayCount,
        note,
      });
      setNote("");
    } finally {
      setSaving(false);
    }
  };

  const renderStatusIcon = (s: ReactionStatus) => {
    if (s === "soothing") {
      return <CheckCircle className="size-3.5 shrink-0" weight="regular" />;
    }
    if (s === "tingling") {
      return <Drop className="size-3.5 shrink-0" weight="regular" />;
    }
    if (s === "breakout") {
      return <WarningCircle className="size-3.5 shrink-0" weight="regular" />;
    }
    return <Prohibit className="size-3.5 shrink-0" weight="regular" />;
  };

  return (
    <section className="rounded-[24px] border border-border/75 bg-card/85 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <h3 className="flex items-center gap-2 font-display text-title font-semibold text-foreground">
            <NotePencil className="size-4 text-primary" weight="regular" aria-hidden="true" />
            <span>{t("analysis.reactionLog.title")}</span>
          </h3>
          <p className="text-subtitle text-muted-foreground">{t("analysis.reactionLog.hint")}</p>
        </div>
      </div>

      {/* 1-Tap Reaction Pills */}
      <div className="flex flex-wrap gap-2">
        {REACTION_STATUSES.map((key) => {
          const active = status === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setStatus(key)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border min-h-11 px-3.5 py-1.5 text-chip font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? REACTION_BADGE_CLASS[key]
                  : "border-border/80 bg-background/75 text-muted-foreground hover:text-foreground",
              )}
            >
              {renderStatusIcon(key)}
              <span>{t(`analysis.reactionLog.statuses.${key}`)}</span>
            </button>
          );
        })}
      </div>

      {/* Day Checkpoints + Short Note */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex shrink-0 items-center gap-1.5">
          {DAY_PRESETS.map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => setDayCount(day)}
              className={cn(
                "rounded-full border min-h-11 px-3 py-1 text-chip font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                dayCount === day
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border/75 bg-background/75 text-muted-foreground hover:text-foreground",
              )}
            >
              {t("analysis.reactionLog.day", { day })}
            </button>
          ))}
        </div>

        <div className="flex flex-1 items-center gap-2">
          <Input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t("analysis.reactionLog.notePlaceholder")}
            aria-label={t("analysis.reactionLog.noteLabel")}
            className="rounded-full text-reading"
          />
          <Button
            type="button"
            size="sm"
            disabled={saving}
            onClick={() => void handleSave()}
            className="shrink-0 rounded-full px-4"
          >
            {saving ? t("analysis.reactionLog.saving") : t("analysis.reactionLog.save")}
          </Button>
        </div>
      </div>

      {/* Previous Logs for this Product */}
      {matchingLogs.length > 0 && (
        <ul className="space-y-2 border-t border-border/55 pt-3">
          {matchingLogs.map((entry) => (
            <li
              key={entry.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-border/65 bg-background/75 px-3.5 py-2.5 text-subtitle"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-chip font-medium",
                      REACTION_BADGE_CLASS[entry.status],
                    )}
                  >
                    {renderStatusIcon(entry.status)}
                    <span>{t(`analysis.reactionLog.statuses.${entry.status}`)}</span>
                  </span>
                  <span className="text-chip text-muted-foreground">
                    {t("analysis.reactionLog.day", { day: entry.dayCount })} ·{" "}
                    {entry.createdAt.slice(0, 10)}
                  </span>
                </div>
                {entry.note && (
                  <p className="text-foreground/90">{entry.note}</p>
                )}
              </div>
              <button
                type="button"
                aria-label={t("analysis.reactionLog.deleteLabel")}
                onClick={() => void SafeLyticRepository.deleteReactionLog(entry.id)}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
              >
                <Trash className="size-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
