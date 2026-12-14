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
    <div className="space-y-5">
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
                "flex min-h-11 items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-160 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-pale-blue active:scale-[0.985]",
                selected
                  ? "border-marine bg-marine text-[#FAFAF7]"
                  : value.flexible
                    ? "border-border-strong/70 bg-card/70 text-muted-foreground hover:border-marine hover:bg-midnight hover:text-[#FAFAF7]"
                    : "border-border-strong bg-card text-marine hover:border-marine hover:bg-midnight hover:text-[#FAFAF7]"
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

      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-border/80" />
        <span className="text-xs font-medium text-muted-foreground">or</span>
        <div className="h-px flex-1 bg-border/80" />
      </div>

      <button
        type="button"
        aria-pressed={value.flexible}
        onClick={() => onChange(toggleTravelWindowFlexible(value))}
        className={cn(
          "group flex min-h-13 w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-[background-color,border-color,color,transform] duration-160 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-pale-blue active:scale-[0.992]",
          value.flexible
            ? "border-marine bg-marine text-[#FAFAF7]"
            : "border-border-strong bg-card text-marine hover:border-marine hover:bg-midnight hover:text-[#FAFAF7]"
        )}
      >
        <span className="flex items-center gap-3">
          <Calendar
            aria-hidden="true"
            className={cn(
              "size-4 shrink-0 transition-colors duration-160",
              value.flexible ? "text-sand" : "text-atlantic group-hover:text-mist"
            )}
          />
          <span>
            <span className="block text-sm font-medium sm:text-[15px]">
              Flexible
            </span>
            <span
              className={cn(
                "block text-xs transition-colors duration-160",
                value.flexible
                  ? "text-[#DCE6EB]"
                  : "text-foreground-secondary group-hover:text-[#DCE6EB]"
              )}
            >
              Choosing Flexible clears selected months so any suitable season
              remains open.
            </span>
          </span>
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-160",
            value.flexible
              ? "border-sand bg-sand text-marine"
              : "border-border-strong text-transparent group-hover:border-[#FAFAF7]/55"
          )}
        >
          <Check className="size-3 stroke-[2.5]" />
        </span>
      </button>
    </div>
  );
}
