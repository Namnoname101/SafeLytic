"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends Omit<React.ComponentProps<"input">, "type"> {
  onCheckedChange?: (checked: boolean) => void;
}

export function Checkbox({
  className,
  checked,
  defaultChecked,
  onCheckedChange,
  onChange,
  disabled,
  ...props
}: CheckboxProps) {
  const [internalChecked, setInternalChecked] = React.useState(Boolean(defaultChecked));
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? Boolean(checked) : internalChecked;

  return (
    <span
      data-slot="checkbox-wrapper"
      className={cn(
        "relative inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <input
        data-slot="checkbox"
        type="checkbox"
        checked={isControlled ? isChecked : undefined}
        defaultChecked={!isControlled ? defaultChecked : undefined}
        disabled={disabled}
        onChange={(event) => {
          if (!isControlled) {
            setInternalChecked(event.target.checked);
          }
          onChange?.(event);
          onCheckedChange?.(event.target.checked);
        }}
        className="peer absolute inset-0 z-10 m-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        {...props}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none inline-flex size-5 items-center justify-center rounded-md border border-input bg-background transition-colors",
          "peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background",
          "peer-aria-invalid:border-destructive",
        )}
      >
        {isChecked && <Check className="size-3.5 stroke-[2.5]" aria-hidden="true" />}
      </span>
    </span>
  );
}
