"use client";

import { Check, CloudSun, Globe2, ShieldCheck } from "lucide-react";
import {
  toggleClimateConstraint,
  toggleDestinationScopeConstraint,
  toggleEnvironmentConstraint,
} from "@/lib/discovery/questionnaire-config";
import {
  CLIMATE_CONSTRAINT_OPTIONS,
  DESTINATION_SCOPE_OPTIONS,
  ENVIRONMENT_CONSTRAINT_OPTIONS,
} from "@/lib/discovery/questions";
import type { NonNegotiablesAnswer } from "@/lib/discovery/types";
import { cn } from "@/lib/utils";

interface NonNegotiablesStepProps {
  value: NonNegotiablesAnswer;
  onChange: (next: NonNegotiablesAnswer) => void;
}

export function NonNegotiablesStep({
  value,
  onChange,
}: NonNegotiablesStepProps) {
  return (
    <div className="space-y-5">
      {/* Group 1: Destination scope (mutually exclusive) */}
      <section
        aria-labelledby="group-destination-scope"
        className="rounded-xl border border-border/90 bg-background/45 p-4"
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <Globe2 aria-hidden="true" className="size-4 text-primary" />
            <h2
              id="group-destination-scope"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground"
            >
              Destination scope
            </h2>
          </div>
          <span className="text-[11px] text-muted-foreground">
            Mutually exclusive
          </span>
        </div>

        <div
          role="group"
          aria-label="Destination scope"
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
        >
          {DESTINATION_SCOPE_OPTIONS.map((option) => {
            const selected = value.destinationScope === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  onChange({
                    ...value,
                    destinationScope: toggleDestinationScopeConstraint(
                      value.destinationScope,
                      option.value
                    ),
                  })
                }
                className={cn(
                  "flex min-h-11 items-center justify-between gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary/45 hover:bg-muted/40"
                )}
              >
                <span>{option.label}</span>
                {selected ? (
                  <Check className="size-3.5 shrink-0 stroke-[2.5]" />
                ) : null}
              </button>
            );
          })}
        </div>

        <p className="mt-2.5 text-xs text-muted-foreground">
          Leave both unselected if both domestic and international destinations
          remain eligible.
        </p>
      </section>

      {/* Group 2: Weather / climate */}
      <section
        aria-labelledby="group-weather-climate"
        className="rounded-xl border border-border/90 bg-background/45 p-4"
      >
        <div className="mb-3 flex items-center gap-2">
          <CloudSun aria-hidden="true" className="size-4 text-accent" />
          <h2
            id="group-weather-climate"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground"
          >
            Weather / climate
          </h2>
        </div>

        <div
          role="group"
          aria-label="Weather and climate non-negotiables"
          className="flex flex-wrap gap-2"
        >
          {CLIMATE_CONSTRAINT_OPTIONS.map((option) => {
            const selected = value.climate.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  onChange({
                    ...value,
                    climate: toggleClimateConstraint(
                      value.climate,
                      option.value
                    ),
                  })
                }
                className={cn(
                  "inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  selected
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-card text-foreground hover:border-accent/55 hover:bg-muted/40"
                )}
              >
                {selected ? (
                  <Check className="size-3.5 shrink-0 stroke-[2.5]" />
                ) : null}
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Group 3: Environment / comfort */}
      <section
        aria-labelledby="group-environment-comfort"
        className="rounded-xl border border-border/90 bg-background/45 p-4"
      >
        <div className="mb-3 flex items-center gap-2">
          <ShieldCheck aria-hidden="true" className="size-4 text-primary" />
          <h2
            id="group-environment-comfort"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground"
          >
            Environment / comfort
          </h2>
        </div>

        <div
          role="group"
          aria-label="Environment and comfort non-negotiables"
          className="grid grid-cols-1 gap-2 sm:grid-cols-2"
        >
          {ENVIRONMENT_CONSTRAINT_OPTIONS.map((option) => {
            const selected = value.environment.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  onChange({
                    ...value,
                    environment: toggleEnvironmentConstraint(
                      value.environment,
                      option.value
                    ),
                  })
                }
                className={cn(
                  "flex min-h-11 items-center justify-between gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-[13px] font-medium leading-snug transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  selected
                    ? "border-primary bg-primary/[0.06] text-foreground ring-1 ring-primary/30"
                    : "border-border bg-card text-foreground hover:border-primary/45 hover:bg-muted/40"
                )}
              >
                <span>{option.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-4.5 shrink-0 items-center justify-center rounded-full border transition-colors",
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-transparent"
                  )}
                >
                  <Check className="size-2.5 stroke-[2.5]" />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
