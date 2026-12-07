import type { CurrencyCode, DurationOption } from "@/lib/discovery/types";

export interface MatchingWeights {
  readonly motivation: number;
  readonly surroundings: number;
  readonly experiences: number;
  readonly travelWindow: number;
  readonly companions: number;
  readonly budget: number;
  readonly travelPace: number;
}

/**
 * Centralised preference weights totalling 100.
 * Kept isolated from UI copy and internal explanation text.
 */
export const DEFAULT_MATCHING_WEIGHTS: MatchingWeights = {
  motivation: 20,
  surroundings: 20,
  experiences: 20,
  travelWindow: 15,
  companions: 10,
  budget: 10,
  travelPace: 5,
};

export interface DurationEstimate {
  readonly minDays: number;
  readonly maxDays: number;
  readonly typicalDays: number;
  readonly isFlexible: boolean;
}

export const DURATION_DAYS_ESTIMATES: Readonly<
  Record<DurationOption, DurationEstimate>
> = {
  "2-3-days": { minDays: 2, maxDays: 3, typicalDays: 3, isFlexible: false },
  "4-6-days": { minDays: 4, maxDays: 6, typicalDays: 5, isFlexible: false },
  "7-10-days": { minDays: 7, maxDays: 10, typicalDays: 8, isFlexible: false },
  "11-14-days": { minDays: 11, maxDays: 14, typicalDays: 12, isFlexible: false },
  "15-plus-days": { minDays: 15, maxDays: 21, typicalDays: 16, isFlexible: false },
  flexible: { minDays: 5, maxDays: 10, typicalDays: 7, isFlexible: true },
};

/**
 * Indicative USD conversion factors for deterministic cross-currency comparison.
 * These are planning estimates rather than live foreign-exchange rates.
 */
export const INDICATIVE_USD_PER_UNIT: Readonly<Record<CurrencyCode, number>> = {
  USD: 1.0,
  EUR: 1.08,
  GBP: 1.27,
  INR: 0.0118,
  AUD: 0.65,
  CAD: 0.72,
  JPY: 0.0066,
  SGD: 0.75,
  CHF: 1.13,
  AED: 0.272,
};

export const CLIMATE_THRESHOLDS = {
  extremeHeatHighC: 35,
  extremeColdLowC: -5,
  heavyRainfallMm: 180,
  heavyRainDays: 16,
  warmSunnyMinHighC: 20,
  warmSunnyMaxRainMm: 165,
  coolMildMinHighC: 10,
  coolMildMaxHighC: 27,
  coolMildMinLowC: 2,
  coldSnowyMaxLowC: 2,
  coldSnowyMaxHighC: 9,
} as const;

export const ROUTE_THRESHOLDS = {
  longHaulDistanceKm: 4200,
  shortBreakMaxDistanceKm: 2800,
  highAltitudeMeters: 2500,
} as const;

export const DEFAULT_TOP_RECOMMENDATION_LIMIT = 5;
