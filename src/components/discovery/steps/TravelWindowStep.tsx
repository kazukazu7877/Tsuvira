"use client";

import { Calendar, Check } from "lucide-react";
import {
  MONTH_OPTIONS,
  toggleTravelMonth,
  toggleTravelWindowFlexible,
} from "@/lib/discovery/questionnaire-config";
import type { TravelWindowAnswer } from "@/lib/discovery/types";
import { cn } from "@/lib/utils";

interface TravelWindowStepProps {
  value: TravelWindowAnswer;
  onChange: (next: TravelWindowAnswer) => void;
}

export function TravelWindowStep({ value, onChange }: TravelWindowStepProps) {
  return (
    <div className="space-y-4">
      <div
        role="group"
        aria-label="Preferred travel months"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4"
      >
        {MONTH_OPTIONS.map((month) => {
          const selected = !value.flexible && value.months.includes(month);
          return (
            <button
              key={month}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(toggleTravelMonth(value, month))}
              className={cn(
                "flex min-h-11 items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                selected
                  ? "border-primary bg-primary text-primary-foreground shadow-xs"
                  : value.flexible
                    ? "border-border/75 bg-muted/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    : "border-border bg-card text-foreground hover:border-primary/45 hover:bg-muted/40"
              )}
            >
              <span>{month}</span>
              {selected ? (
                <Check className="size-3.5 shrink-0 stroke-[2.5]" />
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3 py-1">
        <div className="h-px flex-1 bg-border/80" />
        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Or
        </span>
        <div className="h-px flex-1 bg-border/80" />
      </div>

      <button
        type="button"
        aria-pressed={value.flexible}
        onClick={() => onChange(toggleTravelWindowFlexible(value))}
        className={cn(
          "flex min-h-13 w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
          value.flexible
            ? "border-primary bg-primary/[0.06] text-foreground ring-1 ring-primary/30"
            : "border-border bg-card text-foreground hover:border-primary/45 hover:bg-muted/40"
        )}
      >
        <span className="flex items-center gap-3">
          <Calendar
            aria-hidden="true"
            className={cn(
              "size-4 shrink-0",
              value.flexible ? "text-primary" : "text-muted-foreground"
            )}
          />
          <span>
            <span className="block text-sm font-medium sm:text-[15px]">
              Flexible
            </span>
            <span className="block text-xs text-muted-foreground">
              Selecting Flexible clears individual month picks so we can surface
              any great season.
            </span>
          </span>
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
            value.flexible
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border text-transparent"
          )}
        >
          <Check className="size-3 stroke-[2.5]" />
        </span>
      </button>
    </div>
  );
}
