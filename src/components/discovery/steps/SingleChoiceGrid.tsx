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
              "group flex min-h-12 w-full items-center justify-between gap-3 rounded-md border px-4 py-2.5 text-left transition-[background-color,border-color,color,transform] duration-160 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-pale-blue active:scale-[0.994]",
              selected
                ? "border-marine bg-marine text-[#FAFAF7]"
                : "border-border-strong bg-card text-marine hover:border-marine hover:bg-midnight hover:text-[#FAFAF7]"
            )}
          >
            <span className="flex items-baseline gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "w-5 shrink-0 text-xs font-medium tabular-nums transition-colors duration-160",
                  selected
                    ? "text-sand"
                    : "text-atlantic group-hover:text-mist"
                )}
              >
                {formattedIdx}
              </span>
              <span className="text-[14.5px] font-medium leading-snug">
                {option.label}
              </span>
            </span>

            <span
              aria-hidden="true"
              className={cn(
                "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-160",
                selected
                  ? "border-sand bg-sand text-marine"
                  : "border-border-strong bg-transparent text-transparent group-hover:border-[#FAFAF7]/55"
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
