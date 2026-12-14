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
        "group relative flex flex-col overflow-hidden rounded-lg border text-left transition-[background-color,border-color,color,opacity,transform] duration-160 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-pale-blue active:scale-[0.99]",
        selected
          ? "border-marine bg-marine text-[#FAFAF7]"
          : mutedWhenMaxReached
            ? "border-border-strong/70 bg-card/70 text-muted-foreground opacity-65 hover:border-marine hover:bg-midnight hover:text-[#FAFAF7] hover:opacity-100"
            : "border-border-strong bg-card text-marine hover:border-marine hover:bg-midnight hover:text-[#FAFAF7]",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute right-2.5 top-2.5 z-10 flex size-5 items-center justify-center rounded-full border transition-colors duration-160",
          selected
            ? "border-sand bg-sand text-marine"
            : "border-border-strong bg-card/90 text-transparent group-hover:border-marine/55"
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
      <span className="block text-[13px] font-medium leading-snug text-current">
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
