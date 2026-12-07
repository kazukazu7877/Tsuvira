import type {
  ClimateConstraint,
  CurrencyCode,
  DestinationScopeConstraint,
  DiscoveryDraft,
  EnvironmentConstraint,
  ExperienceOption,
  MonthOption,
  SurroundingsOption,
} from "@/lib/discovery/types";

export const TOTAL_DISCOVERY_QUESTIONS = 10;
export const MAX_SURROUNDINGS_SELECTIONS = 2;
export const MAX_EXPERIENCES_SELECTIONS = 3;

export const MONTH_OPTIONS: readonly MonthOption[] = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  name: string;
}

export const CURRENCY_OPTIONS: readonly CurrencyConfig[] = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen" },
  { code: "SGD", symbol: "S$", name: "Singapore Dollar" },
  { code: "CHF", symbol: "CHF", name: "Swiss Franc" },
  { code: "AED", symbol: "AED", name: "UAE Dirham" },
] as const;

export const INITIAL_DISCOVERY_DRAFT: DiscoveryDraft = {
  departureLocation: "",
  travelWindow: {
    months: [],
    flexible: false,
  },
  duration: null,
  budget: {
    amount: null,
    currency: "USD",
    flexible: false,
  },
  companions: null,
  motivation: null,
  surroundings: [],
  experiences: [],
  travelPace: null,
  nonNegotiables: {
    destinationScope: null,
    climate: [],
    environment: [],
  },
};

export interface SelectionMutationResult<T> {
  next: T;
  limitReached?: boolean;
  notice?: string;
}

/**
 * Toggles an individual month in Q02 and clears `flexible` so both remain mutually exclusive.
 */
export function toggleTravelMonth(
  current: DiscoveryDraft["travelWindow"],
  month: MonthOption
): DiscoveryDraft["travelWindow"] {
  const exists = current.months.includes(month);
  const nextMonths = exists
    ? current.months.filter((m) => m !== month)
    : MONTH_OPTIONS.filter((m) => m === month || current.months.includes(m));

  return {
    months: nextMonths,
    flexible: false,
  };
}

/**
 * Selects or unselects the Q02 `Flexible` state, clearing any month selections when enabled.
 */
export function toggleTravelWindowFlexible(
  current: DiscoveryDraft["travelWindow"]
): DiscoveryDraft["travelWindow"] {
  const nextFlexible = !current.flexible;
  return {
    months: nextFlexible ? [] : current.months,
    flexible: nextFlexible,
  };
}

/**
 * Enforces the Q07 maximum selection limit (2 surroundings).
 */
export function toggleSurroundingSelection(
  current: SurroundingsOption[],
  option: SurroundingsOption
): SelectionMutationResult<SurroundingsOption[]> {
  if (current.includes(option)) {
    return {
      next: current.filter((item) => item !== option),
    };
  }

  if (current.length >= MAX_SURROUNDINGS_SELECTIONS) {
    return {
      next: current,
      limitReached: true,
      notice: `You can select up to ${MAX_SURROUNDINGS_SELECTIONS} surroundings. Deselect one to switch.`,
    };
  }

  return {
    next: [...current, option],
  };
}

/**
 * Enforces the Q08 maximum selection limit (3 experiences).
 */
export function toggleExperienceSelection(
  current: ExperienceOption[],
  option: ExperienceOption
): SelectionMutationResult<ExperienceOption[]> {
  if (current.includes(option)) {
    return {
      next: current.filter((item) => item !== option),
    };
  }

  if (current.length >= MAX_EXPERIENCES_SELECTIONS) {
    return {
      next: current,
      limitReached: true,
      notice: `You can choose up to ${MAX_EXPERIENCES_SELECTIONS} experiences. Deselect one to replace it.`,
    };
  }

  return {
    next: [...current, option],
  };
}

/**
 * Enforces mutual exclusivity between `Domestic only` and `International only` in Q10.
 * Clicking the active choice clears it so both domestic and international remain eligible.
 */
export function toggleDestinationScopeConstraint(
  current: DestinationScopeConstraint,
  target: Exclude<DestinationScopeConstraint, null>
): DestinationScopeConstraint {
  return current === target ? null : target;
}

export function toggleClimateConstraint(
  current: ClimateConstraint[],
  option: ClimateConstraint
): ClimateConstraint[] {
  return current.includes(option)
    ? current.filter((item) => item !== option)
    : [...current, option];
}

export function toggleEnvironmentConstraint(
  current: EnvironmentConstraint[],
  option: EnvironmentConstraint
): EnvironmentConstraint[] {
  return current.includes(option)
    ? current.filter((item) => item !== option)
    : [...current, option];
}
