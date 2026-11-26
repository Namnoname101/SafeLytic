"use client";

import {
  AlertTriangle,
  HelpCircle,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { useT, type VerdictKey } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

export type Verdict = VerdictKey;

const VERDICT_CONFIG: Record<
  Verdict,
  {
    Icon: typeof ShieldCheck;
    classes: string;
    translationKey:
      | "analysis.verdicts.compatible"
      | "analysis.verdicts.caution"
      | "analysis.verdicts.avoid"
      | "analysis.verdicts.unknown";
  }
> = {
  compatible: {
    Icon: ShieldCheck,
    classes:
      "bg-verdict-compatible-bg text-verdict-compatible-fg border-verdict-compatible-border",
    translationKey: "analysis.verdicts.compatible",
  },
  caution: {
    Icon: AlertTriangle,
    classes:
      "bg-verdict-caution-bg text-verdict-caution-fg border-verdict-caution-border",
    translationKey: "analysis.verdicts.caution",
  },
  avoid: {
    Icon: ShieldAlert,
    classes:
      "bg-verdict-avoid-bg text-verdict-avoid-fg border-verdict-avoid-border",
    translationKey: "analysis.verdicts.avoid",
  },
  unknown: {
    Icon: HelpCircle,
    classes:
      "bg-verdict-unknown-bg text-verdict-unknown-fg border-verdict-unknown-border",
    translationKey: "analysis.verdicts.unknown",
  },
};

const SIZE_CLASSES = {
  sm: "px-2.5 py-1 text-xs gap-1.5",
  md: "px-3.5 py-1.5 text-xs sm:text-sm gap-2",
  lg: "px-4 py-2 text-sm sm:text-base gap-2",
} as const;

const ICON_SIZES = {
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
} as const;

export interface VerdictBadgeProps {
  verdict: Verdict;
  size?: keyof typeof SIZE_CLASSES;
  labelOverride?: string;
  className?: string;
}

export function VerdictBadge({
  verdict,
  size = "md",
  labelOverride,
  className,
}: VerdictBadgeProps) {
  const { t } = useT();
  const { Icon, classes, translationKey } = VERDICT_CONFIG[verdict];
  const label = labelOverride ?? t(translationKey);

  return (
    <span
      data-slot="verdict-badge"
      data-verdict={verdict}
      className={cn(
        "inline-flex items-center rounded-full border font-display font-semibold whitespace-nowrap max-w-full",
        classes,
        SIZE_CLASSES[size],
        className,
      )}
    >
      <Icon className={cn("shrink-0", ICON_SIZES[size])} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
