/**
 * Explicit TypeScript data structures for Tsuvira's 10-step travel discovery profile.
 * Ensures structured, strongly-typed data rather than unstructured strings.
 */

export type QuestionId =
  | "starting-point"
  | "travel-window"
  | "available-time"
  | "budget"
  | "travel-companions"
  | "primary-motivation"
  | "preferred-surroundings"
  | "desired-experiences"
  | "travel-rhythm"
  | "non-negotiables";

export type MonthOption =
  | "January"
  | "February"
  | "March"
  | "April"
  | "May"
  | "June"
  | "July"
  | "August"
  | "September"
  | "October"
  | "November"
  | "December";

export type DurationOption =
  | "2-3-days"
  | "4-6-days"
  | "7-10-days"
  | "11-14-days"
  | "15-plus-days"
  | "flexible";

export type CurrencyCode =
  | "USD"
  | "EUR"
  | "GBP"
  | "INR"
  | "AUD"
  | "CAD"
  | "JPY"
  | "SGD"
  | "CHF"
  | "AED";

export type CompanionOption =
  | "solo"
  | "partner"
  | "friends"
  | "family-with-children"
  | "family-multi-gen"
  | "organised-group";

export type MotivationOption =
  | "unwind"
  | "culture"
  | "nature"
  | "adventure"
  | "food"
  | "art"
  | "romance"
  | "everything";

export type SurroundingsOption =
  | "mountains"
  | "beaches"
  | "islands"
  | "forests-lakes"
  | "deserts"
  | "vibrant-cities"
  | "historic-towns"
  | "remote-nature";

export type ExperienceOption =
  | "architecture"
  | "local-food"
  | "hiking"
  | "wildlife"
  | "water-activities"
  | "art-museums"
  | "wellness"
  | "festivals-nightlife"
  | "shopping-markets"
  | "scenic-drives";

export type TravelPaceOption =
  | "slow"
  | "balanced"
  | "fast-paced"
  | "active"
  | "flexible";

export type DestinationScopeConstraint =
  | "domestic-only"
  | "international-only"
  | null;

export type ClimateConstraint =
  | "warm-sunny"
  | "cool-mild"
  | "cold-snowy"
  | "avoid-extreme-heat"
  | "avoid-heavy-rainfall"
  | "avoid-extreme-cold";

export type EnvironmentConstraint =
  | "quieter-fewer-crowds"
  | "avoid-heavy-crowds"
  | "avoid-long-haul"
  | "avoid-steep-terrain"
  | "step-free-low-walking"
  | "family-friendly-facilities"
  | "reliable-infrastructure";

export interface TravelWindowAnswer {
  months: MonthOption[];
  flexible: boolean;
}

export interface BudgetAnswer {
  /** Total approximate budget per person including return travel, stay, food, local transit & activities (excluding shopping). */
  amount: number | null;
  currency: CurrencyCode;
  flexible: boolean;
}

export interface NonNegotiablesAnswer {
  destinationScope: DestinationScopeConstraint;
  climate: ClimateConstraint[];
  environment: EnvironmentConstraint[];
}

/** Mutable client draft representing in-progress answers across Questions 01–10. */
export interface DiscoveryDraft {
  departureLocation: string;
  travelWindow: TravelWindowAnswer;
  duration: DurationOption | null;
  budget: BudgetAnswer;
  companions: CompanionOption | null;
  motivation: MotivationOption | null;
  surroundings: SurroundingsOption[];
  experiences: ExperienceOption[];
  travelPace: TravelPaceOption | null;
  nonNegotiables: NonNegotiablesAnswer;
}

/** Fully validated, typed discovery profile passed to the recommendation service boundary. */
export interface DiscoveryProfile {
  departureLocation: string;
  departureCountryIso?: string;
  departureCountryName?: string;
  travelWindow: TravelWindowAnswer;
  duration: DurationOption;
  budget: BudgetAnswer & {
    scope: "per-person-total-excluding-shopping";
  };
  companions: CompanionOption;
  motivation: MotivationOption;
  surroundings: SurroundingsOption[];
  experiences: ExperienceOption[];
  travelPace: TravelPaceOption;
  nonNegotiables: NonNegotiablesAnswer;
  submittedAt: string;
}

export interface OptionMeta<TValue extends string> {
  value: TValue;
  label: string;
  hint?: string;
}

export interface QuestionDefinition {
  id: QuestionId;
  stepNumber: number;
  title: string;
  heading: string;
  description: string;
  required: boolean;
}
