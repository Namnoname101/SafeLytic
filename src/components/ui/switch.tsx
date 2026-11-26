"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SwitchProps
  extends Omit<React.ComponentProps<"button">, "onChange"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  onClick,
  className,
  disabled,
  ...props
}: SwitchProps) {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : internalChecked;

  return (
    <button
      data-slot="switch"
      type="button"
      role="switch"
      aria-checked={isChecked}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || disabled) return;
        const next = !isChecked;
        if (!isControlled) {
          setInternalChecked(next);
        }
        onCheckedChange?.(next);
      }}
      className={cn(
        "inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex h-6 w-11 items-center rounded-full border transition-colors motion-reduce:transition-none",
          isChecked
            ? "border-primary bg-primary"
            : "border-input bg-background",
        )}
      >
        <span
          className={cn(
            "inline-block size-5 rounded-full shadow-sm transition-transform motion-reduce:transition-none",
            isChecked
              ? "translate-x-5 bg-primary-foreground"
              : "translate-x-0.5 bg-foreground/80",
          )}
        />
      </span>
    </button>
  );
}
