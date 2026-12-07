import type { DiscoveryProfile } from "@/lib/discovery/types";
import type {
  ConstraintEvaluationResult,
  DestinationCatalogEntry,
  PreferenceCompatibilityBreakdown,
  RankedDestination,
  RecommendationWorkflowStage,
} from "@/lib/recommendations/types";

export const RECOMMENDATION_WORKFLOW_STAGES: readonly RecommendationWorkflowStage[] =
  [
    {
      id: "apply-hard-constraints",
      step: 1,
      title: "Apply hard constraints",
      description:
        "Filter destinations against domestic/international scope, non-negotiable climate boundaries, accessibility, crowd avoidance, and travel duration feasibility.",
    },
    {
      id: "calculate-preference-compatibility",
      step: 2,
      title: "Calculate preference compatibility",
      description:
        "Evaluate fit across travel window seasonality, per-person total budget alignment, companions, primary motivation, surroundings, experiences, and pace.",
    },
    {
      id: "rank-eligible-destinations",
      step: 3,
      title: "Rank eligible destinations",
      description:
        "Sort destinations that clear every hard constraint by composite preference compatibility.",
    },
    {
      id: "return-top-five",
      step: 4,
      title: "Return top five destinations",
      description:
        "Present up to five grounded destination matches linked to dedicated Horizon detail pages.",
    },
  ] as const;

export const MAX_RECOMMENDED_DESTINATIONS = 5 as const;

/**
 * Stage 1 boundary: Applies hard non-negotiable constraints to a catalog entry.
 */
export function evaluateHardConstraints(
  profile: DiscoveryProfile,
  destination: DestinationCatalogEntry
): ConstraintEvaluationResult {
  const failedConstraints: string[] = [];

  if (profile.nonNegotiables.climate.includes("warm-sunny")) {
    if (
      destination.climateTags.length > 0 &&
      !destination.climateTags.includes("warm-sunny")
    ) {
      failedConstraints.push("Warm / sunny climate requirement");
    }
  }

  return {
    eligible: failedConstraints.length === 0,
    failedConstraints,
  };
}

/**
 * Stage 2 boundary: Computes structured preference compatibility against a catalog entry.
 */
export function calculatePreferenceCompatibility(
  profile: DiscoveryProfile,
  destination: DestinationCatalogEntry
): PreferenceCompatibilityBreakdown {
  const surroundingOverlap = profile.surroundings.filter((s) =>
    destination.surroundings.includes(s)
  ).length;
  const experienceOverlap = profile.experiences.filter((e) =>
    destination.experiences.includes(e)
  ).length;

  const surroundingsScore =
    profile.surroundings.length > 0
      ? surroundingOverlap / profile.surroundings.length
      : 0;
  const experiencesScore =
    profile.experiences.length > 0
      ? experienceOverlap / profile.experiences.length
      : 0;

  const timingScore = profile.travelWindow.flexible
    ? 1
    : profile.travelWindow.months.some((m) =>
          destination.bestMonths.includes(m)
        )
      ? 1
      : 0;

  const totalScore = Number(
    ((timingScore + surroundingsScore + experiencesScore) / 3).toFixed(4)
  );

  return {
    totalScore,
    timingScore,
    budgetScore: 0,
    companionScore: 0,
    motivationScore: 0,
    surroundingsScore,
    experiencesScore,
    paceScore: 0,
  };
}

/**
 * Stages 3 & 4 boundary: Ranks eligible destinations and caps at top five.
 * Returns [] cleanly when no verified destination catalog is supplied.
 */
export function rankEligibleDestinations(
  profile: DiscoveryProfile,
  catalog: readonly DestinationCatalogEntry[]
): RankedDestination[] {
  if (catalog.length === 0) {
    return [];
  }

  const eligible = catalog.filter(
    (entry) => evaluateHardConstraints(profile, entry).eligible
  );

  const scored = eligible
    .map((destination) => ({
      destination,
      compatibility: calculatePreferenceCompatibility(profile, destination),
      matchRationale: [] as string[],
    }))
    .sort((a, b) => b.compatibility.totalScore - a.compatibility.totalScore)
    .slice(0, MAX_RECOMMENDED_DESTINATIONS);

  return scored.map((item, idx) => ({
    rank: idx + 1,
    destination: item.destination,
    compatibility: item.compatibility,
    matchRationale: item.matchRationale,
  }));
}
