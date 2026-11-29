"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Circle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type {
  GettingStartedProgress,
  GettingStartedStep,
} from "@/lib/guide/getting-started";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

export interface GettingStartedChecklistProps {
  progress: GettingStartedProgress;
  onHide: () => void;
}

export function GettingStartedChecklist({ progress, onHide }: GettingStartedChecklistProps) {
  const { t } = useT();

  return (
    <section
      aria-labelledby="getting-started-title"
      className="space-y-3 rounded-2xl border border-border/80 bg-card-soft/80 p-3"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id="getting-started-title" className="font-display text-title font-bold text-foreground">
          {t("guide.checklist.title")}
        </h2>
        <span className="text-chip font-semibold text-primary">
          {t("guide.checklist.progress", { done: progress.doneCount, total: progress.total })}
        </span>
      </div>

      <ol className="space-y-1.5">
        {progress.steps.map((step) => (
          <ChecklistRow key={step.id} step={step} isNext={step.id === progress.nextStep?.id} />
        ))}
      </ol>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onHide}
          className="min-h-11 min-w-11 cursor-pointer rounded-xl px-3 text-chip font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t("guide.checklist.hide")}
        </button>
      </div>
    </section>
  );
}

function ChecklistRow({ step, isNext }: { step: GettingStartedStep; isNext: boolean }) {
  const { t } = useT();

  return (
    <li className="flex min-h-11 items-center justify-between gap-2">
      <span className="flex items-center gap-2 text-reading">
        {step.done ? (
          <CheckCircle2 className="size-4.5 shrink-0 text-primary" aria-hidden="true" />
        ) : (
          <Circle className="size-4.5 shrink-0 text-muted-foreground" aria-hidden="true" />
        )}
        <span
          className={cn(
            step.done ? "text-muted-foreground line-through" : "text-foreground",
            isNext && "font-semibold",
          )}
        >
          {t(`guide.checklist.steps.${step.id}.label`)}
        </span>
        {step.done && <span className="sr-only">({t("guide.checklist.doneLabel")})</span>}
      </span>
      {isNext && (
        <Link href={step.href} className={cn(buttonVariants({ size: "sm" }))}>
          <span>{t(`guide.checklist.steps.${step.id}.cta`)}</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </li>
  );
}
