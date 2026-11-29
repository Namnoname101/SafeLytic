import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const alertVariants = cva(
  "relative flex w-full min-w-0 items-start gap-3 rounded-[20px] border p-4 text-reading",
  {
    variants: {
      variant: {
        default: "border-border bg-card-soft text-foreground",
        info: "border-verdict-unknown-border bg-verdict-unknown-bg text-verdict-unknown-fg",
        success: "border-verdict-compatible-border bg-verdict-compatible-bg text-verdict-compatible-fg",
        warning: "border-verdict-caution-border bg-verdict-caution-bg text-verdict-caution-fg",
        destructive: "border-verdict-avoid-border bg-verdict-avoid-bg text-verdict-avoid-fg",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type AlertProps = React.ComponentProps<"div"> &
  VariantProps<typeof alertVariants>;

export function Alert({
  className,
  variant,
  role = "alert",
  ...props
}: AlertProps) {
  return (
    <div
      data-slot="alert"
      role={role}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

export function AlertTitle({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("font-display text-label font-semibold leading-snug", className)}
      {...props}
    />
  );
}

export function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn("text-reading leading-relaxed opacity-95 break-words", className)}
      {...props}
    />
  );
}
