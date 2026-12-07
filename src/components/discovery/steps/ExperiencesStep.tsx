"use client";

import { useState } from "react";
import {
  Binoculars,
  Check,
  Compass,
  Landmark,
  Mountain,
  Music,
  Palette,
  ShoppingBag,
  Sparkles,
  Utensils,
  Waves,
  type LucideIcon,
} from "lucide-react";
import {
  MAX_EXPERIENCES_SELECTIONS,
  toggleExperienceSelection,
} from "@/lib/discovery/questionnaire-config";
import { EXPERIENCE_OPTIONS } from "@/lib/discovery/questions";
import type { ExperienceOption } from "@/lib/discovery/types";
import { cn } from "@/lib/utils";

const EXPERIENCE_ICONS: Record<ExperienceOption, LucideIcon> = {
  architecture: Landmark,
  "local-food": Utensils,
  hiking: Mountain,
  wildlife: Binoculars,
  "water-activities": Waves,
  "art-museums": Palette,
  wellness: Sparkles,
  "festivals-nightlife": Music,
  "shopping-markets": ShoppingBag,
  "scenic-drives": Compass,
};

interface ExperiencesStepProps {
  value: ExperienceOption[];
  onChange: (next: ExperienceOption[]) => void;
}

export function ExperiencesStep({ value, onChange }: ExperiencesStepProps) {
  const [limitNotice, setLimitNotice] = useState<string | null>(null);
  const atLimit = value.length >= MAX_EXPERIENCES_SELECTIONS;

  function handleToggle(option: ExperienceOption) {
    const result = toggleExperienceSelection(value, option);
    if (result.limitReached && result.notice) {
      setLimitNotice(result.notice);
      return;
    }
    setLimitNotice(null);
    onChange(result.next);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13px] text-foreground-secondary">
        <span>Choose up to {MAX_EXPERIENCES_SELECTIONS} experiences</span>
        <span className="font-medium tabular-nums text-foreground">
          {value.length} / {MAX_EXPERIENCES_SELECTIONS} selected
        </span>
      </div>

      <div
        role="group"
        aria-label="Desired experiences"
        className="grid grid-cols-1 gap-2 sm:grid-cols-2"
      >
        {EXPERIENCE_OPTIONS.map((option) => {
          const selected = value.includes(option.value);
          const Icon = EXPERIENCE_ICONS[option.value];

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              onClick={() => handleToggle(option.value)}
              className={cn(
                "group flex min-h-12 items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left transition-[background-color,border-color,opacity,transform] duration-180 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.99]",
                selected
                  ? "border-primary bg-selection-bg text-foreground"
                  : atLimit
                    ? "border-border/75 bg-muted/50 text-muted-foreground opacity-65 hover:opacity-90"
                    : "border-border bg-card/85 text-foreground hover:border-border-strong hover:bg-card"
              )}
            >
              <span className="flex items-center gap-3">
                <Icon
                  aria-hidden="true"
                  className={cn(
                    "size-4 shrink-0 transition-colors duration-180",
                    selected
                      ? "text-primary"
                      : "text-muted-foreground group-hover:text-foreground"
                  )}
                />
                <span className="text-[14px] font-medium leading-snug">
                  {option.label}
                </span>
              </span>

              <span
                aria-hidden="true"
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border transition-all duration-180",
                  selected
                    ? "scale-100 border-primary bg-primary text-primary-foreground"
                    : "scale-95 border-border-strong/70 text-transparent group-hover:border-primary/45"
                )}
              >
                <Check className="size-3 stroke-[2.5]" />
              </span>
            </button>
          );
        })}
      </div>

      {limitNotice ? (
        <p
          role="status"
          aria-live="polite"
          className="border-l-2 border-accent pl-3 text-[13px] font-medium text-accent"
        >
          {limitNotice}
        </p>
      ) : null}
    </div>
  );
}
