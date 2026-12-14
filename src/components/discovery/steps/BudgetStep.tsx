"use client";

import { Check, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CURRENCY_OPTIONS } from "@/lib/discovery/questionnaire-config";
import type { BudgetAnswer, CurrencyCode } from "@/lib/discovery/types";
import { cn } from "@/lib/utils";

interface BudgetStepProps {
  value: BudgetAnswer;
  onChange: (next: BudgetAnswer) => void;
  onSubmitStep: () => void;
}

export function BudgetStep({ value, onChange, onSubmitStep }: BudgetStepProps) {
  const activeCurrency = CURRENCY_OPTIONS.find(
    (c) => c.code === value.currency
  );

  function handleAmountChange(raw: string) {
    if (raw.trim() === "") {
      onChange({
        ...value,
        amount: null,
        flexible: false,
      });
      return;
    }

    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed >= 0) {
      onChange({
        ...value,
        amount: parsed,
        flexible: false,
      });
    }
  }

  function handleCurrencyChange(currency: CurrencyCode) {
    onChange({
      ...value,
      currency,
      flexible: false,
    });
  }

  function toggleFlexible() {
    onChange({
      ...value,
      flexible: !value.flexible,
    });
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[10rem_1fr]">
        <div className="space-y-2">
          <Label
            htmlFor="budget-currency-select"
            className="text-sm font-medium text-foreground"
          >
            Currency
          </Label>
          <div className="relative">
            <select
              id="budget-currency-select"
              value={value.currency}
              disabled={value.flexible}
              onChange={(event) =>
                handleCurrencyChange(event.target.value as CurrencyCode)
              }
              className="h-13 w-full appearance-none rounded-lg border border-input bg-card pl-3.5 pr-9 text-sm font-medium text-foreground outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:bg-disabled-bg disabled:text-disabled-fg"
            >
              {CURRENCY_OPTIONS.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code === currency.symbol
                    ? currency.code
                    : `${currency.code} (${currency.symbol})`}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="budget-amount-input"
            className="text-sm font-medium text-foreground"
          >
            Approximate total per person
          </Label>
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-medium tabular-nums text-muted-foreground"
            >
              {activeCurrency?.symbol ?? value.currency}
            </span>
            <Input
              id="budget-amount-input"
              type="number"
              inputMode="decimal"
              min={1}
              step="any"
              disabled={value.flexible}
              value={value.amount === null ? "" : String(value.amount)}
              onChange={(event) => handleAmountChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  onSubmitStep();
                }
              }}
              placeholder="Enter approximate amount"
              className="h-13 rounded-lg border-input bg-card pl-12 pr-4 text-base tabular-nums text-foreground placeholder:text-muted-foreground/75 focus-visible:border-primary focus-visible:ring-primary/20 disabled:bg-disabled-bg disabled:text-disabled-fg"
            />
          </div>
        </div>
      </div>

      {/* Quiet editorial left-ruled scope note */}
      <div className="border-l-2 border-primary/50 pl-4 text-sm leading-relaxed text-foreground-secondary">
        <p className="font-medium text-foreground">
          Covers your main trip costs per person
        </p>
        <p className="mt-0.5">
          Return travel from your origin, accommodation, food, local
          transportation, and activities and experiences. Shopping and personal
          purchases are excluded.
        </p>
      </div>

      <button
        type="button"
        aria-pressed={value.flexible}
        onClick={toggleFlexible}
        className={cn(
          "group flex min-h-13 w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-[background-color,border-color,color,transform] duration-160 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-pale-blue active:scale-[0.992]",
          value.flexible
            ? "border-marine bg-marine text-[#FAFAF7]"
            : "border-border-strong bg-card text-marine hover:border-marine hover:bg-midnight hover:text-[#FAFAF7]"
        )}
      >
        <span>
          <span className="block text-sm font-medium sm:text-[15px]">
            Flexible / not decided
          </span>
          <span
            className={cn(
              "block text-xs transition-colors duration-160",
              value.flexible
                ? "text-[#DCE6EB]"
                : "text-foreground-secondary group-hover:text-[#DCE6EB]"
            )}
          >
            Prefer to keep the overall budget open for now.
          </span>
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-160",
            value.flexible
              ? "border-sand bg-sand text-marine"
              : "border-border-strong text-transparent group-hover:border-[#FAFAF7]/55"
          )}
        >
          <Check className="size-3 stroke-[2.5]" />
        </span>
      </button>
    </div>
  );
}
