import { isUsableQuality } from "@/lib/destinations/quality";
import type {
  DestinationRecord,
  MonthlyClimateRecord,
} from "@/lib/destinations/types";
import { MONTH_OPTIONS } from "@/lib/discovery/questionnaire-config";
import type { OriginResolutionResult } from "@/lib/discovery/origin-resolver";
import type {
  ClimateConstraint,
  DiscoveryProfile,
  MonthOption,
} from "@/lib/discovery/types";
import {
  CLIMATE_THRESHOLDS,
  DURATION_DAYS_ESTIMATES,
  INDICATIVE_USD_PER_UNIT,
  ROUTE_THRESHOLDS,
} from "@/lib/recommendations/config";
import type {
  OriginCoordinates,
  RouteFeasibilityProvider,
  RouteFeasibilityResult,
  TravelCostEstimateResult,
  TravelCostProvider,
} from "@/lib/recommendations/providers";
import type { DestinationBudgetContext } from "@/lib/recommendations/types";

export type ExclusionReasonCode =
  | "scope-domestic"
  | "scope-international"
  | "climate"
  | "step-free-accessibility"
  | "steep-terrain"
  | "heavy-crowds"
  | "long-haul"
  | "family-facilities"
  | "infrastructure"
  | "budget";

export interface ConstraintEvaluationOutcome {
  readonly eligible: boolean;
  readonly exclusionReasons: readonly ExclusionReasonCode[];
  readonly matchedMonths: readonly MonthOption[];
  readonly excludedMonthsNote?: string;
  readonly isDomestic: boolean;
  readonly route: RouteFeasibilityResult;
  readonly transportCost: TravelCostEstimateResult;
  readonly budgetContext: DestinationBudgetContext;
}

export function doesMonthSatisfyClimateConstraints(
  record: MonthlyClimateRecord,
  constraints: readonly ClimateConstraint[]
): boolean {
  if (constraints.length === 0) return true;
  if (!isUsableQuality(record.quality)) return false;

  const { meanHighC, meanLowC, rainfallMm, rainDays } = record;

  for (const constraint of constraints) {
    switch (constraint) {
      case "avoid-extreme-heat":
        if (meanHighC === null || meanHighC >= CLIMATE_THRESHOLDS.extremeHeatHighC) {
          return false;
        }
        break;

      case "avoid-extreme-cold":
        if (meanLowC === null || meanLowC <= CLIMATE_THRESHOLDS.extremeColdLowC) {
          return false;
        }
        break;

      case "avoid-heavy-rainfall":
        if (
          rainfallMm === null ||
          rainfallMm >= CLIMATE_THRESHOLDS.heavyRainfallMm ||
          (rainDays !== null && rainDays >= CLIMATE_THRESHOLDS.heavyRainDays)
        ) {
          return false;
        }
        break;

      case "warm-sunny":
        if (
          meanHighC === null ||
          meanHighC < CLIMATE_THRESHOLDS.warmSunnyMinHighC ||
          (rainfallMm !== null && rainfallMm > CLIMATE_THRESHOLDS.warmSunnyMaxRainMm)
        ) {
          return false;
        }
        break;

      case "cool-mild":
        if (
          meanHighC === null ||
          meanLowC === null ||
          meanHighC < CLIMATE_THRESHOLDS.coolMildMinHighC ||
          meanHighC > CLIMATE_THRESHOLDS.coolMildMaxHighC ||
          meanLowC < CLIMATE_THRESHOLDS.coolMildMinLowC
        ) {
          return false;
        }
        break;

      case "cold-snowy": {
        const isColdEnough =
          (meanLowC !== null && meanLowC <= CLIMATE_THRESHOLDS.coldSnowyMaxLowC) ||
          (meanHighC !== null && meanHighC <= CLIMATE_THRESHOLDS.coldSnowyMaxHighC);
        if (!isColdEnough) {
          return false;
        }
        break;
      }
    }
  }

  return true;
}

function evaluateClimateWindow(
  destination: DestinationRecord,
  profile: DiscoveryProfile
): { eligible: boolean; matchedMonths: MonthOption[]; excludedNote?: string } {
  const constraints = profile.nonNegotiables.climate;
  const targetMonths: readonly MonthOption[] =
    !profile.travelWindow.flexible && profile.travelWindow.months.length > 0
      ? profile.travelWindow.months
      : MONTH_OPTIONS;

  if (constraints.length > 0 && !isUsableQuality(destination.climate.quality)) {
    return { eligible: false, matchedMonths: [] };
  }

  const matchedMonths: MonthOption[] = [];
  const rejectedUserMonths: MonthOption[] = [];

  for (const month of targetMonths) {
    const monthRecord = destination.climate.monthly.find((m) => m.month === month);
    if (!monthRecord) continue;
    if (doesMonthSatisfyClimateConstraints(monthRecord, constraints)) {
      matchedMonths.push(month);
    } else if (!profile.travelWindow.flexible) {
      rejectedUserMonths.push(month);
    }
  }

  const requiredMatches = profile.travelWindow.flexible ? 2 : 1;
  if (matchedMonths.length < requiredMatches) {
    return { eligible: false, matchedMonths };
  }

  const excludedNote =
    rejectedUserMonths.length > 0
      ? `${rejectedUserMonths.join(", ")} falls outside your weather preferences, whereas ${matchedMonths.join(", ")} aligns cleanly.`
      : undefined;

  return { eligible: true, matchedMonths, excludedNote };
}

function formatBudgetAmount(amount: number, currency: string): string {
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `${currency} ${formatted}`;
}

export function evaluateDestinationConstraints(params: {
  destination: DestinationRecord;
  profile: DiscoveryProfile;
  origin: OriginResolutionResult;
  travelCostProvider: TravelCostProvider;
  routeFeasibilityProvider: RouteFeasibilityProvider;
}): ConstraintEvaluationOutcome {
  const { destination, profile, origin, travelCostProvider, routeFeasibilityProvider } = params;
  const reasons: ExclusionReasonCode[] = [];

  const isDomestic =
    origin.resolved && destination.identity.countryIso === origin.countryIso;

  // 1. Origin-relative domestic / international rule
  const scope = profile.nonNegotiables.destinationScope;
  if (scope === "domestic-only" && (!origin.resolved || !isDomestic)) {
    reasons.push("scope-domestic");
  }
  if (scope === "international-only" && (!origin.resolved || isDomestic)) {
    reasons.push("scope-international");
  }

  // 2. Climate & monthly window
  const climateEval = evaluateClimateWindow(destination, profile);
  if (!climateEval.eligible) {
    reasons.push("climate");
  }

  // 3. Environment & accessibility hard constraints (unknowns rejected strictly for mandatory safety/access filters)
  const envSet = new Set(profile.nonNegotiables.environment);
  const { stepFreeAccessibility, steepTerrain, familyFacilities, infrastructureReliability } =
    destination.environment;

  if (envSet.has("step-free-low-walking")) {
    if (
      stepFreeAccessibility.status !== "strong" ||
      !isUsableQuality(stepFreeAccessibility.quality)
    ) {
      reasons.push("step-free-accessibility");
    }
  }

  if (envSet.has("avoid-steep-terrain")) {
    const elev = destination.identity.elevationMeters.value;
    if (
      steepTerrain.status === "present" ||
      steepTerrain.status === "unknown" ||
      !isUsableQuality(steepTerrain.quality) ||
      (elev !== null && elev >= ROUTE_THRESHOLDS.highAltitudeMeters)
    ) {
      reasons.push("steep-terrain");
    }
  }

  if (envSet.has("family-friendly-facilities")) {
    if (
      (familyFacilities.status !== "strong" && familyFacilities.status !== "adequate") ||
      !isUsableQuality(familyFacilities.quality)
    ) {
      reasons.push("family-facilities");
    }
  }

  if (envSet.has("reliable-infrastructure")) {
    if (
      (infrastructureReliability.status !== "high" &&
        infrastructureReliability.status !== "moderate") ||
      !isUsableQuality(infrastructureReliability.quality)
    ) {
      reasons.push("infrastructure");
    }
  }

  // Crowd constraints
  const wantsCalm =
    envSet.has("avoid-heavy-crowds") || envSet.has("quieter-fewer-crowds");
  if (wantsCalm) {
    const crowd = destination.character.crowdProfile;
    if (!isUsableQuality(crowd.quality) || crowd.level === "busy") {
      reasons.push("heavy-crowds");
    } else if (crowd.level === "peak-seasonal-busy") {
      const checkMonths =
        climateEval.matchedMonths.length > 0
          ? climateEval.matchedMonths
          : profile.travelWindow.months;
      const nonPeakMatches = checkMonths.filter((m) => !crowd.peakMonths.includes(m));
      if (!profile.travelWindow.flexible && checkMonths.length > 0 && nonPeakMatches.length === 0) {
        reasons.push("heavy-crowds");
      }
    }
  }

  // 4. Route & long-haul check (origin-aware via RouteFeasibilityProvider boundary)
  const originCoords: OriginCoordinates = origin.resolved
    ? {
        countryIso: origin.countryIso,
        countryName: origin.countryName,
        cityLabel: origin.cityLabel,
      }
    : { countryIso: "", countryName: "", cityLabel: profile.departureLocation };

  const route = origin.resolved
    ? routeFeasibilityProvider.assessRoute({ origin: originCoords, destination })
    : {
        distanceKm: null,
        distanceQuality: "unknown" as const,
        transfers: null,
        transferQuality: "unknown" as const,
        isLongHaulByDistance: null,
        note: "Departure country could not be verified for distance assessment.",
      };

  if (envSet.has("avoid-long-haul")) {
    if (route.isLongHaulByDistance === true || route.isLongHaulByDistance === null) {
      reasons.push("long-haul");
    }
  }

  // 5. Indicative budget & origin transport cost check
  const transportCost = origin.resolved
    ? travelCostProvider.estimateReturnTransport({
        origin: originCoords,
        destination,
        travelMonths: climateEval.matchedMonths,
        duration: profile.duration,
        currency: profile.budget.currency,
      })
    : {
        status: "unknown" as const,
        returnTransportUsd: null,
        quality: "unknown" as const,
        note: "Return transport cost is unknown without a resolved origin.",
      };

  const budgetContext = evaluateBudgetFit({
    destination,
    profile,
    transportCost,
    originLabel: origin.resolved ? origin.countryName : profile.departureLocation,
    excludeList: reasons,
  });

  return {
    eligible: reasons.length === 0,
    exclusionReasons: reasons,
    matchedMonths: climateEval.matchedMonths,
    excludedMonthsNote: climateEval.excludedNote,
    isDomestic,
    route,
    transportCost,
    budgetContext,
  };
}

function evaluateBudgetFit(params: {
  destination: DestinationRecord;
  profile: DiscoveryProfile;
  transportCost: TravelCostEstimateResult;
  originLabel: string;
  excludeList: ExclusionReasonCode[];
}): DestinationBudgetContext {
  const { destination, profile, transportCost, originLabel, excludeList } = params;
  const { dailyModerateLowUsd, dailyModerateHighUsd, quality } = destination.cost;

  if (profile.budget.flexible) {
    return {
      status: "flexible-budget",
      headline: "Indicative daily spending context",
      detail:
        isUsableQuality(quality) && dailyModerateLowUsd !== null && dailyModerateHighUsd !== null
          ? `Indicative on-location stays, local meals, and city travel run roughly USD ${dailyModerateLowUsd}–${dailyModerateHighUsd} per person/day (excluding return flights or rail).`
          : "On-location daily spending data is currently unverified for this destination.",
      dailyModerateLowUsd,
      dailyModerateHighUsd,
    };
  }

  if (!isUsableQuality(quality) || dailyModerateLowUsd === null) {
    return {
      status: "unknown-cost",
      headline: "Cost estimate unavailable",
      detail:
        "Indicative on-location spending data is not verified here yet, and return transport from your origin is not priced.",
      dailyModerateLowUsd: null,
      dailyModerateHighUsd: null,
    };
  }

  const userBudgetUsd =
    (profile.budget.amount ?? 0) * INDICATIVE_USD_PER_UNIT[profile.budget.currency];
  const durationEst = DURATION_DAYS_ESTIMATES[profile.duration];
  const minOnLocationUsd = dailyModerateLowUsd * durationEst.minDays;
  const typicalMidDailyUsd =
    dailyModerateHighUsd !== null
      ? (dailyModerateLowUsd + dailyModerateHighUsd) / 2
      : dailyModerateLowUsd * 1.35;
  const typicalOnLocationUsd = typicalMidDailyUsd * durationEst.typicalDays;

  if (transportCost.status === "estimated") {
    const minTotalUsd = minOnLocationUsd + transportCost.returnTransportUsd;
    if (minTotalUsd > userBudgetUsd * 1.02) {
      excludeList.push("budget");
    }
    const perDayBudget =
      (userBudgetUsd - transportCost.returnTransportUsd) / durationEst.typicalDays;
    return {
      status: "fits-total-with-transport",
      headline:
        minTotalUsd <= userBudgetUsd
          ? "Estimated total fits within budget"
          : "Exceeds budget once transport is added",
      detail: `Estimated return transport (~USD ${Math.round(transportCost.returnTransportUsd)}) plus indicative daily on-location spending (~USD ${dailyModerateLowUsd}–${dailyModerateHighUsd ?? dailyModerateLowUsd}/day) compared against ~${formatBudgetAmount(profile.budget.amount ?? 0, profile.budget.currency)}.`,
      dailyModerateLowUsd,
      dailyModerateHighUsd: perDayBudget >= dailyModerateLowUsd ? dailyModerateHighUsd : dailyModerateHighUsd,
    };
  }

  // Return transport from origin is unknown: never fabricate it!
  // Still exclude cleanly if verified/indicative minimum on-location spending ALONE exceeds the user's entire budget.
  if (minOnLocationUsd > userBudgetUsd * 1.02) {
    excludeList.push("budget");
    return {
      status: "tight-indicative-daily",
      headline: "Exceeds budget on-location alone",
      detail: `Indicative on-location spending alone starts around USD ${dailyModerateLowUsd}/day before return transport from ${originLabel}.`,
      dailyModerateLowUsd,
      dailyModerateHighUsd,
    };
  }

  const fitsComfortablyDaily = typicalOnLocationUsd <= userBudgetUsd * 0.85;
  return {
    status: fitsComfortablyDaily ? "fits-daily-unknown-transport" : "tight-indicative-daily",
    headline: fitsComfortablyDaily
      ? "Indicative daily spending fits; return flights not priced"
      : "May run tight once return transport is added",
    detail: `Indicative on-location spending is roughly USD ${dailyModerateLowUsd}–${dailyModerateHighUsd ?? dailyModerateLowUsd}/day across ~${durationEst.typicalDays} days; return flights or rail from ${originLabel} are not included in this estimate.`,
    dailyModerateLowUsd,
    dailyModerateHighUsd,
  };
}
