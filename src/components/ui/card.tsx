import * as React from "react";
import { cn } from "@/lib/utils";

const radiusMap = {
  soft: "rounded-[20px]",
  default: "rounded-[24px]",
  hero: "rounded-[28px]",
} as const;

export interface CardProps extends React.ComponentProps<"div"> {
  radius?: keyof typeof radiusMap;
  soft?: boolean;
}

export function Card({
  className,
  radius = "default",
  soft = false,
  ...props
}: CardProps) {
  return (
    <div
      data-slot="card"
      className={cn(
        "min-w-0 border border-border text-card-foreground shadow-[var(--shadow-soft)] dark:ring-1 dark:ring-inset dark:ring-white/10",
        soft ? "bg-card-soft" : "bg-card",
        radiusMap[radius],
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex flex-col gap-1.5 p-5 sm:p-6", className)}
      {...props}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="card-title"
      className={cn(
        "font-display text-title font-semibold leading-snug tracking-tight text-card-foreground break-words",
        className,
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn("text-reading leading-relaxed text-muted-foreground break-words", className)}
      {...props}
    />
  );
}

export function CardAction({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("flex items-center gap-2 self-start", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-5 pb-5 sm:px-6 sm:pb-6 pt-0", className)}
      {...props}
    />
  );
}

export function CardFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex flex-wrap items-center gap-2 px-5 pb-5 sm:px-6 sm:pb-6 pt-0", className)}
      {...props}
    />
  );
}
