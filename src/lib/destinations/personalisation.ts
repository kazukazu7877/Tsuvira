import { isUsableQuality } from "@/lib/destinations/quality";
import type {
  DestinationRecord,
  MonthlyClimateRecord,
} from "@/lib/destinations/types";
import {
  DURATION_OPTIONS,
  EXPERIENCE_OPTIONS,
  SURROUNDINGS_OPTIONS,
  TRAVEL_PACE_OPTIONS,
} from "@/lib/discovery/questions";
import { resolveOriginLocation } from "@/lib/discovery/origin-resolver";
import type {
  CompanionOption,
  DiscoveryProfile,
  ExperienceOption,
  MonthOption,
  MotivationOption,
  SurroundingsOption,
  TravelPaceOption,
} from "@/lib/discovery/types";
import { doesMonthSatisfyClimateConstraints } from "@/lib/recommendations/constraints";
import { DURATION_DAYS_ESTIMATES } from "@/lib/recommendations/config";

export interface PersonalisedDestinationView {
  readonly hasProfile: boolean;
  readonly isDomesticToUser: boolean | null;
  readonly alignmentReasons: readonly string[];
  readonly matchingExperiences: readonly {
    readonly id: string;
    readonly label: string;
    readonly relatedHighlight?: string;
  }[];
  readonly seasonalAssessment: {
    readonly headline: string;
    readonly detail: string;
    readonly selectedMonthsData: readonly MonthlyClimateRecord[];
    readonly sourceNote: string;
  };
  readonly paceAndDuration: {
    readonly headline: string;
    readonly detail: string;
  };
  readonly budgetAndPractical: {
    readonly dailyRangeText: string | null;
    readonly transportDisclosure: string;
    readonly originNote: string;
    readonly includes: readonly string[];
    readonly excludes: readonly string[];
  };
  readonly whatToDiscover: readonly string[];
  readonly worthConsidering: readonly string[];
  readonly broughtTogetherSummary: string;
  readonly landscapeSummary: string;
  readonly culturalNotes: readonly string[];
  readonly culinaryNotes: readonly string[];
}

const PROSE_MOTIVATION: Readonly<Record<MotivationOption, string>> = {
  unwind: "restorative relaxation",
  culture: "culture, history, and living heritage",
  nature: "nature and wildlife",
  adventure: "active outdoor adventure",
  food: "authentic local food and daily life",
  art: "art, architecture, and urban life",
  romance: "meaningful time together",
  everything: "varied, open-ended exploration",
};

const PROSE_SURROUNDINGS: Readonly<Record<SurroundingsOption, string>> = {
  mountains: "mountain landscapes",
  beaches: "coastal beaches",
  islands: "island settings",
  "forests-lakes": "forests & lake country",
  deserts: "desert horizons",
  "vibrant-cities": "vibrant cities",
  "historic-towns": "historic towns and villages",
  "remote-nature": "remote natural landscapes",
};

const PROSE_EXPERIENCE: Readonly<Record<ExperienceOption, string>> = {
  architecture: "Architecture & historic landmarks",
  "local-food": "Authentic local cuisine",
  hiking: "Hiking & outdoor trails",
  wildlife: "Wildlife & natural habitats",
  "water-activities": "Swimming & water activities",
  "art-museums": "Art & cultural spaces",
  wellness: "Wellness & restorative retreats",
  "festivals-nightlife": "Festivals & evening life",
  "shopping-markets": "Local markets & craft traditions",
  "scenic-drives": "Scenic drives & memorable routes",
};

const PROSE_COMPANION: Readonly<Record<CompanionOption, string>> = {
  solo: "solo travel",
  partner: "travelling with a partner",
  friends: "travelling with friends",
  "family-with-children": "families travelling with children",
  "family-multi-gen": "multi-generational family trips",
  "organised-group": "organised group travel",
};

const PROSE_PACE: Readonly<Record<TravelPaceOption, string>> = {
  slow: "slow, unhurried",
  balanced: "balanced",
  "fast-paced": "fast-paced",
  active: "active, outdoors-led",
  flexible: "flexible",
};

function extractVerifiedCulturalAndCulinaryNotes(
  record: DestinationRecord
): {
  landscapeSummary: string;
  culturalNotes: readonly string[];
  culinaryNotes: readonly string[];
} {
  const { identity, character, highlights } = record;
  const surroundingsList = character.surroundings
    .map((s) => PROSE_SURROUNDINGS[s])
    .join(", ");
  const elevText =
    identity.elevationMeters.value !== null
      ? ` Seated around ${Math.round(identity.elevationMeters.value)} m elevation in ${identity.regionLabel}.`
      : "";
  const landscapeSummary = `${identity.name} pairs ${surroundingsList || "distinctive regional landscapes"} with a pace shaped by its geography.${elevText} ${character.crowdProfile.note}`;

  const culturalKeywords =
    /temple|shrine|palace|fort|monaster|old town|quarter|heritage|architecture|museum|art|gallery|bazaar|medina|gondola|medieval|cathedral|mosque|historic/i;
  const culinaryKeywords =
    /food|cuisine|spice|market|bazaar|street|tea|coffee|culinary|dining|wine|bakery|rice|noodle|seafood/i;

  const culturalHighlights = highlights.filter((h) => culturalKeywords.test(h));
  const culinaryHighlights = highlights.filter((h) => culinaryKeywords.test(h));

  const culturalNotes =
    culturalHighlights.length > 0
      ? culturalHighlights
      : character.motivations.includes("culture") ||
          character.experiences.includes("architecture") ||
          character.experiences.includes("art-museums")
        ? [`Strong fit for architectural landmarks, heritage precincts, and museums in ${identity.regionLabel}.`]
        : [`Character leans primarily toward landscape and local atmosphere rather than monumental architecture.`];

  const culinaryNotes =
    culinaryHighlights.length > 0
      ? culinaryHighlights
      : character.experiences.includes("local-food") || character.motivations.includes("food")
        ? [`Regional cuisine and everyday markets form an integral part of travelling in ${identity.name}, tailored around your interests.`]
        : [`Everyday dining sits alongside general local neighbourhood fare rather than curated culinary circuits in this summary record.`];

  return { landscapeSummary, culturalNotes, culinaryNotes };
}
function findLabel<T extends string>(
  list: readonly { value: T; label: string }[],
  value: T
): string {
  return list.find((o) => o.value === value)?.label ?? value;
}

/**
 * Computes personalised sections B–I for `/destinations/[slug]` exclusively
 * from the verified `DestinationRecord` and optional user `DiscoveryProfile`.
 * Never fabricates missing prices, visas, or accessibility claims.
 */
export function buildPersonalisedDestinationView(
  record: DestinationRecord,
  profile: DiscoveryProfile | null
): PersonalisedDestinationView {
  const { identity, character, climate, cost, environment, highlights } = record;
  const whatToDiscover = [...highlights];
  const { landscapeSummary, culturalNotes, culinaryNotes } =
    extractVerifiedCulturalAndCulinaryNotes(record);

  if (!profile) {
    return {
      hasProfile: false,
      isDomesticToUser: null,
      alignmentReasons: [
        identity.editorialSummary,
        `Suited to ${character.surroundings.map((s) => findLabel(SURROUNDINGS_OPTIONS, s).toLowerCase()).join(", ")}.`,
      ],
      matchingExperiences: character.experiences.map((exp) => ({
        id: exp,
        label: findLabel(EXPERIENCE_OPTIONS, exp),
      })),
      seasonalAssessment: {
        headline: "Year-round seasonal profile",
        detail: climate.seasonNote,
        selectedMonthsData: climate.monthly.filter((_, idx) =>
          [0, 3, 6, 9].includes(idx)
        ),
        sourceNote: climate.stationName,
      },
      paceAndDuration: {
        headline: "Flexible trip cadence",
        detail: `Commonly suited to ${character.recommendedDurations
          .map((d) => findLabel(DURATION_OPTIONS, d))
          .join(" or ")} at a ${character.idealPaces
          .map((p) => findLabel(TRAVEL_PACE_OPTIONS, p).toLowerCase())
          .join(" or ")} pace.`,
      },
      budgetAndPractical: {
        dailyRangeText:
          isUsableQuality(cost.quality) &&
          cost.dailyModerateLowUsd !== null &&
          cost.dailyModerateHighUsd !== null
            ? `Indicative USD ${cost.dailyModerateLowUsd}–${cost.dailyModerateHighUsd} per person per day`
            : null,
        transportDisclosure:
          "Return airfare or rail from your departure city is not priced here and remains separate from daily on-location spending.",
        originNote:
          "Complete a quick discovery brief to tailor this guide directly to your departure point, dates, and pace.",
        includes: cost.includes,
        excludes: cost.excludes,
      },
      whatToDiscover,
      worthConsidering: [
        environment.steepTerrain.note,
        environment.stepFreeAccessibility.note,
        character.crowdProfile.note,
      ],
      broughtTogetherSummary:
        "This dossier presents verified geographical, seasonal, and practical records without a personal trip brief.",
      landscapeSummary,
      culturalNotes,
      culinaryNotes,
    };
  }

  const origin = resolveOriginLocation(profile.departureLocation);
  const isDomesticToUser = origin.resolved
    ? origin.countryIso === identity.countryIso
    : null;

  // B. Why this destination suits your journey
  const alignmentReasons: string[] = [];
  if (
    profile.motivation === "everything" ||
    character.motivations.includes(profile.motivation)
  ) {
    alignmentReasons.push(
      `Aligns closely with your intention around ${PROSE_MOTIVATION[profile.motivation]}.`
    );
  }

  const matchingSurr = profile.surroundings.filter((s) =>
    character.surroundings.includes(s)
  );
  if (matchingSurr.length > 0) {
    alignmentReasons.push(
      `Offers the ${matchingSurr
        .map((s) => PROSE_SURROUNDINGS[s])
        .join(" and ")} scenery you chose.`
    );
  }

  if (character.companionSuitability.includes(profile.companions)) {
    alignmentReasons.push(
      `Well suited for ${PROSE_COMPANION[profile.companions]}.`
    );
  }

  // C. The experiences that brought you here
  const matchingExperiences = profile.experiences
    .filter((exp) => character.experiences.includes(exp))
    .map((exp, idx) => ({
      id: exp,
      label: PROSE_EXPERIENCE[exp] ?? findLabel(EXPERIENCE_OPTIONS, exp),
      relatedHighlight: highlights[idx],
    }));

  // D. When to visit (tailored to Q02)
  const targetMonths: readonly MonthOption[] =
    !profile.travelWindow.flexible && profile.travelWindow.months.length > 0
      ? profile.travelWindow.months
      : ["January", "April", "July", "October"];

  const selectedMonthsData = climate.monthly.filter((m) =>
    targetMonths.includes(m.month)
  );
  const compliantMonths = selectedMonthsData.filter((m) =>
    doesMonthSatisfyClimateConstraints(m, profile.nonNegotiables.climate)
  );

  let seasonalHeadline = "Seasonal outlook across open dates";
  let seasonalDetail = climate.seasonNote;
  if (!profile.travelWindow.flexible && selectedMonthsData.length > 0) {
    const sample = compliantMonths[0] ?? selectedMonthsData[0];
    const highTxt =
      sample.meanHighC !== null ? `${Math.round(sample.meanHighC)}°C highs` : "mild temperatures";
    const rainTxt =
      sample.rainfallMm !== null
        ? `and roughly ${Math.round(sample.rainfallMm)} mm average rainfall`
        : "";
    const monthsPhrase =
      targetMonths.length === 1
        ? targetMonths[0]
        : `${targetMonths.slice(0, -1).join(", ")} and ${targetMonths[targetMonths.length - 1]}`;
    seasonalHeadline =
      compliantMonths.length === selectedMonthsData.length
        ? `${monthsPhrase} ${targetMonths.length === 1 ? "aligns" : "align"} smoothly with your plans`
        : `${compliantMonths.map((m) => m.month).join(", ") || targetMonths.join(", ")} seasonal breakdown`;
    seasonalDetail = `${sample.month} ${climate.quality === "verified" ? "averages" : "typically averages"} ${highTxt} ${rainTxt} according to ${climate.stationName}.`.trim();
  }

  // E. The journey at your pace (Q03 + Q09)
  const durLabel = findLabel(DURATION_OPTIONS, profile.duration);
  const paceLabel = PROSE_PACE[profile.travelPace] ?? findLabel(TRAVEL_PACE_OPTIONS, profile.travelPace).toLowerCase();
  const fitsDuration =
    profile.duration === "flexible" ||
    character.recommendedDurations.includes(profile.duration);
  const fitsPace =
    profile.travelPace === "flexible" ||
    character.idealPaces.includes(profile.travelPace);

  const paceHeadline = fitsPace
    ? `Comfortable at a ${paceLabel} rhythm`
    : `Balanced base for your ${paceLabel} trip`;
  const paceDetail = fitsDuration
    ? `${durLabel} provides natural room to experience ${identity.name} without rushing between key quarters and surrounding landscapes.`
    : `Across ${durLabel}, ${identity.name} gives generous breathing room—especially well spent when paced slowly or paired with neighbouring regions.`;

  // F. Budget and practical considerations (separates on-location spending from unpriced origin transport)
  const estDays = DURATION_DAYS_ESTIMATES[profile.duration].typicalDays;
  const dailyRangeText =
    isUsableQuality(cost.quality) &&
    cost.dailyModerateLowUsd !== null &&
    cost.dailyModerateHighUsd !== null
      ? `Indicative USD ${cost.dailyModerateLowUsd}–${cost.dailyModerateHighUsd} per person/day (~USD ${cost.dailyModerateLowUsd * estDays}–${cost.dailyModerateHighUsd * estDays} on-location across ~${estDays} days)`
      : null;

  const originLabel = origin.resolved
    ? `${origin.cityLabel}, ${origin.countryName}`
    : profile.departureLocation;
  const transportDisclosure = `Return airfare or rail from ${originLabel} is not integrated or priced in this milestone. On-location figures cover stays, meals, and local transit only, not total door-to-door trip cost.`;

  // H. Things worth considering (honest profile-relevant trade-offs)
  const worthConsidering: string[] = [];
  if (
    environment.steepTerrain.status === "present" ||
    (identity.elevationMeters.value !== null && identity.elevationMeters.value >= 2500)
  ) {
    worthConsidering.push(environment.steepTerrain.note);
  }
  if (environment.stepFreeAccessibility.status === "unknown") {
    worthConsidering.push(
      `Step-free accessibility in ${identity.name}: not uniformly verified across historic quarters (${environment.stepFreeAccessibility.note}).`
    );
  } else if (environment.stepFreeAccessibility.status === "limited") {
    worthConsidering.push(environment.stepFreeAccessibility.note);
  }
  if (
    !profile.travelWindow.flexible &&
    character.crowdProfile.level === "peak-seasonal-busy" &&
    profile.travelWindow.months.some((m) =>
      character.crowdProfile.peakMonths.includes(m)
    )
  ) {
    worthConsidering.push(character.crowdProfile.note);
  } else if (character.crowdProfile.level === "busy") {
    worthConsidering.push(character.crowdProfile.note);
  }
  if (environment.infrastructureReliability.status === "limited") {
    worthConsidering.push(environment.infrastructureReliability.note);
  }

  // I. Brought together
  const broughtTogetherSummary = `Departing from ${originLabel}${
    isDomesticToUser === true
      ? " on a domestic journey"
      : isDomesticToUser === false
        ? " on an international trip"
        : ""
  }, ${identity.name} brings together ${
    matchingSurr.length > 0
      ? matchingSurr.map((s) => PROSE_SURROUNDINGS[s]).join(" and ")
      : "distinctive regional character"
  }${
    matchingExperiences.length > 0
      ? ` with ${matchingExperiences.map((e) => e.label.toLowerCase()).join(", ")}`
      : ""
  } across ${durLabel}.`;

  return {
    hasProfile: true,
    isDomesticToUser,
    alignmentReasons,
    matchingExperiences,
    seasonalAssessment: {
      headline: seasonalHeadline,
      detail: seasonalDetail,
      selectedMonthsData,
      sourceNote: climate.stationName,
    },
    paceAndDuration: {
      headline: paceHeadline,
      detail: paceDetail,
    },
    budgetAndPractical: {
      dailyRangeText,
      transportDisclosure,
      originNote: `Assessed relative to ${originLabel} without fabricating return fares.`,
      includes: cost.includes,
      excludes: cost.excludes,
    },
    whatToDiscover,
    worthConsidering,
    broughtTogetherSummary,
    landscapeSummary,
    culturalNotes,
    culinaryNotes,
  };
}
