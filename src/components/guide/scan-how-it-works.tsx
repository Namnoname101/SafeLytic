"use client";

import { useT } from "@/lib/i18n/use-t";

const STEP_KEYS = ["choose", "check", "result"] as const;

export function ScanHowItWorks() {
  const { t } = useT();

  return (
    <section aria-labelledby="scan-how-it-works-title" className="space-y-2">
      <h2 id="scan-how-it-works-title" className="sr-only">
        {t("scanner.howItWorksTitle")}
      </h2>
      <ol className="grid grid-cols-3 gap-1.5 sm:gap-2">
        {STEP_KEYS.map((key, index) => (
          <li
            key={key}
            className="flex flex-col items-center gap-1 rounded-2xl border border-border bg-card-soft px-2 py-2 text-center text-xs font-medium text-foreground sm:flex-row sm:gap-2 sm:px-3 sm:text-left sm:text-sm"
          >
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              {index + 1}
            </span>
            <span>{t(`scanner.howItWorksSteps.${key}`)}</span>
          </li>
        ))}
      </ol>
      <p className="text-xs text-muted-foreground">{t("scanner.inciExplainer")}</p>
    </section>
  );
}
