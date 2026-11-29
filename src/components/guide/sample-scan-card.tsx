"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";

export function SampleScanCard({ onTrySample }: { onTrySample: () => void }) {
  const { t } = useT();

  return (
    <div className="flex flex-col gap-3 rounded-[24px] border border-primary/25 bg-secondary/40 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <p className="font-display text-title font-bold text-foreground">
          {t("scanner.sampleCard.title")}
        </p>
        <p className="text-reading text-muted-foreground">{t("scanner.sampleCard.body")}</p>
      </div>
      <Button type="button" onClick={onTrySample} className="shrink-0">
        <Sparkles className="size-4" aria-hidden="true" />
        <span>{t("scanner.sampleCard.cta")}</span>
      </Button>
    </div>
  );
}
