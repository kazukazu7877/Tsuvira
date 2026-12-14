import {
  getVerifiedDestinationCatalogue,
  validateCatalogueProvenance,
} from "@/lib/destinations/catalogue";
import type { VerifiedDestinationCatalogue } from "@/lib/destinations/types";
import { resolveOriginLocation } from "@/lib/discovery/origin-resolver";
import type { DiscoveryDraft, DiscoveryProfile } from "@/lib/discovery/types";
import {
  DEFAULT_MATCHING_WEIGHTS,
  DEFAULT_TOP_RECOMMENDATION_LIMIT,
  ROUTE_THRESHOLDS,
  type MatchingWeights,
} from "@/lib/recommendations/config";
import {
  evaluateDestinationConstraints,
  type ExclusionReasonCode,
} from "@/lib/recommendations/constraints";
import {
  createDistanceOnlyRouteFeasibilityProvider,
  defaultUnconfiguredTravelCostProvider,
  type RouteFeasibilityProvider,
  type TravelCostProvider,
} from "@/lib/recommendations/providers";
import {
  compareRankedRecommendations,
  scoreEligibleDestination,
} from "@/lib/recommendations/scoring";
import type {
  RankedDestinationRecommendation,
  RecommendationServiceResponse,
} from "@/lib/recommendations/types";

export const PENDING_PROFILE_STORAGE_KEY = "tsuvira:discovery-profile:v1";
export const PENDING_DRAFT_STORAGE_KEY = "tsuvira:discovery-draft:v1";

export interface RecommendationEngineOptions {
  readonly catalogue?: VerifiedDestinationCatalogue;
  readonly travelCostProvider?: TravelCostProvider;
  readonly routeFeasibilityProvider?: RouteFeasibilityProvider;
  readonly weights?: MatchingWeights;
  readonly topLimit?: number;
  readonly signal?: AbortSignal;
}

const RELAXATION_LABELS: Readonly<Record<ExclusionReasonCode, string>> = {
  "scope-domestic":
    "Domestic travel limited candidates to places inside your departure country.",
  "scope-international":
    "Selecting International only excluded destinations within your departure country.",
  climate:
    "Your selected travel months or weather requirements filtered out destinations outside those conditions.",
  "step-free-accessibility":
    "Step-free mobility requires confirmed accessible infrastructure and excluded places with limited or unverified access.",
  "steep-terrain":
    "Avoiding steep terrain or high altitude excluded mountain passes and hillside old towns.",
  "heavy-crowds":
    "Avoiding busy crowds ruled out destinations during their peak visitor seasons.",
  "long-haul":
    "Avoiding long-haul travel ruled out distant regions based on approximate distance.",
  "family-facilities":
    "Requiring family-friendly facilities excluded high-altitude or remote destinations.",
  infrastructure:
    "Requiring steady tourist infrastructure excluded remote mountain regions.",
  budget:
    "Your stated budget excluded destinations where even basic on-location costs would run higher.",
};

export async function requestDestinationRecommendations(
  profile: DiscoveryProfile,
  options?: RecommendationEngineOptions
): Promise<RecommendationServiceResponse> {
  if (options?.signal?.aborted) {
    throw new DOMException("Preference update was cancelled.", "AbortError");
  }

  const topLimit = options?.topLimit ?? DEFAULT_TOP_RECOMMENDATION_LIMIT;
  const catalogue = getVerifiedDestinationCatalogue(options?.catalogue);
  const travelCostProvider =
    options?.travelCostProvider ?? defaultUnconfiguredTravelCostProvider;
  const routeFeasibilityProvider =
    options?.routeFeasibilityProvider ??
    createDistanceOnlyRouteFeasibilityProvider(ROUTE_THRESHOLDS.longHaulDistanceKm);
  const weights = options?.weights ?? DEFAULT_MATCHING_WEIGHTS;

  const origin = resolveOriginLocation(profile.departureLocation);

  if (catalogue.destinations.length === 0) {
    return {
      profile,
      status: "catalog-unconfigured",
      topLimit,
      origin,
      totalEvaluatedCount: 0,
      eligibleCount: 0,
      excludedCount: 0,
      destinations: [],
      limitations: [
        "No verified destinations are currently loaded in this environment.",
      ],
      suggestedRelaxations: [],
      message:
        "No destinations are available to evaluate yet.",
    };
  }

  // Provenance integrity gate: exclude records missing valid source links from posing as verified
  const provenanceIssues = validateCatalogueProvenance(catalogue);
  const invalidSlugs = new Set(provenanceIssues.map((i) => i.destinationSlug));
  const validRecords = catalogue.destinations.filter(
    (d) => !invalidSlugs.has(d.identity.slug)
  );

  if (
    !origin.resolved &&
    profile.nonNegotiables.destinationScope !== null
  ) {
    return {
      profile,
      status: "origin-unresolved",
      topLimit,
      origin,
      totalEvaluatedCount: validRecords.length,
      eligibleCount: 0,
      excludedCount: validRecords.length,
      destinations: [],
      limitations: [origin.message],
      suggestedRelaxations: [
        "Return to your starting point and specify both city and country (for example, Mumbai, India or London, UK).",
      ],
      message: origin.message,
    };
  }

  const exclusionCounts = new Map<ExclusionReasonCode, number>();
  const scoredCandidates: RankedDestinationRecommendation[] = [];

  for (const destination of validRecords) {
    const constraintOutcome = evaluateDestinationConstraints({
      destination,
      profile,
      origin,
      travelCostProvider,
      routeFeasibilityProvider,
    });

    if (!constraintOutcome.eligible) {
      for (const reason of constraintOutcome.exclusionReasons) {
        exclusionCounts.set(reason, (exclusionCounts.get(reason) ?? 0) + 1);
      }
      continue;
    }

    const scored = scoreEligibleDestination({
      destination,
      profile,
      constraintOutcome,
      sources: catalogue.sources,
      weights,
    });
    scoredCandidates.push(scored);
  }

  scoredCandidates.sort(compareRankedRecommendations);
  const rankedTop = scoredCandidates
    .slice(0, topLimit)
    .map((item, idx) => ({ ...item, rank: idx + 1 }));

  const limitations: string[] = [];
  if (
    !profile.budget.flexible &&
    rankedTop.some((r) => r.budgetContext.status !== "fits-total-with-transport")
  ) {
    limitations.push(
      "Live flights and rail fares from your departure point are not yet integrated, so budget checks compare indicative daily on-location spending only."
    );
  }
  if (rankedTop.some((r) => r.routeContext.transferStatus === "unknown")) {
    limitations.push(
      "Flight connection and transfer counts are not yet integrated; regional distance notes are based on straight-line distance only."
    );
  }

  const suggestedRelaxations: string[] = [];
  if (rankedTop.length < topLimit) {
    const sortedExclusions = [...exclusionCounts.entries()].sort(
      (a, b) => b[1] - a[1]
    );
    for (const [code] of sortedExclusions.slice(0, 3)) {
      suggestedRelaxations.push(RELAXATION_LABELS[code]);
    }
  }

  const excludedCount = validRecords.length - scoredCandidates.length;

  if (rankedTop.length === 0) {
    return {
      profile,
      status: "no-exact-matches",
      topLimit,
      origin,
      totalEvaluatedCount: validRecords.length,
      eligibleCount: 0,
      excludedCount,
      destinations: [],
      limitations,
      suggestedRelaxations,
      message:
        "No destinations in our current verified collection meet every non-negotiable condition together.",
    };
  }

  return {
    profile,
    status: "matched",
    topLimit,
    origin,
    totalEvaluatedCount: validRecords.length,
    eligibleCount: scoredCandidates.length,
    excludedCount,
    destinations: rankedTop,
    limitations,
    suggestedRelaxations,
    message:
      rankedTop.length === 1
        ? "One curated destination aligned cleanly with every condition."
        : `${rankedTop.length} curated destinations selected to fit your preferences and practical conditions.`,
  };
}

export function savePendingDiscoveryProfile(
  profile: DiscoveryProfile
): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.sessionStorage.setItem(
      PENDING_PROFILE_STORAGE_KEY,
      JSON.stringify(profile)
    );
    return true;
  } catch {
    return false;
  }
}

export function readPendingDiscoveryProfile(): DiscoveryProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(PENDING_PROFILE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DiscoveryProfile>;
    if (
      !parsed ||
      typeof parsed.departureLocation !== "string" ||
      !parsed.travelWindow ||
      !parsed.duration ||
      !parsed.budget ||
      !parsed.companions ||
      !parsed.motivation ||
      !Array.isArray(parsed.surroundings) ||
      !Array.isArray(parsed.experiences) ||
      !parsed.travelPace ||
      !parsed.nonNegotiables
    ) {
      return null;
    }
    return parsed as DiscoveryProfile;
  } catch {
    return null;
  }
}

export function clearPendingDiscoveryProfile(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(PENDING_PROFILE_STORAGE_KEY);
  } catch {
    // Ignore storage restriction errors
  }
}

export function discoveryProfileToDraft(profile: DiscoveryProfile): DiscoveryDraft {
  return {
    departureLocation: profile.departureLocation,
    travelWindow: {
      months: [...profile.travelWindow.months],
      flexible: profile.travelWindow.flexible,
    },
    duration: profile.duration,
    budget: {
      amount: profile.budget.amount,
      currency: profile.budget.currency,
      flexible: profile.budget.flexible,
    },
    companions: profile.companions,
    motivation: profile.motivation,
    surroundings: [...profile.surroundings],
    experiences: [...profile.experiences],
    travelPace: profile.travelPace,
    nonNegotiables: {
      destinationScope: profile.nonNegotiables.destinationScope,
      climate: [...profile.nonNegotiables.climate],
      environment: [...profile.nonNegotiables.environment],
    },
  };
}

export function saveDiscoveryDraft(draft: DiscoveryDraft): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.sessionStorage.setItem(
      PENDING_DRAFT_STORAGE_KEY,
      JSON.stringify(draft)
    );
    return true;
  } catch {
    return false;
  }
}

export function readDiscoveryDraft(): DiscoveryDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(PENDING_DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DiscoveryDraft>;
    if (
      !parsed ||
      typeof parsed.departureLocation !== "string" ||
      !parsed.travelWindow ||
      !parsed.budget ||
      !Array.isArray(parsed.surroundings) ||
      !Array.isArray(parsed.experiences) ||
      !parsed.nonNegotiables
    ) {
      return null;
    }
    return parsed as DiscoveryDraft;
  } catch {
    return null;
  }
}

export function clearDiscoveryDraft(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(PENDING_DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage restriction errors
  }
}

let discoverySessionVersion = 0;
const discoverySessionListeners = new Set<() => void>();

/**
 * Signals `/discover` to start a fresh questionnaire instance when navigating from
 * "Start a new discovery" while React <Activity> preserves route mounts.
 */
export function triggerDiscoveryReset(): void {
  clearDiscoveryDraft();
  discoverySessionVersion += 1;
  for (const listener of discoverySessionListeners) {
    listener();
  }
}

export function subscribeDiscoverySession(onStoreChange: () => void): () => void {
  discoverySessionListeners.add(onStoreChange);
  return () => {
    discoverySessionListeners.delete(onStoreChange);
  };
}

export function getDiscoverySessionSnapshot(): number {
  return discoverySessionVersion;
}
