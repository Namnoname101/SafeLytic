"use client";

import Link from "next/link";
import { ArrowUpRight, CaretDown } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";
import type { AnalysisFinding, EvidenceCitation } from "@/types/domain";

const SEVERITY_STYLES: Record<AnalysisFinding["severity"], string> = {
  avoid: "border-verdict-avoid-border bg-verdict-avoid-bg text-verdict-avoid-fg",
  caution: "border-verdict-caution-border bg-verdict-caution-bg text-verdict-caution-fg",
  benefit:
    "border-verdict-compatible-border bg-verdict-compatible-bg text-verdict-compatible-fg",
  info: "border-verdict-unknown-border bg-verdict-unknown-bg text-verdict-unknown-fg",
};

export interface FindingCardProps {
  finding: AnalysisFinding;
  ingredientSlug?: string;
}

export function FindingCard({ finding, ingredientSlug }: FindingCardProps) {
  const { t } = useT();

  return (
    <div className="space-y-2 rounded-2xl border border-border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-chip font-semibold",
              SEVERITY_STYLES[finding.severity],
            )}
          >
            {t("analysis.positionLabel", {
              name: finding.rawName,
              position: finding.position,
            })}
          </span>
          <Badge variant="outline">
            {t(`analysis.positionBands.${finding.positionBand}`)}
          </Badge>
          {finding.attenuatedByRinseOff && (
            <Badge variant="secondary">{t("analysis.attenuatedRinseOffTag")}</Badge>
          )}
        </div>

        {ingredientSlug && (
          <Link
            href={`/ingredients/${ingredientSlug}`}
            className="-mx-2 inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-chip font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>{t("analysis.lookupDetails")}</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>

      <p className="font-display text-label font-semibold text-foreground">
        {finding.title}
      </p>
      <p className="text-reading text-muted-foreground">{finding.explanation}</p>

      {finding.citations.length > 0 && (
        <FindingSources citations={finding.citations} />
      )}
    </div>
  );
}

function FindingSources({ citations }: { citations: EvidenceCitation[] }) {
  const { t } = useT();
  const summary =
    citations.length === 1
      ? t("analysis.sourcesSummaryOne")
      : t("analysis.sourcesSummary", { count: citations.length });

  return (
    <details className="group">
      <summary className="-mx-2 inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-full px-2 text-chip font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        <span>{summary}</span>
        <CaretDown
          className="size-3.5 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <ul className="flex flex-wrap gap-1.5 pt-1">
        {citations.map((citation, index) => (
          <li
            key={`${citation.source}-${index}`}
            className="rounded-lg bg-muted px-2 py-0.5 font-mono text-chip font-medium text-foreground"
          >
            {`${citation.source}: ${citation.reference}`}
          </li>
        ))}
      </ul>
    </details>
  );
}
