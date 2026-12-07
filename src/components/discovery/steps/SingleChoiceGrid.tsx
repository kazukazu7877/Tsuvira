"use client";

import { useEffect } from "react";
import { Check } from "lucide-react";
import type { OptionMeta } from "@/lib/discovery/types";
import { cn } from "@/lib/utils";

interface SingleChoiceGridProps<TValue extends string> {
  options: readonly OptionMeta<TValue>[];
  value: TValue | null;
  onChange: (next: TValue) => void;
  ariaLabel: string;
  columns?: 1 | 2;
}

/**
 * Shared accessible single-choice selector (Q03, Q05, Q06, Q09).
 * Uses refined editorial rows without nested badge boxes and responds smoothly
 * to pointer, keyboard navigation, and 1–9 shortcut keys.
 */
export function SingleChoiceGrid<TValue extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  columns = 2,
}: SingleChoiceGridProps<TValue>) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const num = Number(event.key);
      if (Number.isInteger(num) && num >= 1 && num <= options.length) {
        const chosen = options[num - 1];
        if (chosen) {
          onChange(chosen.value);
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onChange, options]);

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        "grid gap-2.5",
        columns === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
      )}
    >
      {options.map((option, index) => {
        const selected = value === option.value;
        const formattedIdx = String(index + 1).padStart(2, "0");

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "group flex min-h-13 w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-[background-color,border-color,transform] duration-180 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.992]",
              selected
                ? "border-primary bg-selection-bg text-foreground"
                : "border-border bg-card/85 text-foreground hover:border-border-strong hover:bg-card"
            )}
          >
            <span className="flex items-baseline gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "w-5 shrink-0 text-xs font-medium tabular-nums transition-colors duration-180",
                  selected ? "text-primary" : "text-muted-foreground"
                )}
              >
                {formattedIdx}
              </span>
              <span className="text-[14.5px] font-medium leading-snug sm:text-[15px]">
                {option.label}
              </span>
            </span>

            <span
              aria-hidden="true"
              className={cn(
                "flex size-5 shrink-0 items-center justify-center rounded-full border transition-all duration-180",
                selected
                  ? "scale-100 border-primary bg-primary text-primary-foreground"
                  : "scale-95 border-border-strong/70 bg-transparent text-transparent group-hover:border-primary/45"
              )}
            >
              <Check className="size-3 stroke-[2.5]" />
            </span>
          </button>
        );
      })}
    </div>
  );
}
