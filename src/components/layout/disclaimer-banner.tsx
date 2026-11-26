"use client";

import { Info } from "lucide-react";
import { useT } from "@/lib/i18n/use-t";

export function DisclaimerBanner() {
  const { t } = useT();

  return (
    <aside
      data-slot="disclaimer-banner"
      aria-label={t("disclaimer.title")}
      className="flex items-start gap-2.5 rounded-[20px] border border-border bg-card-soft px-4 py-2.5 text-xs leading-relaxed text-muted-foreground"
    >
      <Info
        className="mt-0.5 size-4 shrink-0 text-primary"
        aria-hidden="true"
      />
      <p className="min-w-0 flex-1 break-words">{t("disclaimer.bannerShort")}</p>
    </aside>
  );
}
