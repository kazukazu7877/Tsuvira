import assert from "node:assert/strict";
import fs from "node:fs";
import module from "node:module";
import path from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";

const workspaceRoot = process.cwd();

module.registerHooks({
  resolve(specifier, context, nextResolve) {
    let target = specifier;
    if (target.startsWith("@/")) {
      target = path.join(workspaceRoot, "src", target.slice(2));
    } else if (
      (target.startsWith("./") || target.startsWith("../")) &&
      context.parentURL
    ) {
      const parentDir = path.dirname(new URL(context.parentURL).pathname);
      const cleanParent =
        process.platform === "win32" && parentDir.startsWith("/")
          ? parentDir.slice(1)
          : parentDir;
      target = path.resolve(cleanParent, target);
    } else {
      return nextResolve(specifier, context);
    }

    const candidates = [
      target,
      `${target}.ts`,
      `${target}.tsx`,
      path.join(target, "index.ts"),
    ];
    for (const candidate of candidates) {
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        return {
          shortCircuit: true,
          url: pathToFileURL(candidate).href,
        };
      }
    }
    return nextResolve(specifier, context);
  },
});

const config = await import("@/lib/discovery/questionnaire-config");
const questions = await import("@/lib/discovery/questions");
const validation = await import("@/lib/discovery/validation");
const originResolver = await import("@/lib/discovery/origin-resolver");
const destCatalogue = await import("@/lib/destinations/catalogue");
const destImages = await import("@/data/destinations/images");
const horizonTheme = await import("@/lib/destinations/horizon-theme");
const personalisation = await import("@/lib/destinations/personalisation");
const recConfig = await import("@/lib/recommendations/config");
const recService = await import("@/lib/recommendations/service");

function makeProfile(overrides = {}) {
  const base = {
    departureLocation: "Mumbai, India",
    departureCountryIso: "IN",
    departureCountryName: "India",
    travelWindow: { months: ["November"], flexible: false },
    duration: "7-10-days",
    budget: {
      amount: 2500,
      currency: "USD",
      flexible: false,
      scope: "per-person-total-excluding-shopping",
    },
    companions: "partner",
    motivation: "culture",
    surroundings: ["historic-towns"],
    experiences: ["architecture", "local-food"],
    travelPace: "balanced",
    nonNegotiables: {
      destinationScope: null,
      climate: [],
      environment: [],
    },
    submittedAt: "2026-12-08T00:00:00.000Z",
  };

  return {
    ...base,
    ...overrides,
    budget: { ...base.budget, ...(overrides.budget ?? {}) },
    travelWindow: { ...base.travelWindow, ...(overrides.travelWindow ?? {}) },
    nonNegotiables: {
      ...base.nonNegotiables,
      ...(overrides.nonNegotiables ?? {}),
    },
  };
}

function makeFixtureDestination(overrides = {}) {
  const baseSourceId = "fixture-src";
  const slug = overrides.slug ?? "sample-haven";
  const record = {
    id: slug,
    identity: {
      slug,
      name: overrides.name ?? "Sample Haven",
      country: overrides.country ?? "Sampleland",
      countryIso: overrides.countryIso ?? "PT",
      regionLabel: overrides.regionLabel ?? "Coast, Sampleland",
      macroRegion: "europe",
      coordinates: overrides.coordinates ?? { lat: 38.7, lon: -9.1 },
      elevationMeters: {
        value: overrides.elevation ?? 40,
        quality: "verified",
        sourceIds: [baseSourceId],
      },
      localCurrencyCode: "EUR",
      editorialSummary: "Calm coastal town with verified test attributes.",
    },
    character: {
      motivations: overrides.motivations ?? ["culture", "food"],
      surroundings: overrides.surroundings ?? ["historic-towns", "beaches"],
      experiences: overrides.experiences ?? ["architecture", "local-food"],
      idealPaces: overrides.idealPaces ?? ["balanced", "slow"],
      recommendedDurations: ["4-6-days", "7-10-days"],
      companionSuitability: overrides.companionSuitability ?? ["partner", "solo"],
      crowdProfile: {
        level: overrides.crowdLevel ?? "quiet",
        peakMonths: overrides.peakMonths ?? [],
        quality: "verified",
        note: "Calm year-round.",
        sourceIds: [baseSourceId],
      },
      sourceIds: [baseSourceId],
    },
    climate: {
      stationName: "Fixture WMO Station",
      quality: overrides.climateQuality ?? "verified",
      monthly: config.MONTH_OPTIONS.map((month) => ({
        month,
        meanHighC: overrides.meanHighC ?? 22,
        meanLowC: overrides.meanLowC ?? 14,
        rainfallMm: overrides.rainfallMm ?? 35,
        rainDays: overrides.rainDays ?? 5,
        quality: overrides.climateQuality ?? "verified",
        sourceIds: [baseSourceId],
      })),
      seasonNote: "Verified fixture monthly normals.",
      sourceIds: [baseSourceId],
    },
    cost: {
      dailyModerateLowUsd:
        overrides.dailyLowUsd !== undefined ? overrides.dailyLowUsd : 90,
      dailyModerateHighUsd:
        overrides.dailyHighUsd !== undefined ? overrides.dailyHighUsd : 150,
      quality: overrides.costQuality ?? "indicative",
      basis: "Fixture on-location planning baseline.",
      includes: ["Mid-range stay", "Meals"],
      excludes: ["Return transport"],
      sourceIds: [baseSourceId],
    },
    environment: {
      stepFreeAccessibility: {
        status: overrides.stepFreeStatus ?? "strong",
        quality: overrides.stepFreeQuality ?? "verified",
        note: "Step-free central promenades.",
        sourceIds: [baseSourceId],
      },
      steepTerrain: {
        status: overrides.steepStatus ?? "minimal",
        quality: overrides.steepQuality ?? "verified",
        note: "Mostly flat terrain.",
        sourceIds: [baseSourceId],
      },
      familyFacilities: {
        status: overrides.familyStatus ?? "strong",
        quality: "verified",
        note: "Established parks and transit.",
        sourceIds: [baseSourceId],
      },
      infrastructureReliability: {
        status: overrides.infraStatus ?? "high",
        quality: "verified",
        note: "Dependable rail and municipal services.",
        sourceIds: [baseSourceId],
      },
    },
    highlights: ["Cobblestone waterfront walks", "Local market mornings"],
    sourceIds:
      overrides.sourceIds !== undefined ? overrides.sourceIds : [baseSourceId],
  };

  return {
    record,
    source: {
      id: baseSourceId,
      title: "Fixture Source",
      publisher: "Test Authority",
      url: "https://example.org/verified-fixture",
      accessedAt: "2026-12-08",
      category: "geography",
    },
  };
}

// --- A. Finalised Q01–Q10 Questionnaire Specifications & Validation ---

test("all 10 headings and option sets match finalised specification", () => {
  assert.equal(questions.DISCOVERY_QUESTIONS.length, 10);
  assert.deepEqual(
    questions.DISCOVERY_QUESTIONS.map((q) => q.heading),
    [
      "Where will your journey begin?",
      "When are you hoping to travel?",
      "How much time can you set aside for this trip?",
      "What is your approximate total budget per person?",
      "Who will be joining you on this journey?",
      "What do you most want from this journey?",
      "Which kind of surroundings appeal to you most?",
      "Which experiences would make this trip truly memorable?",
      "What pace feels right for your ideal holiday?",
      "Are there any conditions or preferences we absolutely must consider?",
    ]
  );

  assert.equal(config.MONTH_OPTIONS.length, 12);
  assert.deepEqual(
    questions.DURATION_OPTIONS.map((o) => o.label),
    ["2–3 days", "4–6 days", "7–10 days", "11–14 days", "15+ days", "Flexible / not decided"]
  );
  assert.deepEqual(
    questions.COMPANION_OPTIONS.map((o) => o.label),
    ["Solo", "Partner", "Friends", "Family with children", "Family / multiple generations", "Organised group"]
  );
  assert.equal(questions.MOTIVATION_OPTIONS.length, 8);
  assert.equal(questions.SURROUNDINGS_OPTIONS.length, 8);
  assert.equal(questions.EXPERIENCE_OPTIONS.length, 10);
  assert.equal(questions.TRAVEL_PACE_OPTIONS.length, 5);
  assert.equal(questions.DESTINATION_SCOPE_OPTIONS.length, 2);
  assert.equal(questions.CLIMATE_CONSTRAINT_OPTIONS.length, 6);
  assert.equal(questions.ENVIRONMENT_CONSTRAINT_OPTIONS.length, 7);
});

test("Q01 and Q04 validation enforces resolvable origin country and positive budget or flexible", () => {
  const draft = structuredClone(config.INITIAL_DISCOVERY_DRAFT);
  assert.equal(validation.validateQuestionStep("starting-point", draft).valid, false);
  draft.departureLocation = "   ";
  assert.equal(validation.validateQuestionStep("starting-point", draft).valid, false);
  draft.departureLocation = "London";
  assert.equal(validation.validateQuestionStep("starting-point", draft).valid, false);
  draft.departureLocation = "Los Angeles, CA";
  assert.equal(validation.validateQuestionStep("starting-point", draft).valid, false);
  draft.departureLocation = "Mumbai, India";
  assert.equal(validation.validateQuestionStep("starting-point", draft).valid, true);

  assert.equal(validation.validateQuestionStep("budget", draft).valid, false);
  draft.budget = { amount: 0, currency: "USD", flexible: false };
  assert.equal(validation.validateQuestionStep("budget", draft).valid, false);
  draft.budget = { amount: 2400, currency: "EUR", flexible: false };
  assert.equal(validation.validateQuestionStep("budget", draft).valid, true);
  draft.budget = { amount: null, currency: "USD", flexible: true };
  assert.equal(validation.validateQuestionStep("budget", draft).valid, true);
});

test("Q02 Flexible mutual exclusion, Q07 max 2, Q08 max 3, Q10 mutual exclusion & forward jump protection", () => {
  let windowState = config.toggleTravelMonth(
    config.INITIAL_DISCOVERY_DRAFT.travelWindow,
    "March"
  );
  windowState = config.toggleTravelWindowFlexible(windowState);
  assert.deepEqual(windowState, { months: [], flexible: true });
  windowState = config.toggleTravelMonth(windowState, "November");
  assert.deepEqual(windowState, { months: ["November"], flexible: false });

  let surr = config.toggleSurroundingSelection([], "mountains");
  surr = config.toggleSurroundingSelection(surr.next, "forests-lakes");
  assert.equal(config.toggleSurroundingSelection(surr.next, "islands").limitReached, true);

  let exp = config.toggleExperienceSelection([], "hiking");
  exp = config.toggleExperienceSelection(exp.next, "wildlife");
  exp = config.toggleExperienceSelection(exp.next, "scenic-drives");
  assert.equal(config.toggleExperienceSelection(exp.next, "local-food").limitReached, true);

  let scope = config.toggleDestinationScopeConstraint(null, "domestic-only");
  scope = config.toggleDestinationScopeConstraint(scope, "international-only");
  assert.equal(scope, "international-only");

  const draft = structuredClone(config.INITIAL_DISCOVERY_DRAFT);
  assert.equal(validation.canNavigateToStep(1, draft), false);
  draft.departureLocation = "Bengaluru, India";
  assert.equal(validation.canNavigateToStep(1, draft), true);
  assert.equal(validation.canNavigateToStep(2, draft), false);
});

// --- B. Verified Catalogue Integrity & Origin Resolution Tests ---

test("1. curated catalogue provenance integrity & 12-month climate completeness pass with zero missing sources", () => {
  const catalogue = destCatalogue.getVerifiedDestinationCatalogue();
  assert.ok(catalogue.destinations.length >= 20);
  const issues = destCatalogue.validateCatalogueProvenance(catalogue);
  assert.deepEqual(issues, []);

  for (const dest of catalogue.destinations) {
    assert.equal(dest.climate.monthly.length, 12);
    for (const month of dest.climate.monthly) {
      assert.notEqual(month.meanHighC, null, `${dest.identity.slug} ${month.month} high`);
      assert.notEqual(month.meanLowC, null, `${dest.identity.slug} ${month.month} low`);
      assert.notEqual(month.rainfallMm, null, `${dest.identity.slug} ${month.month} rain`);
    }
  }
});

test("2. origin resolver determines country ISO cleanly and avoids state-code confusion", () => {
  const india = originResolver.resolveOriginLocation("Mumbai, India");
  assert.equal(india.resolved, true);
  if (india.resolved) assert.equal(india.countryIso, "IN");

  const uk = originResolver.resolveOriginLocation("London, UK");
  assert.equal(uk.resolved, true);
  if (uk.resolved) assert.equal(uk.countryIso, "GB");

  const usa = originResolver.resolveOriginLocation("New York, USA");
  assert.equal(usa.resolved, true);
  if (usa.resolved) assert.equal(usa.countryIso, "US");

  const sg = originResolver.resolveOriginLocation("Singapore");
  assert.equal(sg.resolved, true);
  if (sg.resolved) assert.equal(sg.countryIso, "SG");

  // Guard state abbreviations against country ISO collisions ("CA" != Canada, "IN" != India)
  const usState = originResolver.resolveOriginLocation("Indianapolis, IN");
  assert.equal(usState.resolved, false);
  const caState = originResolver.resolveOriginLocation("Los Angeles, CA");
  assert.equal(caState.resolved, false);
  const cityOnly = originResolver.resolveOriginLocation("London");
  assert.equal(cityOnly.resolved, false);
});

test("3. domestic vs international is strictly relative to entered origin country", async () => {
  const fromIndiaDomestic = await recService.requestDestinationRecommendations(
    makeProfile({
      departureLocation: "Bengaluru, India",
      nonNegotiables: { destinationScope: "domestic-only", climate: [], environment: [] },
    })
  );
  assert.equal(fromIndiaDomestic.status, "matched");
  assert.ok(fromIndiaDomestic.destinations.length >= 4);
  assert.ok(
    fromIndiaDomestic.destinations.every((d) => d.destination.identity.countryIso === "IN")
  );

  const fromUkDomestic = await recService.requestDestinationRecommendations(
    makeProfile({
      departureLocation: "London, UK",
      travelWindow: { months: ["May"], flexible: false },
      nonNegotiables: { destinationScope: "domestic-only", climate: [], environment: [] },
    })
  );
  assert.equal(fromUkDomestic.status, "matched");
  assert.equal(fromUkDomestic.destinations.length, 1);
  assert.equal(fromUkDomestic.destinations[0].destination.identity.slug, "edinburgh");
});

test("4. unresolved origin blocks domestic/international guesswork cleanly", async () => {
  const res = await recService.requestDestinationRecommendations(
    makeProfile({
      departureLocation: "London",
      departureCountryIso: undefined,
      nonNegotiables: { destinationScope: "domestic-only", climate: [], environment: [] },
    })
  );
  assert.equal(res.status, "origin-unresolved");
  assert.equal(res.destinations.length, 0);
});

// --- C. Climatology & Hard-Constraint Filtering Tests ---

test("5. monthly climate & extreme weather exclusions work accurately across seasons and hemispheres", async () => {
  // July extreme heat & rainfall exclusions: Muscat in July (~38C) excluded, Jaipur (~34C & 214mm rain) excluded
  const julyMildNoHeatNoRain = await recService.requestDestinationRecommendations(
    makeProfile({
      departureLocation: "London, UK",
      travelWindow: { months: ["July"], flexible: false },
      nonNegotiables: {
        destinationScope: null,
        climate: ["avoid-extreme-heat", "avoid-heavy-rainfall"],
        environment: [],
      },
    }),
    { topLimit: 24 }
  );
  const julySlugs = new Set(julyMildNoHeatNoRain.destinations.map((d) => d.destination.identity.slug));
  assert.equal(julySlugs.has("muscat"), false);
  assert.equal(julySlugs.has("kochi"), false);
  assert.equal(julySlugs.has("munnar"), false);
  assert.equal(julySlugs.has("rishikesh"), false);
  assert.equal(julySlugs.has("vancouver"), true);

  // Southern Hemisphere summer: January warm-sunny keeps Cape Town (~26C, 15mm) and excludes Edinburgh (~7C)
  const janWarmSunny = await recService.requestDestinationRecommendations(
    makeProfile({
      departureLocation: "London, UK",
      travelWindow: { months: ["January"], flexible: false },
      budget: { amount: null, currency: "GBP", flexible: true },
      nonNegotiables: { destinationScope: null, climate: ["warm-sunny"], environment: [] },
    }),
    { topLimit: 24 }
  );
  const janSlugs = new Set(janWarmSunny.destinations.map((d) => d.destination.identity.slug));
  assert.equal(janSlugs.has("cape-town"), true);
  assert.equal(janSlugs.has("edinburgh"), false);

  // Leh in January (-13.1C minTemp) excluded by avoid-extreme-cold
  const janNoExtremeCold = await recService.requestDestinationRecommendations(
    makeProfile({
      departureLocation: "Mumbai, India",
      travelWindow: { months: ["January"], flexible: false },
      nonNegotiables: {
        destinationScope: "domestic-only",
        climate: ["avoid-extreme-cold"],
        environment: [],
      },
    })
  );
  const coldFilterSlugs = janNoExtremeCold.destinations.map((d) => d.destination.identity.slug);
  assert.equal(coldFilterSlugs.includes("leh"), false);
});

test("6. accessibility constraint strictly rejects both limited AND unknown destinations", async () => {
  const stepFree = await recService.requestDestinationRecommendations(
    makeProfile({
      departureLocation: "London, UK",
      travelWindow: { months: ["June"], flexible: false },
      budget: { amount: null, currency: "GBP", flexible: true },
      nonNegotiables: {
        destinationScope: null,
        climate: [],
        environment: ["step-free-low-walking"],
      },
    }),
    { topLimit: 24 }
  );
  const slugs = new Set(stepFree.destinations.map((d) => d.destination.identity.slug));
  assert.equal(slugs.has("ljubljana"), true);
  assert.equal(slugs.has("singapore"), true);
  assert.equal(slugs.has("vancouver"), true);
  assert.equal(slugs.has("lisbon"), false); // limited
  assert.equal(slugs.has("cusco"), false); // limited
  assert.equal(slugs.has("kyoto"), false); // unknown -> MUST NOT quietly pass
  assert.equal(slugs.has("jaipur"), false); // unknown -> MUST NOT quietly pass
});

test("7. crowd avoidance filters busy hubs and seasonal peaks while permitting quieter shoulder months", async () => {
  const dubrovnikJuly = await recService.requestDestinationRecommendations(
    makeProfile({
      departureLocation: "London, UK",
      travelWindow: { months: ["July"], flexible: false },
      budget: { amount: null, currency: "GBP", flexible: true },
      nonNegotiables: { destinationScope: null, climate: [], environment: ["avoid-heavy-crowds"] },
    }),
    { topLimit: 24 }
  );
  assert.equal(
    dubrovnikJuly.destinations.some((d) => d.destination.identity.slug === "dubrovnik"),
    false
  );

  const dubrovnikMay = await recService.requestDestinationRecommendations(
    makeProfile({
      departureLocation: "London, UK",
      travelWindow: { months: ["May"], flexible: false },
      budget: { amount: null, currency: "GBP", flexible: true },
      nonNegotiables: { destinationScope: null, climate: [], environment: ["avoid-heavy-crowds"] },
    }),
    { topLimit: 24 }
  );
  assert.equal(
    dubrovnikMay.destinations.some((d) => d.destination.identity.slug === "dubrovnik"),
    true
  );
});

test("8. avoid-long-haul evaluates distance relative to origin without fabricating transfer counts", async () => {
  const shortFromUk = await recService.requestDestinationRecommendations(
    makeProfile({
      departureLocation: "London, UK",
      travelWindow: { months: ["May"], flexible: false },
      budget: { amount: null, currency: "GBP", flexible: true },
      nonNegotiables: { destinationScope: null, climate: [], environment: ["avoid-long-haul"] },
    }),
    { topLimit: 24 }
  );
  const slugs = new Set(shortFromUk.destinations.map((d) => d.destination.identity.slug));
  assert.equal(slugs.has("ljubljana"), true);
  assert.equal(slugs.has("queenstown"), false);
  assert.equal(slugs.has("singapore"), false);
  assert.ok(shortFromUk.destinations.every((d) => d.routeContext.transferStatus === "unknown"));
});

// --- D. Budget vs Return Transport Separation Tests ---

test("9. unknown return transport does not fabricate airfares, yet rejects when on-location spend alone exceeds budget", async () => {
  const veryTight = await recService.requestDestinationRecommendations(
    makeProfile({
      departureLocation: "London, UK",
      duration: "7-10-days",
      budget: { amount: 250, currency: "USD", flexible: false },
    }),
    { topLimit: 24 }
  );
  // Every destination with 7 minDays & daily >= $35 ($245–$1470) — Reykjavik ($210/d = $1470) MUST be excluded; Rishikesh ($35*7 = $245) sits right under $255 ceiling
  const tightSlugs = new Set(veryTight.destinations.map((d) => d.destination.identity.slug));
  assert.equal(tightSlugs.has("reykjavik"), false);
  assert.equal(tightSlugs.has("singapore"), false);
  if (veryTight.destinations.length > 0) {
    assert.notEqual(
      veryTight.destinations[0].budgetContext.status,
      "fits-total-with-transport"
    );
  }
});

test("10. TravelCostProvider boundary factors known return transport fares into total affordability", async () => {
  const f = makeFixtureDestination({ slug: "budget-test", dailyLowUsd: 70, dailyHighUsd: 100 });
  const testCat = { destinations: [f.record], sources: { [f.source.id]: f.source } };

  const providerWithFare = {
    estimateReturnTransport() {
      return {
        status: "estimated",
        returnTransportUsd: 700,
        quality: "verified",
        note: "Test return flight",
      };
    },
  };

  // 7 minDays * $70 = $490 + $700 fare = $1,190 > $900 budget -> excluded!
  const overBudget = await recService.requestDestinationRecommendations(
    makeProfile({ duration: "7-10-days", budget: { amount: 900, currency: "USD", flexible: false } }),
    { catalogue: testCat, travelCostProvider: providerWithFare }
  );
  assert.equal(overBudget.status, "no-exact-matches");

  // Same setup with $1,500 budget fits cleanly with fits-total-with-transport!
  const withinBudget = await recService.requestDestinationRecommendations(
    makeProfile({ duration: "7-10-days", budget: { amount: 1500, currency: "USD", flexible: false } }),
    { catalogue: testCat, travelCostProvider: providerWithFare }
  );
  assert.equal(withinBudget.status, "matched");
  assert.equal(withinBudget.destinations[0].budgetContext.status, "fits-total-with-transport");
});

// --- E. Missing Data Discipline, Provenance Guard, Scoring, Ties & Edge Cases ---

test("11. missing source metadata fails provenance validation and is excluded from results", async () => {
  const bad = makeFixtureDestination({ slug: "ungrounded", sourceIds: [] });
  bad.record.identity.elevationMeters.sourceIds = [];
  bad.record.character.sourceIds = [];
  bad.record.climate.sourceIds = [];
  bad.record.cost.sourceIds = [];

  const testCat = { destinations: [bad.record], sources: {} };
  const issues = destCatalogue.validateCatalogueProvenance(testCat);
  assert.ok(issues.length > 0);

  const res = await recService.requestDestinationRecommendations(makeProfile(), {
    catalogue: testCat,
  });
  assert.equal(res.totalEvaluatedCount, 0);
  assert.equal(res.destinations.length, 0);
});

test("12. missing/unknown cost or climate fields do not outrank equally strong verified matches", async () => {
  const verifiedStrong = makeFixtureDestination({
    slug: "verified-strong",
    name: "Verified Strong",
    motivations: ["culture"],
    surroundings: ["historic-towns"],
    experiences: ["architecture", "local-food"],
  });
  const sparseUnknown = makeFixtureDestination({
    slug: "sparse-unknown",
    name: "Sparse Unknown",
    motivations: ["culture"],
    surroundings: ["historic-towns"],
    experiences: ["architecture", "local-food"],
    climateQuality: "unknown",
    costQuality: "unknown",
    dailyLowUsd: null,
    dailyHighUsd: null,
    stepFreeStatus: "unknown",
    stepFreeQuality: "unknown",
  });

  const testCat = {
    destinations: [sparseUnknown.record, verifiedStrong.record],
    sources: { [verifiedStrong.source.id]: verifiedStrong.source },
  };
  const res = await recService.requestDestinationRecommendations(makeProfile(), {
    catalogue: testCat,
  });
  assert.equal(res.destinations[0].destination.identity.slug, "verified-strong");
  assert.ok(
    res.destinations[0].dataCoverage.ratio > res.destinations[1].dataCoverage.ratio
  );
});

test("13. weighted priority ordering, deterministic slug tie-breaking, <5 and 0 matches, and clean consumer reasons", async () => {
  const alpha = makeFixtureDestination({ slug: "alpha-town", name: "Alpha Town" });
  const beta = makeFixtureDestination({ slug: "beta-town", name: "Beta Town" });
  const tieCat = {
    destinations: [beta.record, alpha.record],
    sources: { [alpha.source.id]: alpha.source },
  };

  // <5 destinations: returns exactly 2 without padding fake records, in deterministic slug order
  const twoMatches = await recService.requestDestinationRecommendations(makeProfile(), {
    catalogue: tieCat,
  });
  assert.equal(twoMatches.status, "matched");
  assert.equal(twoMatches.destinations.length, 2);
  assert.deepEqual(
    twoMatches.destinations.map((d) => d.destination.identity.slug),
    ["alpha-town", "beta-town"]
  );

  // Verify reasons avoid internal jargon, weights, percentages, or numeric scores
  for (const reason of twoMatches.destinations[0].reasons) {
    assert.doesNotMatch(reason, /weight|formula|internalScore|%/i);
  }

  // Weight sensitivity check: shifting motivation high beats pace
  const motFocus = makeFixtureDestination({
    slug: "mot-focus",
    motivations: ["nature"],
    surroundings: ["forests-lakes"],
    experiences: ["hiking"],
    idealPaces: ["active"],
  });
  const paceFocus = makeFixtureDestination({
    slug: "pace-focus",
    motivations: ["food"],
    surroundings: ["vibrant-cities"],
    experiences: ["shopping-markets"],
    idealPaces: ["slow"],
  });
  const weightCat = {
    destinations: [paceFocus.record, motFocus.record],
    sources: { [motFocus.source.id]: motFocus.source },
  };
  const natureRes = await recService.requestDestinationRecommendations(
    makeProfile({
      motivation: "nature",
      surroundings: ["forests-lakes"],
      experiences: ["hiking"],
      travelPace: "slow",
    }),
    { catalogue: weightCat, weights: recConfig.DEFAULT_MATCHING_WEIGHTS }
  );
  assert.equal(natureRes.destinations[0].destination.identity.slug, "mot-focus");

  // Impossible constraint stack returns honest empty result + relaxation hints
  const noneRes = await recService.requestDestinationRecommendations(
    makeProfile({
      departureLocation: "Mumbai, India",
      travelWindow: { months: ["June"], flexible: false },
      nonNegotiables: {
        destinationScope: "domestic-only",
        climate: ["cold-snowy"],
        environment: ["step-free-low-walking"],
      },
    })
  );
  assert.equal(noneRes.status, "no-exact-matches");
  assert.equal(noneRes.destinations.length, 0);
  assert.ok(noneRes.suggestedRelaxations.length > 0);

  // Empty explicit catalogue keeps clean catalog-unconfigured fallback
  const emptyRes = await recService.requestDestinationRecommendations(makeProfile(), {
    catalogue: { destinations: [], sources: {} },
  });
  assert.equal(emptyRes.status, "catalog-unconfigured");
  assert.equal(emptyRes.destinations.length, 0);
});

// --- F. Horizon Archetypes, Personalised Dossiers & Local Asset Integrity ---

test("14. self-hosted Earth map and all verified destination images exist locally with open license metadata", () => {
  const earthPath = path.join(workspaceRoot, "public", "images", "earth-blue-marble.jpg");
  assert.equal(fs.existsSync(earthPath), true, "earth-blue-marble.jpg must exist in public/images/");
  assert.ok(fs.statSync(earthPath).size > 100_000);

  for (const dest of destCatalogue.getAllVerifiedDestinations()) {
    const asset = destImages.getDestinationImageAsset(dest.identity.slug);
    assert.ok(asset, `Missing verified image manifest for ${dest.identity.slug}`);
    const fullImg = path.join(workspaceRoot, "public", asset.localPath.replace(/^\//, ""));
    assert.equal(fs.existsSync(fullImg), true, `Missing local asset ${asset.localPath}`);
    assert.ok(/CC BY|CC0|Public domain/i.test(asset.license));
  }
});

test("15. Horizon scenery adapts appropriately per destination geography without generic mountains everywhere", () => {
  const leh = destCatalogue.getDestinationBySlug("leh");
  const dubrovnik = destCatalogue.getDestinationBySlug("dubrovnik");
  const kyoto = destCatalogue.getDestinationBySlug("kyoto");
  const singapore = destCatalogue.getDestinationBySlug("singapore");
  const ubud = destCatalogue.getDestinationBySlug("ubud");

  assert.equal(horizonTheme.resolveHorizonTheme(leh).archetype, "mountain");
  assert.equal(horizonTheme.resolveHorizonTheme(dubrovnik).archetype, "coastal");
  assert.equal(horizonTheme.resolveHorizonTheme(kyoto).archetype, "historic-city");
  assert.equal(horizonTheme.resolveHorizonTheme(singapore).archetype, "island");
  assert.equal(horizonTheme.resolveHorizonTheme(ubud).archetype, "forest-valley");
});

test("16. destination exploration sections A–I personalise cleanly to DiscoveryProfile and handle missing profile", () => {
  const leh = destCatalogue.getDestinationBySlug("leh");
  assert.ok(leh);

  // Without user brief: falls back to neutral factual view without claiming trip fit
  const unpersonalised = personalisation.buildPersonalisedDestinationView(leh, null);
  assert.equal(unpersonalised.hasProfile, false);
  assert.equal(unpersonalised.isDomesticToUser, null);
  assert.match(unpersonalised.budgetAndPractical.originNote, /discovery brief/i);

  // With Indian origin + nature/hiking July profile: marks domestic, July climate & 3,500m elevation considerations
  const personalised = personalisation.buildPersonalisedDestinationView(
    leh,
    makeProfile({
      departureLocation: "Delhi, India",
      travelWindow: { months: ["July"], flexible: false },
      motivation: "adventure",
      surroundings: ["mountains"],
      experiences: ["hiking", "scenic-drives"],
      travelPace: "active",
    })
  );
  assert.equal(personalised.hasProfile, true);
  assert.equal(personalised.isDomesticToUser, true);
  assert.equal(personalised.seasonalAssessment.selectedMonthsData[0]?.month, "July");
  assert.ok(personalised.matchingExperiences.some((e) => e.id === "hiking"));
  assert.ok(personalised.worthConsidering.some((n) => n.includes("3,500")));
  assert.match(personalised.budgetAndPractical.transportDisclosure, /not integrated or priced/i);
});

test("17. Adjust Preferences preserves draft faithfully and AbortSignal cleanly aborts pending recommendation updates", async () => {
  const original = makeProfile({
    departureLocation: "Mumbai, India",
    travelWindow: { months: ["November"], flexible: false },
    duration: "7-10-days",
    budget: { amount: 2500, currency: "USD", flexible: false, scope: "per-person-total-excluding-shopping" },
    companions: "partner",
    motivation: "nature",
    surroundings: ["mountains", "forests-lakes"],
    experiences: ["hiking", "scenic-drives"],
    travelPace: "balanced",
    nonNegotiables: {
      destinationScope: "international-only",
      climate: ["cool-mild"],
      environment: ["quieter-fewer-crowds"],
    },
  });

  const roundtrippedDraft = recService.discoveryProfileToDraft(original);
  assert.equal(roundtrippedDraft.departureLocation, original.departureLocation);
  assert.deepEqual(roundtrippedDraft.travelWindow.months, ["November"]);
  assert.equal(roundtrippedDraft.budget.amount, 2500);
  assert.equal(roundtrippedDraft.nonNegotiables.destinationScope, "international-only");

  const abortedController = new AbortController();
  abortedController.abort();
  await assert.rejects(
    () => recService.requestDestinationRecommendations(original, { signal: abortedController.signal }),
    (err) => err instanceof DOMException && err.name === "AbortError"
  );
});

test("18. recommendation engine handles failing providers gracefully without hanging and recovers on retry", async () => {
  const sample = makeProfile({
    departureLocation: "Mumbai, India",
    budget: { amount: 2500, currency: "USD", flexible: false, scope: "per-person-total-excluding-shopping" },
  });

  const failingCostProvider = {
    name: "failing-test-provider",
    estimateReturnTransport() {
      throw new Error("Simulated transport lookup failure");
    },
  };

  await assert.rejects(
    () => recService.requestDestinationRecommendations(sample, { travelCostProvider: failingCostProvider }),
    /Simulated transport lookup failure/
  );

  // Subsequent retry succeeds cleanly without poisoned state
  const recovered = await recService.requestDestinationRecommendations(sample);
  assert.equal(recovered.status, "matched");
  assert.ok(recovered.destinations.length >= 1);
});
