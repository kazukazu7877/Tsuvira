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

const aiConfig = await import("@/lib/ai/config");
const rateLimit = await import("@/lib/ai/rate-limit");
const sanitiser = await import("@/lib/ai/sanitiser");
const schemas = await import("@/lib/ai/schemas");
const refinement = await import("@/lib/ai/refinement-applier");
const aiService = await import("@/lib/ai/service");
const recService = await import("@/lib/recommendations/service");

const SAMPLE_PROFILE = {
  departureLocation: "Secret Street 42, Bengaluru, India",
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
  motivation: "nature",
  surroundings: ["mountains", "forests-lakes"],
  experiences: ["hiking", "scenic-drives"],
  travelPace: "balanced",
  nonNegotiables: {
    destinationScope: "international-only",
    climate: ["cool-mild"],
    environment: ["quieter-fewer-crowds"],
  },
  submittedAt: "2026-12-08T00:00:00.000Z",
};

test("1. privacy minimisation strips departure origin & PII before sending context to AI", () => {
  const minimised = sanitiser.minimiseProfileForAi(SAMPLE_PROFILE);
  const serialised = JSON.stringify(minimised);
  assert.equal("departureLocation" in minimised, false);
  assert.equal("departureCountryIso" in minimised, false);
  assert.equal(serialised.includes("Bengaluru"), false);
  assert.equal(serialised.includes("Secret Street 42"), false);
});

test("2. server-side catalogue resolution preserves unknown fields and ignores unrecognised IDs", () => {
  const grounded = sanitiser.resolveGroundedDestinations(
    ["queenstown", "non-existent-atlantis"],
    SAMPLE_PROFILE
  );
  assert.equal(grounded.length, 1);
  assert.equal(grounded[0].identity.slug, "queenstown");

  const context = sanitiser.buildGroundedDestinationContext(
    grounded,
    SAMPLE_PROFILE
  );
  assert.match(context[0].stepFreeAccessibility, /^unknown:/);
});

test("3. valid shortlist explanation accepts grounded Gemini output and never changes ranking order", async () => {
  const rec = await recService.requestDestinationRecommendations(SAMPLE_PROFILE);
  const topIds = rec.destinations.map((d) => d.destination.identity.slug);
  assert.ok(topIds.length >= 2);

  let capturedPrompt = "";
  const mockProvider = {
    model: aiConfig.DEFAULT_GEMINI_MODEL,
    async generateJson({ prompt }) {
      capturedPrompt = prompt;
      return {
        ok: true,
        model: aiConfig.DEFAULT_GEMINI_MODEL,
        data: {
          explanations: topIds.map((id) => ({
            destinationId: id,
            personalSummary: `${id} brings alpine landscapes and quiet seasonal timing together cleanly.`,
            preferenceFit: "Relates directly to your nature and balanced pace preferences.",
            tradeOffOrLimit: "Indicative daily spending only; return transport is unpriced.",
          })),
        },
      };
    },
  };

  const out = await aiService.explainShortlistWithAi(
    { profile: SAMPLE_PROFILE, destinationIds: topIds },
    { provider: mockProvider }
  );
  assert.equal(out.status, "ok");
  assert.equal(out.explanations.length, topIds.length);
  assert.deepEqual(
    out.explanations.map((e) => e.destinationId),
    topIds
  );
  assert.equal(out.explanations[0].sourceMode, "gemini");
  assert.equal(capturedPrompt.includes("Secret Street 42"), false);
  assert.equal(capturedPrompt.includes("Bengaluru"), false);
});

test("4. unknown destination IDs, invalid structured output & unsupported live claims trigger safe fallback", async () => {
  const ids = ["queenstown", "cape-town"];

  // Mixed response: queenstown has fabricated visa/live fare claim, atlantis is unknown, cape-town is valid
  const mixedProvider = {
    model: aiConfig.DEFAULT_GEMINI_MODEL,
    async generateJson() {
      return {
        ok: true,
        model: aiConfig.DEFAULT_GEMINI_MODEL,
        data: {
          explanations: [
            {
              destinationId: "queenstown",
              personalSummary: "Visa-free entry applies and live flight ticket costs are low today.",
              preferenceFit: "98% match for mountains.",
              tradeOffOrLimit: "None at all.",
            },
            {
              destinationId: "made-up-island",
              personalSummary: "Imaginary island paradise with guaranteed seats.",
              preferenceFit: "Perfect score.",
              tradeOffOrLimit: "None.",
            },
            {
              destinationId: "cape-town",
              personalSummary: "Coastal peninsula mountains with bright November averages around 24°C.",
              preferenceFit: "Matches your scenic drive and mountain landscape priorities cleanly.",
              tradeOffOrLimit: "Step-free accessibility varies across rugged coastal stretches.",
            },
          ],
        },
      };
    },
  };

  const mixedOut = await aiService.explainShortlistWithAi(
    { profile: SAMPLE_PROFILE, destinationIds: ids },
    { provider: mixedProvider }
  );
  assert.equal(mixedOut.status, "ok");
  assert.equal(mixedOut.explanations.length, 2);
  assert.equal(mixedOut.explanations[0].destinationId, "queenstown");
  assert.equal(mixedOut.explanations[0].sourceMode, "deterministic-fallback");
  assert.equal(mixedOut.explanations[1].destinationId, "cape-town");
  assert.equal(mixedOut.explanations[1].sourceMode, "gemini");

  // Malformed schema -> clean fallback-only
  const badSchemaProvider = {
    model: aiConfig.DEFAULT_GEMINI_MODEL,
    async generateJson() {
      return { ok: true, model: aiConfig.DEFAULT_GEMINI_MODEL, data: { wrongKey: 123 } };
    },
  };
  const badOut = await aiService.explainShortlistWithAi(
    { profile: SAMPLE_PROFILE, destinationIds: ids },
    { provider: badSchemaProvider }
  );
  assert.equal(badOut.status, "fallback-only");
  assert.ok(badOut.explanations.every((e) => e.sourceMode === "deterministic-fallback"));
});

test("5. missing API key, timeout, and empty provider response behave cleanly without faking answers", async () => {
  const noKey = await aiService.askTsuviraWithAi(
    {
      profile: SAMPLE_PROFILE,
      destinationIds: ["queenstown"],
      question: "Which of these places is quieter?",
    },
    { provider: null }
  );
  assert.equal(noKey.status, "unavailable");
  assert.equal(noKey.errorCode, "not-configured");
  assert.match(noKey.errorMessage ?? "", /GEMINI_API_KEY/);

  const timeoutProvider = {
    model: aiConfig.DEFAULT_GEMINI_MODEL,
    async generateJson() {
      return {
        ok: false,
        errorCode: "timeout",
        errorMessage: "Timed out",
      };
    },
  };
  const timedOut = await aiService.askTsuviraWithAi(
    {
      profile: SAMPLE_PROFILE,
      destinationIds: ["queenstown"],
      question: "Compare the options.",
    },
    { provider: timeoutProvider }
  );
  assert.equal(timedOut.status, "error");
  assert.equal(timedOut.errorCode, "timeout");

  const emptyProvider = {
    model: aiConfig.DEFAULT_GEMINI_MODEL,
    async generateJson() {
      return {
        ok: false,
        errorCode: "invalid-output",
        errorMessage: "Empty response",
      };
    },
  };
  const emptyRes = await aiService.explainShortlistWithAi(
    { profile: SAMPLE_PROFILE, destinationIds: ["queenstown"] },
    { provider: emptyProvider }
  );
  assert.equal(emptyRes.status, "fallback-only");
});

test("6. rate limiter enforces request caps cleanly within window", () => {
  const limiter = new rateLimit.SlidingWindowRateLimiter(10_000, 2);
  assert.equal(limiter.check("client-a", 1000).allowed, true);
  assert.equal(limiter.check("client-a", 2000).allowed, true);
  const blocked = limiter.check("client-a", 3000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds >= 1);
  // After window expires, requests are permitted again
  assert.equal(limiter.check("client-a", 13_000).allowed, true);
});

test("7. conversational refinement validates option enums and requires explicit confirmation before applying", async () => {
  const originalSnapshot = structuredClone(SAMPLE_PROFILE);

  const refineProvider = {
    model: aiConfig.DEFAULT_GEMINI_MODEL,
    async generateJson() {
      return {
        ok: true,
        model: aiConfig.DEFAULT_GEMINI_MODEL,
        data: {
          summary: "Slow down your travel rhythm and trim the budget slightly.",
          needsClarification: false,
          proposedChanges: [
            {
              field: "travelPace",
              action: "set",
              value: "slow",
              label: "Set pace to Slow / unhurried",
              reason: "Supports a more unhurried holiday rhythm.",
            },
            {
              field: "environment",
              action: "add",
              value: "made-up-invalid-option",
              label: "Invalid option",
              reason: "Should be stripped safely.",
            },
            {
              field: "budget",
              action: "lower-budget",
              budgetFactor: 0.8,
              label: "Lower budget by 20%",
              reason: "Focuses on less expensive daily options.",
            },
          ],
        },
      };
    },
  };

  const proposalOutcome = await aiService.proposeRefinementWithAi(
    {
      profile: SAMPLE_PROFILE,
      destinationIds: ["queenstown", "cape-town"],
      requestText: "I want a slower holiday and slightly lower budget.",
    },
    { provider: refineProvider }
  );

  assert.equal(proposalOutcome.status, "ok");
  // Invalid option must be rejected, leaving strictly 2 valid validated proposals
  assert.equal(proposalOutcome.proposals.length, 2);
  // Profile MUST remain completely unmutated prior to explicit user confirmation!
  assert.deepEqual(SAMPLE_PROFILE, originalSnapshot);

  // Explicit confirmation applies changes deterministically and preserves origin
  const applied = refinement.applyRefinementChangesToProfile(
    SAMPLE_PROFILE,
    proposalOutcome.proposals.map((p) => p.change)
  );
  assert.equal(applied.travelPace, "slow");
  assert.equal(applied.budget.amount, 2000);
  assert.equal(applied.departureLocation, SAMPLE_PROFILE.departureLocation);
});

test("8. request schema limits and zero-secrets client-bundle isolation pass", () => {
  const tooLong = schemas.AskShortlistRequestSchema.safeParse({
    profile: SAMPLE_PROFILE,
    destinationIds: ["queenstown"],
    question: "x".repeat(450),
  });
  assert.equal(tooLong.success, false);

  // Walk all files in src/components/** to verify GEMINI_API_KEY and @google/genai are never referenced client-side
  const componentsDir = path.join(workspaceRoot, "src", "components");
  function walk(dir) {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walk(full));
      else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) out.push(full);
    }
    return out;
  }

  for (const file of walk(componentsDir)) {
    const src = fs.readFileSync(file, "utf8");
    assert.equal(src.includes("@google/genai"), false, `${file} imports @google/genai`);
    assert.equal(src.includes("NEXT_PUBLIC_GEMINI"), false, `${file} exposes NEXT_PUBLIC_GEMINI`);
    assert.equal(src.includes("getGeminiServerConfig"), false, `${file} accesses server config`);
  }
});

test("9. Ask Tsuvira blocks day-by-day itinerary schedules in AI output", async () => {
  const itineraryProvider = {
    model: aiConfig.DEFAULT_GEMINI_MODEL,
    async generateJson() {
      return {
        ok: true,
        model: aiConfig.DEFAULT_GEMINI_MODEL,
        data: {
          answer: "Day 1: Arrive and walk Queenstown Gardens. Day 2: Take a boat cruise and drive Glenorchy.",
          referencedDestinationIds: ["queenstown"],
        },
      };
    },
  };

  const result = await aiService.askTsuviraWithAi(
    {
      profile: SAMPLE_PROFILE,
      destinationIds: ["queenstown"],
      question: "Make a day-by-day itinerary for Queenstown.",
    },
    { provider: itineraryProvider }
  );
  assert.equal(result.status, "error");
  assert.equal(result.errorCode, "invalid-output");
});
