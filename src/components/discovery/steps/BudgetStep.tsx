"use client";

import { Check, ChevronDown, Info } from "lucide-react";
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
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[10rem_1fr]">
        <div className="space-y-1.5">
          <Label
            htmlFor="budget-currency-select"
            className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground"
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
              className="h-13 w-full appearance-none rounded-xl border border-input bg-background/50 pl-3.5 pr-9 text-sm font-medium text-foreground outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-50"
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

        <div className="space-y-1.5">
          <Label
            htmlFor="budget-amount-input"
            className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground"
          >
            Approximate total per person
          </Label>
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm text-muted-foreground"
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
              className="h-13 rounded-xl border-input bg-background/50 pl-12 pr-4 font-mono text-base text-foreground placeholder:font-sans placeholder:text-muted-foreground/75 focus-visible:border-primary focus-visible:ring-primary/25"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border/80 bg-muted/40 p-3.5 text-xs leading-relaxed text-muted-foreground">
        <div className="flex items-start gap-2.5">
          <Info
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-primary"
          />
          <div className="space-y-1">
            <p className="font-medium text-foreground">
              What this budget covers (per person):
            </p>
            <p>
              Return travel from your origin, accommodation, food, local
              transportation, and activities and experiences.
            </p>
            <p className="text-foreground/80">
              Excluded: Shopping and personal purchases.
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-pressed={value.flexible}
        onClick={toggleFlexible}
        className={cn(
          "flex min-h-13 w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
          value.flexible
            ? "border-primary bg-primary/[0.06] text-foreground ring-1 ring-primary/30"
            : "border-border bg-card text-foreground hover:border-primary/45 hover:bg-muted/40"
        )}
      >
        <span>
          <span className="block text-sm font-medium sm:text-[15px]">
            Flexible / not decided
          </span>
          <span className="block text-xs text-muted-foreground">
            Prefer not to lock in an amount yet.
          </span>
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
            value.flexible
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border text-transparent"
          )}
        >
          <Check className="size-3 stroke-[2.5]" />
        </span>
      </button>
    </div>
  );
}
