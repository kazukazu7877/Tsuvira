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
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>Choose up to {MAX_EXPERIENCES_SELECTIONS} experiences</span>
        <span className="rounded-full border border-border bg-muted/50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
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
                "group flex min-h-12 items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                selected
                  ? "border-primary bg-primary/[0.06] text-foreground ring-1 ring-primary/30"
                  : atLimit
                    ? "border-border/70 bg-muted/35 text-muted-foreground opacity-70 hover:opacity-90"
                    : "border-border bg-card text-foreground hover:border-primary/45 hover:bg-muted/40"
              )}
            >
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                    selected
                      ? "border-primary/20 bg-primary text-primary-foreground"
                      : "border-border/80 bg-muted/50 text-muted-foreground group-hover:text-foreground"
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <span className="text-[13.5px] font-medium leading-snug">
                  {option.label}
                </span>
              </span>

              <span
                aria-hidden="true"
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-transparent"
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
          className="text-xs font-medium text-accent"
        >
          {limitNotice}
        </p>
      ) : null}
    </div>
  );
}
