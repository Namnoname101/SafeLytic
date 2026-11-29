"use client";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  CheckCircle,
  Prohibit,
  Question,
  WarningCircle,
} from "@phosphor-icons/react";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";
import type { Verdict } from "@/types/domain";

const VERDICT_CONFIG: Record<
  Verdict,
  {
    Icon: PhosphorIcon;
    classes: string;
    translationKey:
      | "analysis.verdicts.compatible"
      | "analysis.verdicts.caution"
      | "analysis.verdicts.avoid"
      | "analysis.verdicts.unknown";
  }
> = {
  compatible: {
    Icon: CheckCircle,
    classes:
      "bg-verdict-compatible-bg text-verdict-compatible-fg border-verdict-compatible-border",
    translationKey: "analysis.verdicts.compatible",
  },
  caution: {
    Icon: WarningCircle,
    classes:
      "bg-verdict-caution-bg text-verdict-caution-fg border-verdict-caution-border",
    translationKey: "analysis.verdicts.caution",
  },
  avoid: {
    Icon: Prohibit,
    classes:
      "bg-verdict-avoid-bg text-verdict-avoid-fg border-verdict-avoid-border",
    translationKey: "analysis.verdicts.avoid",
  },
  unknown: {
    Icon: Question,
    classes:
      "bg-verdict-unknown-bg text-verdict-unknown-fg border-verdict-unknown-border",
    translationKey: "analysis.verdicts.unknown",
  },
};

const SIZE_CLASSES = {
  sm: "px-2.5 py-0.5 text-chip gap-1",
  md: "px-3 py-1 text-chip gap-1.5",
  lg: "px-4 py-1.5 text-label gap-2",
};

const ICON_SIZE_CLASSES = {
  sm: "size-3.5 shrink-0",
  md: "size-4 shrink-0",
  lg: "size-4.5 shrink-0",
};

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
        "inline-flex items-center rounded-full border font-sans font-medium tracking-tight whitespace-nowrap max-w-full",
        classes,
        SIZE_CLASSES[size],
        className,
      )}
    >
      <Icon
        className={ICON_SIZE_CLASSES[size]}
        weight="regular"
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
