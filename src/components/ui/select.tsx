"use client";

import * as React from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SelectOptionRecord {
  value: string;
  label: string;
}

interface SelectContextValue {
  open: boolean;
  setOpen: (next: boolean) => void;
  value: string;
  onSelectValue: (val: string, label: string) => void;
  selectedLabel: string;
  registerOption: (val: string, label: string) => void;
  listboxId: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

const SelectContext = React.createContext<SelectContextValue | null>(null);

function useSelectContext(component: string): SelectContextValue {
  const ctx = React.useContext(SelectContext);
  if (!ctx) {
    throw new Error(`${component} must be used within <Select>`);
  }
  return ctx;
}

function extractTextFromNode(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractTextFromNode).join("");
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractTextFromNode(node.props.children);
  }
  return "";
}

function extractSelectLabels(
  children: React.ReactNode,
  acc: Record<string, string> = {},
): Record<string, string> {
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement<{ value?: unknown; children?: React.ReactNode }>(child)) {
      return;
    }
    if (child.type === SelectItem && typeof child.props.value === "string") {
      const label = extractTextFromNode(child.props.children).trim();
      acc[child.props.value] = label || child.props.value;
    }
    if (child.props.children) {
      extractSelectLabels(child.props.children, acc);
    }
  });
  return acc;
}

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

export function Select({
  value: controlledValue,
  defaultValue = "",
  onValueChange,
  children,
}: SelectProps) {
  const [open, setOpen] = React.useState(false);
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const [labelsMap, setLabelsMap] = React.useState<Record<string, string>>({});
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : uncontrolledValue;
  const listboxId = React.useId();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);

  const registerOption = React.useCallback((optValue: string, optLabel: string) => {
    setLabelsMap((prev) => {
      if (prev[optValue] === optLabel) return prev;
      return { ...prev, [optValue]: optLabel };
    });
  }, []);

  const onSelectValue = React.useCallback(
    (nextValue: string, nextLabel: string) => {
      registerOption(nextValue, nextLabel);
      if (!isControlled) {
        setUncontrolledValue(nextValue);
      }
      onValueChange?.(nextValue);
      setOpen(false);
      triggerRef.current?.focus();
    },
    [isControlled, onValueChange, registerOption],
  );

  React.useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const staticLabelsMap = React.useMemo(
    () => extractSelectLabels(children),
    [children],
  );

  const selectedLabel = staticLabelsMap[value] ?? labelsMap[value] ?? "";

  const contextValue = React.useMemo<SelectContextValue>(
    () => ({
      open,
      setOpen,
      value,
      onSelectValue,
      selectedLabel,
      registerOption,
      listboxId,
      triggerRef,
    }),
    [open, value, onSelectValue, selectedLabel, registerOption, listboxId],
  );

  return (
    <SelectContext.Provider value={contextValue}>
      <div ref={containerRef} data-slot="select" className="relative w-full min-w-0">
        {children}
      </div>
    </SelectContext.Provider>
  );
}

export function SelectTrigger({
  className,
  children,
  onClick,
  onKeyDown,
  ...props
}: React.ComponentProps<"button">) {
  const { open, setOpen, listboxId, triggerRef } = useSelectContext("SelectTrigger");

  return (
    <button
      ref={triggerRef}
      data-slot="select-trigger"
      type="button"
      role="combobox"
      aria-expanded={open}
      aria-controls={listboxId}
      aria-haspopup="listbox"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          setOpen(!open);
        }
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          setOpen(true);
        }
      }}
      className={cn(
        "flex min-h-11 w-full min-w-0 items-center justify-between gap-2 rounded-2xl border border-input bg-background px-4 py-2.5 text-left text-reading text-foreground transition-colors cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/30",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <ChevronDown
        className={cn(
          "size-4 shrink-0 text-muted-foreground transition-transform duration-150",
          open && "rotate-180",
        )}
        aria-hidden="true"
      />
    </button>
  );
}

export interface SelectValueProps {
  placeholder?: string;
}

export function SelectValue({ placeholder = "" }: SelectValueProps) {
  const { value, selectedLabel } = useSelectContext("SelectValue");
  const displayText = selectedLabel || value;

  return (
    <span
      data-slot="select-value"
      className={cn(!displayText && "text-muted-foreground")}
    >
      {displayText || placeholder}
    </span>
  );
}

export function SelectContent({
  className,
  children,
  onKeyDown,
  ...props
}: React.ComponentProps<"div">) {
  const { open, listboxId } = useSelectContext("SelectContent");
  const listRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open || !listRef.current) return;
    const selected = listRef.current.querySelector<HTMLButtonElement>(
      '[role="option"][aria-selected="true"]',
    );
    const first = listRef.current.querySelector<HTMLButtonElement>('[role="option"]');
    (selected ?? first)?.focus();
  }, [open]);

  if (!open) return null;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || !listRef.current) return;

    const options = Array.from(
      listRef.current.querySelectorAll<HTMLButtonElement>('[role="option"]:not([disabled])'),
    );
    if (options.length === 0) return;

    const idx = options.findIndex((opt) => opt === document.activeElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      options[(idx + 1) % options.length].focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      options[(idx - 1 + options.length) % options.length].focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      options[0].focus();
    } else if (event.key === "End") {
      event.preventDefault();
      options[options.length - 1].focus();
    }
  };

  return (
    <div
      ref={listRef}
      id={listboxId}
      data-slot="select-content"
      role="listbox"
      onKeyDown={handleKeyDown}
      className={cn(
        "absolute left-0 right-0 top-full z-50 mt-2 max-h-64 overflow-y-auto rounded-[20px] border border-border bg-popover p-1.5 text-popover-foreground shadow-lg dark:ring-1 dark:ring-inset dark:ring-white/10",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface SelectItemProps extends React.ComponentProps<"button"> {
  value: string;
}

export function SelectItem({
  value: itemValue,
  className,
  children,
  onClick,
  ...props
}: SelectItemProps) {
  const { value, onSelectValue, registerOption } = useSelectContext("SelectItem");
  const selected = value === itemValue;
  const extractedLabel = extractTextFromNode(children).trim();
  const labelText = extractedLabel || itemValue;

  React.useEffect(() => {
    registerOption(itemValue, labelText);
  }, [itemValue, labelText, registerOption]);

  return (
    <button
      data-slot="select-item"
      type="button"
      role="option"
      aria-selected={selected}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          onSelectValue(itemValue, labelText);
        }
      }}
      className={cn(
        "flex min-h-11 w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-reading transition-colors cursor-pointer",
        "hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:bg-accent focus-visible:text-accent-foreground",
        selected && "bg-secondary/60 font-semibold text-foreground",
        className,
      )}
      {...props}
    >
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {selected && <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />}
    </button>
  );
}

export type { SelectOptionRecord };
