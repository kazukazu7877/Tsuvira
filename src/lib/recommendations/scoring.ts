import { isUsableQuality } from "@/lib/destinations/quality";
import type {
  DestinationRecord,
  MonthlyClimateRecord,
  SourceReference,
} from "@/lib/destinations/types";
import type {
  CompanionOption,
  DiscoveryProfile,
  ExperienceOption,
  MonthOption,
  MotivationOption,
  SurroundingsOption,
  TravelPaceOption,
} from "@/lib/discovery/types";
import {
  DEFAULT_MATCHING_WEIGHTS,
  DURATION_DAYS_ESTIMATES,
  INDICATIVE_USD_PER_UNIT,
  type MatchingWeights,
} from "@/lib/recommendations/config";
import type { ConstraintEvaluationOutcome } from "@/lib/recommendations/constraints";
import type {
  ConfidenceLevel,
  DestinationDataCoverage,
  RankedDestinationRecommendation,
} from "@/lib/recommendations/types";

interface DimensionResult {
  readonly status: "scored" | "unknown";
  readonly score01: number;
}

const ADJACENT_MOTIVATIONS: Readonly<Record<string, readonly string[]>> = {
  unwind: ["nature", "romance"],
  culture: ["art", "food"],
  nature: ["adventure", "unwind"],
  adventure: ["nature"],
  food: ["culture"],
  art: ["culture"],
  romance: ["unwind", "food"],
};

const PROSE_MOTIVATIONS: Readonly<Record<MotivationOption, string>> = {
  unwind: "restorative relaxation",
  culture: "culture and living heritage",
  nature: "nature and landscapes",
  adventure: "active adventure",
  food: "local food and everyday culture",
  art: "art, architecture, and urban life",
  romance: "meaningful time together",
  everything: "varied discovery",
};

const PROSE_SURROUNDINGS: Readonly<Record<SurroundingsOption, string>> = {
  mountains: "mountain landscapes",
  beaches: "coastal beaches",
  islands: "island settings",
  "forests-lakes": "forests and lake country",
  deserts: "arid desert horizons",
  "vibrant-cities": "energetic cities",
  "historic-towns": "historic towns",
  "remote-nature": "untamed remote nature",
};

const PROSE_EXPERIENCES: Readonly<Record<ExperienceOption, string>> = {
  architecture: "heritage architecture",
  "local-food": "local cuisines",
  hiking: "hiking and outdoor trails",
  wildlife: "wildlife viewing",
  "water-activities": "coastal and water time",
  "art-museums": "galleries and museums",
  wellness: "wellness practices",
  "festivals-nightlife": "festivals and evening life",
  "shopping-markets": "local markets and crafts",
  "scenic-drives": "scenic journeys",
};

const PROSE_COMPANIONS: Readonly<Record<CompanionOption, string>> = {
  solo: "a solo traveller",
  partner: "a couple",
  friends: "a group of friends",
  "family-with-children": "a family with children",
  "family-multi-gen": "multiple generations",
  "organised-group": "an organised group",
};

const PROSE_PACES: Readonly<Record<TravelPaceOption, string>> = {
  slow: "slow, unhurried",
  balanced: "balanced",
  "fast-paced": "fast-paced",
  active: "active",
  flexible: "flexible",
};

function joinNaturalList(items: readonly string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function scoreMotivation(
  dest: DestinationRecord,
  profile: DiscoveryProfile
): DimensionResult {
  const motivations = dest.character.motivations;
  if (motivations.length === 0) return { status: "unknown", score01: 0 };

  if (profile.motivation === "everything") {
    const breadth = Math.min(
      1,
      (motivations.length + dest.character.experiences.length) / 8
    );
    return { status: "scored", score01: Math.max(0.55, breadth) };
  }

  const idx = motivations.indexOf(profile.motivation);
  if (idx === 0) return { status: "scored", score01: 1.0 };
  if (idx === 1) return { status: "scored", score01: 0.9 };
  if (idx >= 2) return { status: "scored", score01: 0.78 };

  const adjacent = ADJACENT_MOTIVATIONS[profile.motivation] ?? [];
  if (motivations.some((m) => adjacent.includes(m))) {
    return { status: "scored", score01: 0.35 };
  }

  return { status: "scored", score01: 0.08 };
}

function scoreSurroundings(
  dest: DestinationRecord,
  profile: DiscoveryProfile
): { result: DimensionResult; matched: string[] } {
  const destSurr = dest.character.surroundings;
  if (destSurr.length === 0) {
    return { result: { status: "unknown", score01: 0 }, matched: [] };
  }
  const userSurr = profile.surroundings;
  if (userSurr.length === 0) {
    return { result: { status: "scored", score01: 0.6 }, matched: [] };
  }

  const matched = userSurr.filter((s) => destSurr.includes(s));
  const ratio = matched.length / userSurr.length;
  const score01 =
    matched.length === userSurr.length
      ? 1.0
      : matched.length > 0
        ? 0.55 * ratio + 0.25
        : 0.05;

  return {
    result: { status: "scored", score01 },
    matched: matched.map((m) => PROSE_SURROUNDINGS[m]),
  };
}

function scoreExperiences(
  dest: DestinationRecord,
  profile: DiscoveryProfile
): { result: DimensionResult; matched: string[] } {
  const destExp = dest.character.experiences;
  if (destExp.length === 0) {
    return { result: { status: "unknown", score01: 0 }, matched: [] };
  }
  const userExp = profile.experiences;
  if (userExp.length === 0) {
    return { result: { status: "scored", score01: 0.6 }, matched: [] };
  }

  const matched = userExp.filter((e) => destExp.includes(e));
  const ratio = matched.length / userExp.length;
  const score01 = matched.length > 0 ? 0.2 + 0.8 * ratio : 0.05;

  return {
    result: { status: "scored", score01 },
    matched: matched.map((e) => PROSE_EXPERIENCES[e]),
  };
}

function scoreSingleClimateMonth(record: MonthlyClimateRecord): number {
  if (!isUsableQuality(record.quality) || record.meanHighC === null) return 0.5;
  let score = 0.75;

  if (record.meanHighC >= 16 && record.meanHighC <= 30) {
    score += 0.15;
  } else if (record.meanHighC >= 35 || record.meanHighC < 5) {
    score -= 0.2;
  }

  if (record.rainfallMm !== null) {
    if (record.rainfallMm <= 95) score += 0.1;
    else if (record.rainfallMm >= 220) score -= 0.22;
    else if (record.rainfallMm >= 160) score -= 0.1;
  }

  return Math.max(0.15, Math.min(1.0, score));
}

function pickBestRepresentativeMonth(
  dest: DestinationRecord,
  matchedMonths: readonly MonthOption[]
): MonthlyClimateRecord | null {
  let best: MonthlyClimateRecord | null = null;
  let bestScore = -1;
  for (const month of matchedMonths) {
    const rec = dest.climate.monthly.find((m) => m.month === month);
    if (!rec || !isUsableQuality(rec.quality)) continue;
    const s = scoreSingleClimateMonth(rec);
    if (s > bestScore) {
      bestScore = s;
      best = rec;
    }
  }
  return best;
}

function scoreTravelWindow(
  dest: DestinationRecord,
  profile: DiscoveryProfile,
  matchedMonths: readonly MonthOption[]
): DimensionResult {
  if (!isUsableQuality(dest.climate.quality) || dest.climate.monthly.length === 0) {
    return { status: "unknown", score01: 0 };
  }

  if (matchedMonths.length === 0) {
    return { status: "scored", score01: 0.2 };
  }

  const scores = matchedMonths
    .map((m) => dest.climate.monthly.find((rec) => rec.month === m))
    .filter((rec): rec is MonthlyClimateRecord => Boolean(rec))
    .map(scoreSingleClimateMonth);

  if (scores.length === 0) return { status: "unknown", score01: 0 };

  const meanMatchedScore =
    scores.reduce((sum, val) => sum + val, 0) / scores.length;

  if (!profile.travelWindow.flexible && profile.travelWindow.months.length > 0) {
    const coverageFraction = matchedMonths.length / profile.travelWindow.months.length;
    return {
      status: "scored",
      score01: meanMatchedScore * (0.65 + 0.35 * coverageFraction),
    };
  }

  return { status: "scored", score01: meanMatchedScore };
}

function scoreCompanions(
  dest: DestinationRecord,
  profile: DiscoveryProfile
): DimensionResult {
  const list = dest.character.companionSuitability;
  if (list.length === 0) return { status: "unknown", score01: 0 };
  if (list.includes(profile.companions)) {
    if (
      (profile.companions === "family-with-children" ||
        profile.companions === "family-multi-gen") &&
      dest.environment.familyFacilities.status === "adequate"
    ) {
      return { status: "scored", score01: 0.85 };
    }
    return { status: "scored", score01: 1.0 };
  }
  return { status: "scored", score01: 0.25 };
}

function scoreBudget(
  dest: DestinationRecord,
  profile: DiscoveryProfile,
  constraintOutcome: ConstraintEvaluationOutcome
): DimensionResult {
  if (profile.budget.flexible) {
    return { status: "scored", score01: 0.75 };
  }
  if (!isUsableQuality(dest.cost.quality) || dest.cost.dailyModerateLowUsd === null) {
    return { status: "unknown", score01: 0 };
  }

  const userBudgetUsd =
    (profile.budget.amount ?? 0) * INDICATIVE_USD_PER_UNIT[profile.budget.currency];
  const durationEst = DURATION_DAYS_ESTIMATES[profile.duration];
  const midDaily =
    dest.cost.dailyModerateHighUsd !== null
      ? (dest.cost.dailyModerateLowUsd + dest.cost.dailyModerateHighUsd) / 2
      : dest.cost.dailyModerateLowUsd * 1.3;
  const knownTransportUsd =
    constraintOutcome.transportCost.status === "estimated"
      ? constraintOutcome.transportCost.returnTransportUsd
      : 0;
  const typicalTotalUsd = midDaily * durationEst.typicalDays + knownTransportUsd;

  if (typicalTotalUsd <= userBudgetUsd * 0.85) {
    return { status: "scored", score01: 1.0 };
  }
  if (typicalTotalUsd <= userBudgetUsd) {
    return { status: "scored", score01: 0.78 };
  }
  return { status: "scored", score01: 0.45 };
}

function scoreTravelPace(
  dest: DestinationRecord,
  profile: DiscoveryProfile
): DimensionResult {
  const paces = dest.character.idealPaces;
  if (paces.length === 0) return { status: "unknown", score01: 0 };
  if (profile.travelPace === "flexible" || paces.includes(profile.travelPace)) {
    return { status: "scored", score01: 1.0 };
  }
  return { status: "scored", score01: 0.35 };
}

function buildDataCoverage(
  dest: DestinationRecord,
  activeWeight: number,
  totalWeight: number
): DestinationDataCoverage {
  const unknownFields: string[] = [];

  if (!isUsableQuality(dest.climate.quality)) {
    unknownFields.push("monthly climate averages");
  }
  if (!isUsableQuality(dest.cost.quality)) {
    unknownFields.push("daily on-location spending baseline");
  }
  if (dest.environment.stepFreeAccessibility.status === "unknown") {
    unknownFields.push("step-free accessibility");
  }
  if (dest.identity.elevationMeters.quality === "unknown") {
    unknownFields.push("exact elevation");
  }

  const scoredRatio = totalWeight > 0 ? activeWeight / totalWeight : 0;
  const qualityPenalty = unknownFields.length * 0.05;
  const ratio = Number(Math.max(0.2, Math.min(1, scoredRatio - qualityPenalty)).toFixed(2));

  let confidence: ConfidenceLevel = "high";
  if (ratio < 0.7 || !isUsableQuality(dest.climate.quality) || !isUsableQuality(dest.cost.quality)) {
    confidence = ratio < 0.5 ? "limited" : "moderate";
  }

  const note =
    unknownFields.length > 0
      ? `Some specifics remain unverified here (${joinNaturalList(unknownFields)}).`
      : undefined;

  return { ratio, confidence, unknownFields, note };
}

function buildNaturalReasons(params: {
  dest: DestinationRecord;
  profile: DiscoveryProfile;
  constraintOutcome: ConstraintEvaluationOutcome;
  matchedSurroundings: string[];
  matchedExperiences: string[];
}): { reasons: string[]; caveatNotes: string[] } {
  const { dest, profile, constraintOutcome, matchedSurroundings, matchedExperiences } = params;
  const reasons: string[] = [];
  const caveatNotes: string[] = [];

  const motivationPhrase = PROSE_MOTIVATIONS[profile.motivation];
  const hasDirectMotivation =
    profile.motivation === "everything" ||
    dest.character.motivations.includes(profile.motivation);
  const leadHighlight = dest.highlights[0];

  if (hasDirectMotivation && matchedExperiences.length > 0) {
    reasons.push(
      `Pairs your focus on ${motivationPhrase} with ${joinNaturalList(matchedExperiences)}${leadHighlight ? ` — anchored by ${leadHighlight}` : ""}.`
    );
  } else if (hasDirectMotivation) {
    reasons.push(
      `Closely aligned with ${motivationPhrase}: ${dest.identity.editorialSummary}`
    );
  } else if (matchedExperiences.length > 0) {
    reasons.push(
      `Delivers memorable ${joinNaturalList(matchedExperiences)}${leadHighlight ? `, led by ${leadHighlight}` : ""}.`
    );
  }

  if (matchedSurroundings.length > 0) {
    reasons.push(
      `Fits the setting you envisioned through ${joinNaturalList(matchedSurroundings)}.`
    );
  }

  const bestMonthRec = pickBestRepresentativeMonth(dest, constraintOutcome.matchedMonths);
  if (bestMonthRec && bestMonthRec.meanHighC !== null) {
    const highRounded = Math.round(bestMonthRec.meanHighC);
    const rainText =
      bestMonthRec.rainfallMm !== null
        ? ` and roughly ${Math.round(bestMonthRec.rainfallMm)} mm average rain`
        : "";
    const timingVerb = dest.climate.quality === "verified" ? "averages" : "typically averages";
    reasons.push(
      `${bestMonthRec.month} ${timingVerb} daytime highs around ${highRounded}°C${rainText}, working smoothly with your travel timing.`
    );
  }

  const companionMatched = dest.character.companionSuitability.includes(profile.companions);
  const paceMatched =
    profile.travelPace !== "flexible" &&
    dest.character.idealPaces.includes(profile.travelPace);

  if (paceMatched && companionMatched) {
    reasons.push(
      `Well suited to a ${PROSE_PACES[profile.travelPace]} rhythm for ${PROSE_COMPANIONS[profile.companions]}.`
    );
  } else if (dest.character.crowdProfile.level === "quiet") {
    reasons.push(dest.character.crowdProfile.note);
  }

  if (constraintOutcome.excludedMonthsNote) {
    caveatNotes.push(constraintOutcome.excludedMonthsNote);
  }

  if (
    dest.character.crowdProfile.level === "peak-seasonal-busy" &&
    constraintOutcome.matchedMonths.some((m) =>
      dest.character.crowdProfile.peakMonths.includes(m)
    )
  ) {
    caveatNotes.push(dest.character.crowdProfile.note);
  }

  if (!dest.character.recommendedDurations.includes(profile.duration) && profile.duration !== "flexible") {
    caveatNotes.push(
      `Your chosen timeframe gives plenty of space — this spot can be enjoyed deeply at a slower base or paired with nearby valleys/towns.`
    );
  }

  return {
    reasons: reasons.slice(0, 4),
    caveatNotes,
  };
}

export function scoreEligibleDestination(params: {
  destination: DestinationRecord;
  profile: DiscoveryProfile;
  constraintOutcome: ConstraintEvaluationOutcome;
  sources: Readonly<Record<string, SourceReference>>;
  weights?: MatchingWeights;
}): RankedDestinationRecommendation {
  const {
    destination,
    profile,
    constraintOutcome,
    sources,
    weights = DEFAULT_MATCHING_WEIGHTS,
  } = params;

  const motivationRes = scoreMotivation(destination, profile);
  const surroundingsRes = scoreSurroundings(destination, profile);
  const experiencesRes = scoreExperiences(destination, profile);
  const windowRes = scoreTravelWindow(
    destination,
    profile,
    constraintOutcome.matchedMonths
  );
  const companionsRes = scoreCompanions(destination, profile);
  const budgetRes = scoreBudget(destination, profile, constraintOutcome);
  const paceRes = scoreTravelPace(destination, profile);

  const pairs: Array<[number, DimensionResult]> = [
    [weights.motivation, motivationRes],
    [weights.surroundings, surroundingsRes.result],
    [weights.experiences, experiencesRes.result],
    [weights.travelWindow, windowRes],
    [weights.companions, companionsRes],
    [weights.budget, budgetRes],
    [weights.travelPace, paceRes],
  ];

  const totalPossibleWeight = pairs.reduce((sum, [w]) => sum + w, 0);
  let activeWeight = 0;
  let weightedSum = 0;

  for (const [weight, result] of pairs) {
    if (result.status === "scored") {
      activeWeight += weight;
      weightedSum += weight * result.score01;
    }
  }

  const normalizedScore = activeWeight > 0 ? (weightedSum / activeWeight) * 100 : 0;
  const dataCoverage = buildDataCoverage(destination, activeWeight, totalPossibleWeight);

  // Temper sparse-evidence inflation cleanly without hiding strong verified matches
  const coverageAdjustedRank = normalizedScore * (0.85 + 0.15 * dataCoverage.ratio);
  const internalScore = Number(coverageAdjustedRank.toFixed(4));

  const { reasons, caveatNotes } = buildNaturalReasons({
    dest: destination,
    profile,
    constraintOutcome,
    matchedSurroundings: surroundingsRes.matched,
    matchedExperiences: experiencesRes.matched,
  });

  if (dataCoverage.note) {
    caveatNotes.push(dataCoverage.note);
  }

  const sourceLinks: SourceReference[] = [];
  for (const sid of destination.sourceIds) {
    if (sources[sid]) sourceLinks.push(sources[sid]);
  }

  return {
    rank: 0,
    destination,
    internalScore,
    dataCoverage,
    matchedMonths: constraintOutcome.matchedMonths,
    reasons,
    caveatNotes,
    budgetContext: constraintOutcome.budgetContext,
    routeContext: {
      isDomestic: constraintOutcome.isDomestic,
      distanceKm: constraintOutcome.route.distanceKm,
      transferStatus:
        constraintOutcome.route.transferQuality === "unknown" ? "unknown" : "known",
      note: constraintOutcome.route.note,
    },
    sourceLinks,
  };
}

export function compareRankedRecommendations(
  a: RankedDestinationRecommendation,
  b: RankedDestinationRecommendation
): number {
  if (b.internalScore !== a.internalScore) {
    return b.internalScore - a.internalScore;
  }
  if (b.dataCoverage.ratio !== a.dataCoverage.ratio) {
    return b.dataCoverage.ratio - a.dataCoverage.ratio;
  }
  return a.destination.identity.slug.localeCompare(b.destination.identity.slug, "en");
}
