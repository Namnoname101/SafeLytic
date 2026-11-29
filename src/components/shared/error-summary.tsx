"use client";

import { useEffect, useId, useRef } from "react";
import { WarningCircle } from "@phosphor-icons/react";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

export interface ErrorSummaryItem {
  fieldId: string;
  message: string;
}

export interface ErrorSummaryProps {
  errors: ErrorSummaryItem[];
  title?: string;
  focusTrigger?: number;
  className?: string;
}

export function ErrorSummary({
  errors,
  title,
  focusTrigger = 0,
  className,
}: ErrorSummaryProps) {
  const { t } = useT();
  const headingId = useId();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (focusTrigger > 0 && errors.length > 0) {
      containerRef.current?.focus();
    }
  }, [focusTrigger, errors.length]);

  if (errors.length === 0) return null;

  const resolvedTitle =
    title ?? t("errors.validationSummaryTitle", { count: errors.length });

  return (
    <div
      ref={containerRef}
      data-slot="error-summary"
      role="alert"
      tabIndex={-1}
      aria-labelledby={headingId}
      className={cn(
        "rounded-[20px] border border-verdict-avoid-border bg-verdict-avoid-bg p-4 text-verdict-avoid-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <div className="flex items-start gap-2.5">
        <WarningCircle className="mt-0.5 size-5 shrink-0" weight="regular" aria-hidden="true" />
        <div className="min-w-0 flex-1 space-y-2">
          <h2 id={headingId} className="font-display text-label font-semibold">
            {resolvedTitle}
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-reading">
            {errors.map((err) => (
              <li key={`${err.fieldId}-${err.message}`}>
                <a
                  href={`#${err.fieldId}`}
                  onClick={(event) => {
                    const target = document.getElementById(err.fieldId);
                    if (target) {
                      event.preventDefault();
                      target.scrollIntoView({ behavior: "smooth", block: "center" });
                      target.focus();
                    }
                  }}
                  className="inline-flex min-h-11 items-center underline underline-offset-4 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1"
                >
                  {err.message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
