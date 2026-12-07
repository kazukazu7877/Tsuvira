"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChoiceCardsContextValue {
  aspect: string;
}

const ChoiceCardsContext = React.createContext<ChoiceCardsContextValue>({
  aspect: "16 / 10",
});

interface ChoiceCardsProps {
  children: React.ReactNode;
  aspect?: string;
  className?: string;
  "aria-label"?: string;
}

/**
 * Selective visual adaptation of PanelUI Choice Cards (`panel-choice-cards`)
 * tailored to Tsuvira's multi-select surroundings picker and editorial theme.
 */
function ChoiceCardsRoot({
  children,
  aspect = "16 / 10",
  className,
  "aria-label": ariaLabel,
}: ChoiceCardsProps) {
  return (
    <ChoiceCardsContext.Provider value={{ aspect }}>
      <div
        role="group"
        aria-label={ariaLabel}
        className={cn(
          "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4",
          className
        )}
      >
        {children}
      </div>
    </ChoiceCardsContext.Provider>
  );
}

interface ChoiceCardItemProps {
  selected: boolean;
  mutedWhenMaxReached?: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  className?: string;
}

function ChoiceCardItem({
  selected,
  mutedWhenMaxReached = false,
  onToggle,
  children,
  className,
}: ChoiceCardItemProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
        selected
          ? "border-primary bg-primary/[0.045] ring-2 ring-primary/25 shadow-sm"
          : mutedWhenMaxReached
            ? "border-border/70 bg-muted/35 opacity-65 hover:opacity-85"
            : "border-border bg-card hover:border-primary/45 hover:bg-muted/35",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute right-2.5 top-2.5 z-10 flex size-5 items-center justify-center rounded-full border transition-colors",
          selected
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-card/90 text-transparent group-hover:border-primary/40"
        )}
      >
        <Check className="size-3 stroke-[2.5]" />
      </span>

      {children}
    </button>
  );
}

interface ChoiceCardMediaProps {
  selected?: boolean;
  children: React.ReactNode;
  className?: string;
}

function ChoiceCardMedia({
  selected = false,
  children,
  className,
}: ChoiceCardMediaProps) {
  const { aspect } = React.useContext(ChoiceCardsContext);

  return (
    <div
      style={{ aspectRatio: aspect }}
      className={cn(
        "relative flex w-full items-center justify-center overflow-hidden border-b border-border/60 transition-colors",
        selected ? "bg-[#E8ECE8]" : "bg-[#F2EFE8] group-hover:bg-[#ECE8DF]",
        className
      )}
    >
      <div
        className={cn(
          "flex h-full w-full items-center justify-center p-2 transition-transform duration-200",
          selected ? "scale-[1.03]" : "group-hover:scale-[1.02]"
        )}
      >
        {children}
      </div>
    </div>
  );
}

interface ChoiceCardLabelProps {
  children: React.ReactNode;
  className?: string;
}

function ChoiceCardLabel({ children, className }: ChoiceCardLabelProps) {
  return (
    <div className={cn("px-3 py-2.5", className)}>
      <span className="block text-[13px] font-medium leading-snug text-foreground">
        {children}
      </span>
    </div>
  );
}

export const ChoiceCards = Object.assign(ChoiceCardsRoot, {
  Item: ChoiceCardItem,
  Media: ChoiceCardMedia,
  Label: ChoiceCardLabel,
});
