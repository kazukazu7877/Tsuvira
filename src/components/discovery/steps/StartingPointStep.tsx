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
    <div className="space-y-3.5">
      <div className="space-y-2">
        <Label
          htmlFor="departure-location-input"
          className="text-sm font-medium text-foreground"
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
            className="h-13 rounded-lg border-input bg-card pl-10 pr-4 text-base text-foreground transition-colors placeholder:text-muted-foreground/75 focus-visible:border-primary focus-visible:ring-primary/20"
          />
        </div>
      </div>

      <p className="text-[13px] leading-relaxed text-foreground-secondary">
        Sharing both your city and country helps account for travel distance and
        practical connections.
      </p>
    </div>
  );
}
