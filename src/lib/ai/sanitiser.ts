import { getDestinationBySlug, getDestinationSources } from "@/lib/destinations/catalogue";
import type { DestinationRecord, VerifiedDestinationCatalogue } from "@/lib/destinations/types";
import type { DiscoveryProfile } from "@/lib/discovery/types";
import type { RankedDestinationRecommendation } from "@/lib/recommendations/types";

/**
 * Strips departure city/country details and timestamps before building AI context
 * so personal origin strings are not transmitted unnecessarily to the LLM provider.
 */
export interface MinimisedProfileForAi {
  readonly travelMonths: readonly string[];
  readonly travelWindowFlexible: boolean;
  readonly duration: string;
  readonly budgetSummary: string;
  readonly companions: string;
  readonly motivation: string;
  readonly surroundings: readonly string[];
  readonly experiences: readonly string[];
  readonly travelPace: string;
  readonly nonNegotiableClimate: readonly string[];
  readonly nonNegotiableEnvironment: readonly string[];
}

export function minimiseProfileForAi(
  profile: DiscoveryProfile
): MinimisedProfileForAi {
  return {
    travelMonths: profile.travelWindow.flexible ? [] : [...profile.travelWindow.months],
    travelWindowFlexible: profile.travelWindow.flexible,
    duration: profile.duration,
    budgetSummary: profile.budget.flexible
      ? "flexible"
      : `${profile.budget.currency} ${profile.budget.amount ?? 0} per person total (excluding shopping)`,
    companions: profile.companions,
    motivation: profile.motivation,
    surroundings: [...profile.surroundings],
    experiences: [...profile.experiences],
    travelPace: profile.travelPace,
    nonNegotiableClimate: [...profile.nonNegotiables.climate],
    nonNegotiableEnvironment: [...profile.nonNegotiables.environment],
  };
}

export interface GroundedDestinationForAi {
  readonly id: string;
  readonly name: string;
  readonly region: string;
  readonly country: string;
  readonly summary: string;
  readonly motivations: readonly string[];
  readonly surroundings: readonly string[];
  readonly experiences: readonly string[];
  readonly idealPaces: readonly string[];
  readonly recommendedDurations: readonly string[];
  readonly companionSuitability: readonly string[];
  readonly crowdNote: string;
  readonly crowdLevel: string;
  readonly peakMonths: readonly string[];
  readonly highlights: readonly string[];
  readonly relevantMonthsClimate: readonly {
    readonly month: string;
    readonly meanHighC: number | null;
    readonly meanLowC: number | null;
    readonly rainfallMm: number | null;
    readonly quality: string;
  }[];
  readonly elevationMeters: number | string;
  readonly dailyOnLocationUsdBand: string;
  readonly costExcludes: readonly string[];
  readonly stepFreeAccessibility: string;
  readonly steepTerrain: string;
  readonly familyFacilities: string;
  readonly infrastructureReliability: string;
  readonly sources: readonly string[];
}

/**
 * Resolves destination IDs exclusively from the server's verified catalogue
 * rather than trusting client-supplied destination facts.
 */
export function resolveGroundedDestinations(
  destinationIds: readonly string[],
  profile: DiscoveryProfile,
  customCatalogue?: VerifiedDestinationCatalogue
): DestinationRecord[] {
  const uniqueIds = [...new Set(destinationIds)];
  const records: DestinationRecord[] = [];
  for (const id of uniqueIds) {
    const rec = getDestinationBySlug(id, customCatalogue);
    if (rec) {
      records.push(rec);
    }
  }
  return records;
}

export function buildGroundedDestinationContext(
  records: readonly DestinationRecord[],
  profile: DiscoveryProfile,
  customCatalogue?: VerifiedDestinationCatalogue
): GroundedDestinationForAi[] {
  const targetMonths =
    !profile.travelWindow.flexible && profile.travelWindow.months.length > 0
      ? new Set(profile.travelWindow.months)
      : new Set(["January", "April", "July", "October"]);

  return records.map((record) => {
    const climateSlice = record.climate.monthly
      .filter((m) => targetMonths.has(m.month))
      .map((m) => ({
        month: m.month,
        meanHighC: m.meanHighC,
        meanLowC: m.meanLowC,
        rainfallMm: m.rainfallMm,
        quality: m.quality,
      }));

    const costBand =
      record.cost.quality === "unknown" ||
      record.cost.dailyModerateLowUsd === null ||
      record.cost.dailyModerateHighUsd === null
        ? "unknown"
        : `indicative USD ${record.cost.dailyModerateLowUsd}-${record.cost.dailyModerateHighUsd}/day (excludes return transport from origin)`;

    const sources = getDestinationSources(record, customCatalogue).map(
      (s) => `${s.title} (${s.publisher})`
    );

    return {
      id: record.identity.slug,
      name: record.identity.name,
      region: record.identity.regionLabel,
      country: record.identity.country,
      summary: record.identity.editorialSummary,
      motivations: record.character.motivations,
      surroundings: record.character.surroundings,
      experiences: record.character.experiences,
      idealPaces: record.character.idealPaces,
      recommendedDurations: record.character.recommendedDurations,
      companionSuitability: record.character.companionSuitability,
      crowdLevel: record.character.crowdProfile.level,
      crowdNote: record.character.crowdProfile.note,
      peakMonths: record.character.crowdProfile.peakMonths,
      highlights: record.highlights,
      relevantMonthsClimate: climateSlice,
      elevationMeters: record.identity.elevationMeters.value ?? "unknown",
      dailyOnLocationUsdBand: costBand,
      costExcludes: record.cost.excludes,
      stepFreeAccessibility: `${record.environment.stepFreeAccessibility.status}: ${record.environment.stepFreeAccessibility.note}`,
      steepTerrain: `${record.environment.steepTerrain.status}: ${record.environment.steepTerrain.note}`,
      familyFacilities: `${record.environment.familyFacilities.status}: ${record.environment.familyFacilities.note}`,
      infrastructureReliability: `${record.environment.infrastructureReliability.status}: ${record.environment.infrastructureReliability.note}`,
      sources,
    };
  });
}

const UNSUPPORTED_LIVE_PATTERNS: readonly RegExp[] = [
  /\b(visa[- ]?free|visa is required|e-?visa applies|visa on arrival)\b/i,
  /\b(live flight|flight ticket[s]? cost|round[- ]?trip airfare costs|book now|seats remaining|rooms left)\b/i,
  /\b(weather forecast today|this week's forecast|currently raining|real-time weather)\b/i,
  /\b\d{1,3}%\s*(match|compatibility|score)\b/i,
  /\bday\s*1\b[\s\S]*\bday\s*2\b/i,
  /\b(day-by-day itinerary|hourly schedule|morning\s*:\s*.*afternoon\s*:)\b/i,
];

export function containsUnsupportedClaim(text: string): boolean {
  return UNSUPPORTED_LIVE_PATTERNS.some((pattern) => pattern.test(text));
}

export function buildDeterministicFallbackExplanation(
  recommendation: RankedDestinationRecommendation
) {
  const { destination, reasons, caveatNotes, budgetContext } = recommendation;
  return {
    destinationId: destination.identity.slug,
    personalSummary: destination.identity.editorialSummary,
    preferenceFit:
      reasons.slice(0, 2).join(" ") ||
      `${destination.identity.name} aligns with your selected preferences.`,
    tradeOffOrLimit:
      caveatNotes[0] ?? budgetContext.detail,
    sourceMode: "deterministic-fallback" as const,
  };
}
