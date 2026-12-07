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
 * Shared accessible single-choice selector (used for Q03, Q05, Q06, Q09).
 * Includes subtle numeric shortcut badges inspired by Aadi's Questionnaire pattern.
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
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "group flex min-h-13 w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
              selected
                ? "border-primary bg-primary/[0.06] text-foreground ring-1 ring-primary/30"
                : "border-border bg-card text-foreground hover:border-primary/45 hover:bg-muted/40"
            )}
          >
            <span className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-md border font-mono text-[11px] font-medium transition-colors",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-muted/60 text-muted-foreground group-hover:border-primary/40"
                )}
              >
                {index + 1}
              </span>
              <span className="text-sm font-medium leading-snug sm:text-[15px]">
                {option.label}
              </span>
            </span>

            <span
              aria-hidden="true"
              className={cn(
                "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border/90 bg-transparent text-transparent"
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
