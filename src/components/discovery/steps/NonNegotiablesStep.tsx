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
    <div className="space-y-6">
      {/* Group 1: Destination scope (mutually exclusive) */}
      <section aria-labelledby="group-destination-scope" className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex items-center gap-2">
            <Globe2 aria-hidden="true" className="size-4 text-primary" />
            <h2
              id="group-destination-scope"
              className="text-sm font-semibold text-foreground"
            >
              Destination scope
            </h2>
          </div>
          <span className="text-xs text-muted-foreground">
            Choose one, or leave both open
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
                  "flex min-h-11 items-center justify-between gap-2.5 rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-[background-color,border-color,color,transform] duration-160 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-pale-blue active:scale-[0.99]",
                  selected
                    ? "border-marine bg-marine text-[#FAFAF7]"
                    : "border-border-strong bg-card text-marine hover:border-marine hover:bg-midnight hover:text-[#FAFAF7]"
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
      </section>

      {/* Group 2: Weather / climate */}
      <section
        aria-labelledby="group-weather-climate"
        className="space-y-3 border-t border-border/80 pt-5"
      >
        <div className="flex items-center gap-2">
          <CloudSun aria-hidden="true" className="size-4 text-primary" />
          <h2
            id="group-weather-climate"
            className="text-sm font-semibold text-foreground"
          >
            Weather / climate
          </h2>
        </div>

        <div
          role="group"
          aria-label="Weather and climate non-negotiables"
          className="grid grid-cols-1 gap-2 sm:grid-cols-2"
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
                  "flex min-h-11 items-center justify-between gap-2.5 rounded-lg border px-3.5 py-2 text-left text-[13.5px] font-medium transition-[background-color,border-color,color,transform] duration-160 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-pale-blue active:scale-[0.99]",
                  selected
                    ? "border-marine bg-marine text-[#FAFAF7]"
                    : "border-border-strong bg-card text-marine hover:border-marine hover:bg-midnight hover:text-[#FAFAF7]"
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
      </section>

      {/* Group 3: Environment / comfort */}
      <section
        aria-labelledby="group-environment-comfort"
        className="space-y-3 border-t border-border/80 pt-5"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck aria-hidden="true" className="size-4 text-primary" />
          <h2
            id="group-environment-comfort"
            className="text-sm font-semibold text-foreground"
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
                  "group flex min-h-11 items-center justify-between gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-[13.5px] font-medium leading-snug transition-[background-color,border-color,color,transform] duration-160 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-pale-blue active:scale-[0.99]",
                  selected
                    ? "border-marine bg-marine text-[#FAFAF7]"
                    : "border-border-strong bg-card text-marine hover:border-marine hover:bg-midnight hover:text-[#FAFAF7]"
                )}
              >
                <span>{option.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-4.5 shrink-0 items-center justify-center rounded-full border transition-colors duration-160",
                    selected
                      ? "border-sand bg-sand text-marine"
                      : "border-border-strong text-transparent group-hover:border-[#FAFAF7]/55"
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
