"use client";

import { useState } from "react";
import { ChoiceCards } from "@/components/discovery/ChoiceCards";
import { SurroundingsIllustration } from "@/components/discovery/steps/SurroundingsIllustration";
import {
  MAX_SURROUNDINGS_SELECTIONS,
  toggleSurroundingSelection,
} from "@/lib/discovery/questionnaire-config";
import { SURROUNDINGS_OPTIONS } from "@/lib/discovery/questions";
import type { SurroundingsOption } from "@/lib/discovery/types";

interface SurroundingsStepProps {
  value: SurroundingsOption[];
  onChange: (next: SurroundingsOption[]) => void;
}

export function SurroundingsStep({ value, onChange }: SurroundingsStepProps) {
  const [limitNotice, setLimitNotice] = useState<string | null>(null);
  const atLimit = value.length >= MAX_SURROUNDINGS_SELECTIONS;

  function handleToggle(option: SurroundingsOption) {
    const result = toggleSurroundingSelection(value, option);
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
        <span>Choose up to {MAX_SURROUNDINGS_SELECTIONS} landscapes</span>
        <span className="rounded-full border border-border bg-muted/50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
          {value.length} / {MAX_SURROUNDINGS_SELECTIONS} selected
        </span>
      </div>

      <ChoiceCards
        aria-label="Preferred surroundings"
        aspect="16 / 10"
        className="grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4"
      >
        {SURROUNDINGS_OPTIONS.map((option) => {
          const selected = value.includes(option.value);
          return (
            <ChoiceCards.Item
              key={option.value}
              selected={selected}
              mutedWhenMaxReached={atLimit && !selected}
              onToggle={() => handleToggle(option.value)}
            >
              <ChoiceCards.Media selected={selected}>
                <SurroundingsIllustration variant={option.value} />
              </ChoiceCards.Media>
              <ChoiceCards.Label>{option.label}</ChoiceCards.Label>
            </ChoiceCards.Item>
          );
        })}
      </ChoiceCards>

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
