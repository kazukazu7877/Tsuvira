"use client";

import { MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface StartingPointStepProps {
  value: string;
  onChange: (next: string) => void;
  onSubmitStep: () => void;
}

export function StartingPointStep({
  value,
  onChange,
  onSubmitStep,
}: StartingPointStepProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label
          htmlFor="departure-location-input"
          className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground"
        >
          Departure city and country
        </Label>
        <div className="relative">
          <MapPin
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id="departure-location-input"
            type="text"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                onSubmitStep();
              }
            }}
            placeholder="e.g. Mumbai, India or London, United Kingdom"
            autoComplete="off"
            className="h-13 rounded-xl border-input bg-background/50 pl-10 pr-4 text-base text-foreground placeholder:text-muted-foreground/75 focus-visible:border-primary focus-visible:ring-primary/25"
          />
        </div>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        Include both your city and country where possible so domestic vs.
        international distance and transport feasibility stay accurate.
      </p>
    </div>
  );
}
