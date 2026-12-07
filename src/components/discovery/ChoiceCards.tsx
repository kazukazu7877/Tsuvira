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
 * tuned to Tsuvira's architectural paper palette and restrained selection motion.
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
        "group relative flex flex-col overflow-hidden rounded-lg border text-left transition-[background-color,border-color,opacity,transform] duration-180 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.985]",
        selected
          ? "border-primary bg-selection-bg ring-1 ring-primary/30"
          : mutedWhenMaxReached
            ? "border-border/75 bg-muted/50 opacity-60 hover:opacity-85"
            : "border-border bg-card/85 hover:border-border-strong hover:bg-card",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute right-2.5 top-2.5 z-10 flex size-5 items-center justify-center rounded-full border transition-all duration-180",
          selected
            ? "scale-100 border-primary bg-primary text-primary-foreground"
            : "scale-95 border-border-strong/75 bg-card/90 text-transparent group-hover:border-primary/45"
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
        "relative flex w-full items-center justify-center overflow-hidden border-b border-border/65 transition-colors duration-180",
        selected
          ? "bg-background-secondary"
          : "bg-muted group-hover:bg-background-secondary/80",
        className
      )}
    >
      <div
        className={cn(
          "flex h-full w-full items-center justify-center p-2 transition-transform duration-200 ease-out",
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
