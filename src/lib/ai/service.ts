import { z } from "zod";
import { AI_LIMITS } from "@/lib/ai/config";
import type {
  TravelAiProvider,
  AiGenerateResult,
} from "@/lib/ai/provider";
import {
  buildValidatedRefinementProposals,
  type ValidatedRefinementProposal,
} from "@/lib/ai/refinement-applier";
import {
  buildDeterministicFallbackExplanation,
  buildGroundedDestinationContext,
  containsUnsupportedClaim,
  minimiseProfileForAi,
  resolveGroundedDestinations,
} from "@/lib/ai/sanitiser";
import {
  AiAskOutputSchema,
  AiDestinationExplanationItemSchema,
  AiRefineOutputSchema,
  type ValidatedAskRequest,
  type ValidatedExplainRequest,
  type ValidatedRefineRequest,
} from "@/lib/ai/schemas";
import type { VerifiedDestinationCatalogue } from "@/lib/destinations/types";
import { requestDestinationRecommendations } from "@/lib/recommendations/service";

export interface ExplainedDestinationItem {
  readonly destinationId: string;
  readonly personalSummary: string;
  readonly preferenceFit: string;
  readonly tradeOffOrLimit: string;
  readonly sourceMode: "gemini" | "deterministic-fallback";
}

export interface ExplainShortlistOutcome {
  readonly status: "ok" | "fallback-only" | "unavailable";
  readonly model?: string;
  readonly explanations: readonly ExplainedDestinationItem[];
  readonly notice?: string;
}

export interface AskShortlistOutcome {
  readonly status: "ok" | "unavailable" | "error";
  readonly answer?: string;
  readonly referencedDestinationIds: readonly string[];
  readonly errorCode?:
    | "not-configured"
    | "rate-limited"
    | "timeout"
    | "invalid-output"
    | "upstream-error"
    | "empty-context";
  readonly errorMessage?: string;
}

export interface RefineShortlistOutcome {
  readonly status: "ok" | "unavailable" | "error";
  readonly summary?: string;
  readonly needsClarification?: boolean;
  readonly clarificationPrompt?: string;
  readonly proposals: readonly ValidatedRefinementProposal[];
  readonly errorCode?:
    | "not-configured"
    | "rate-limited"
    | "timeout"
    | "invalid-output"
    | "upstream-error"
    | "empty-context";
  readonly errorMessage?: string;
}

export async function explainShortlistWithAi(
  request: ValidatedExplainRequest,
  deps: {
    provider: TravelAiProvider | null;
    catalogue?: VerifiedDestinationCatalogue;
  }
): Promise<ExplainShortlistOutcome> {
  const groundedRecords = resolveGroundedDestinations(
    request.destinationIds,
    request.profile,
    deps.catalogue
  );
  if (groundedRecords.length === 0) {
    return {
      status: "unavailable",
      explanations: [],
      notice: "No matching destinations from Tsuvira's catalogue were found for this request.",
    };
  }

  // Always prepare verified deterministic fallbacks scoped strictly to requested valid IDs
  const deterministicResult = await requestDestinationRecommendations(
    request.profile,
    { catalogue: deps.catalogue, topLimit: 24 }
  );
  const bySlug = new Map(
    deterministicResult.destinations.map((d) => [d.destination.identity.slug, d])
  );
  const validIdSet = new Set(groundedRecords.map((r) => r.identity.slug));

  const fallbackList: ExplainedDestinationItem[] = groundedRecords.map((rec) => {
    const matched = bySlug.get(rec.identity.slug);
    if (matched) return buildDeterministicFallbackExplanation(matched);
    return {
      destinationId: rec.identity.slug,
      personalSummary: rec.identity.editorialSummary,
      preferenceFit: `${rec.identity.name} features ${rec.highlights[0] ?? "notable regional character"}.`,
      tradeOffOrLimit: rec.cost.basis,
      sourceMode: "deterministic-fallback" as const,
    };
  });

  if (!deps.provider) {
    return {
      status: "unavailable",
      explanations: fallbackList,
      notice:
        "GEMINI_API_KEY must be configured on the server to generate AI shortlist notes. Showing verified factual notes instead.",
    };
  }

  const minimisedProfile = minimiseProfileForAi(request.profile);
  const groundedContext = buildGroundedDestinationContext(
    groundedRecords,
    request.profile,
    deps.catalogue
  );

  const systemInstruction = [
    "You are Tsuvira's calm, accurate editorial travel writer.",
    "Tsuvira recommends WHERE someone should travel; never write day-by-day itineraries, hourly schedules, or booking instructions.",
    "Write short, specific personalised explanations strictly grounded in the provided destination JSON and minimised user preferences.",
    "Never invent destinations, prices, return airfares, live weather forecasts, visa rules, booking availability, or missing attributes.",
    "Keep unknown fields framed honestly or omit claims about them. Do not invent percentages or numerical scores.",
    'Respond with valid JSON: { "explanations": [{ "destinationId": string, "personalSummary": string, "preferenceFit": string, "tradeOffOrLimit": string }] }',
  ].join("\n");

  const prompt = JSON.stringify({
    preferences: minimisedProfile,
    destinations: groundedContext,
  });

  const providerResult = await deps.provider.generateJson({
    systemInstruction,
    prompt,
    maxOutputTokens: AI_LIMITS.maxExplainOutputTokens,
  });

  if (!providerResult.ok) {
    return {
      status: "fallback-only",
      explanations: fallbackList,
      notice:
        providerResult.errorCode === "timeout"
          ? "AI explanation timed out; showing verified catalogue notes."
          : "AI explanation could not be generated; showing verified catalogue notes.",
    };
  }

  const outerParsed = z
    .object({ explanations: z.array(z.unknown()).min(1).max(10) })
    .safeParse(providerResult.data);
  if (!outerParsed.success) {
    return {
      status: "fallback-only",
      model: providerResult.model,
      explanations: fallbackList,
      notice: "AI output failed structural validation; showing verified catalogue notes.",
    };
  }

  // Merge strictly valid items matching requested destinationIds and passing hallucination checks
  const acceptedMap = new Map<string, ExplainedDestinationItem>();
  for (const rawItem of outerParsed.data.explanations) {
    const itemParsed = AiDestinationExplanationItemSchema.safeParse(rawItem);
    if (!itemParsed.success) continue;
    const item = itemParsed.data;
    if (!validIdSet.has(item.destinationId)) continue;
    const combined = `${item.personalSummary} ${item.preferenceFit} ${item.tradeOffOrLimit}`;
    if (containsUnsupportedClaim(combined)) continue;

    acceptedMap.set(item.destinationId, {
      destinationId: item.destinationId,
      personalSummary: item.personalSummary,
      preferenceFit: item.preferenceFit,
      tradeOffOrLimit: item.tradeOffOrLimit,
      sourceMode: "gemini",
    });
  }

  const merged = fallbackList.map(
    (fallback) => acceptedMap.get(fallback.destinationId) ?? fallback
  );
  const anyGeminiAccepted = merged.some((m) => m.sourceMode === "gemini");

  return {
    status: anyGeminiAccepted ? "ok" : "fallback-only",
    model: providerResult.model,
    explanations: merged,
    notice: anyGeminiAccepted
      ? undefined
      : "AI suggestions included unverified claims and fell back to verified notes.",
  };
}

export async function askTsuviraWithAi(
  request: ValidatedAskRequest,
  deps: {
    provider: TravelAiProvider | null;
    catalogue?: VerifiedDestinationCatalogue;
  }
): Promise<AskShortlistOutcome> {
  const groundedRecords = resolveGroundedDestinations(
    request.destinationIds,
    request.profile,
    deps.catalogue
  );
  if (groundedRecords.length === 0) {
    return {
      status: "error",
      referencedDestinationIds: [],
      errorCode: "empty-context",
      errorMessage: "No verified destinations were available to discuss.",
    };
  }

  if (!deps.provider) {
    return {
      status: "unavailable",
      referencedDestinationIds: [],
      errorCode: "not-configured",
      errorMessage:
        "GEMINI_API_KEY must be configured on the server before Ask Tsuvira can answer questions.",
    };
  }

  const validIdSet = new Set(groundedRecords.map((r) => r.identity.slug));
  const minimisedProfile = minimiseProfileForAi(request.profile);
  const groundedContext = buildGroundedDestinationContext(
    groundedRecords,
    request.profile,
    deps.catalogue
  );

  const systemInstruction = [
    "You are Ask Tsuvira, a calm, knowledgeable destination-discovery companion helping compare a traveller's shortlisted destinations.",
    "Tsuvira recommends WHERE to travel and never generates day-by-day itineraries, trip schedules, or booking steps.",
    "Answer ONLY using the supplied preferences and verified destination data.",
    "Do not invent places, flight schedules, live ticket fares, live weather, visa requirements, accessibility details, or booking availability.",
    "If asked about live prices, flight schedules, real-time weather, visas, or booking availability, clearly state that this live information is not available through Tsuvira.",
    "Respect unknown attributes honestly.",
    'Respond cleanly in JSON: { "answer": string, "referencedDestinationIds": string[] }',
  ].join("\n");

  const prompt = JSON.stringify({
    preferences: minimisedProfile,
    shortlistedDestinations: groundedContext,
    conversationHistory: request.history ?? [],
    userQuestion: request.question,
  });

  const result: AiGenerateResult = await deps.provider.generateJson({
    systemInstruction,
    prompt,
    maxOutputTokens: AI_LIMITS.maxAskOutputTokens,
  });

  if (!result.ok) {
    return {
      status: "error",
      referencedDestinationIds: [],
      errorCode: result.errorCode,
      errorMessage: result.errorMessage,
    };
  }

  const parsed = AiAskOutputSchema.safeParse(result.data);
  if (!parsed.success) {
    return {
      status: "error",
      referencedDestinationIds: [],
      errorCode: "invalid-output",
      errorMessage:
        "Ask Tsuvira received an unexpected response format. Please try phrasing your question differently.",
    };
  }

  if (containsUnsupportedClaim(parsed.data.answer)) {
    return {
      status: "error",
      referencedDestinationIds: [],
      errorCode: "invalid-output",
      errorMessage:
        "The response could not be verified against Tsuvira's catalogue data. Please ask specifically about climate normals, terrain, crowds, or stated travel styles.",
    };
  }

  return {
    status: "ok",
    answer: parsed.data.answer,
    referencedDestinationIds: parsed.data.referencedDestinationIds.filter((id) =>
      validIdSet.has(id)
    ),
  };
}

export async function proposeRefinementWithAi(
  request: ValidatedRefineRequest,
  deps: {
    provider: TravelAiProvider | null;
    catalogue?: VerifiedDestinationCatalogue;
  }
): Promise<RefineShortlistOutcome> {
  const groundedRecords = resolveGroundedDestinations(
    request.destinationIds,
    request.profile,
    deps.catalogue
  );
  if (groundedRecords.length === 0) {
    return {
      status: "error",
      proposals: [],
      errorCode: "empty-context",
      errorMessage: "No shortlist context was found to refine.",
    };
  }

  if (!deps.provider) {
    return {
      status: "unavailable",
      proposals: [],
      errorCode: "not-configured",
      errorMessage:
        "GEMINI_API_KEY must be configured on the server to interpret conversational shortlist adjustments.",
    };
  }

  const minimisedProfile = minimiseProfileForAi(request.profile);

  const systemInstruction = [
    "You translate a traveller's natural follow-up request into safe structured adjustments to their Tsuvira preferences.",
    "Never invent destinations or promise specific places will appear after updating.",
    "Only use supported fields and exact allowed option values:",
    "- environment (add/remove): quieter-fewer-crowds, avoid-heavy-crowds, avoid-long-haul, avoid-steep-terrain, step-free-low-walking, family-friendly-facilities, reliable-infrastructure",
    "- climate (add/remove): warm-sunny, cool-mild, cold-snowy, avoid-extreme-heat, avoid-heavy-rainfall, avoid-extreme-cold",
    "- motivation (set): unwind, culture, nature, adventure, food, art, romance, everything",
    "- surroundings (add/remove, max 2 kept): mountains, beaches, islands, forests-lakes, deserts, vibrant-cities, historic-towns, remote-nature",
    "- experiences (add/remove, max 3 kept): architecture, local-food, hiking, wildlife, water-activities, art-museums, wellness, festivals-nightlife, shopping-markets, scenic-drives",
    "- travelPace (set): slow, balanced, fast-paced, active, flexible",
    "- duration (set): 2-3-days, 4-6-days, 7-10-days, 11-14-days, 15-plus-days, flexible",
    "- budget (lower-budget with budgetFactor 0.5..0.85, or make-budget-flexible)",
    'Respond cleanly in JSON matching: { "summary": string, "needsClarification": boolean, "clarificationPrompt"?: string, "proposedChanges": [{ "field": string, "action": string, "value"?: string, "budgetFactor"?: number, "label": string, "reason": string }] }',
  ].join("\n");

  const prompt = JSON.stringify({
    currentPreferences: minimisedProfile,
    userRequest: request.requestText,
  });

  const result = await deps.provider.generateJson({
    systemInstruction,
    prompt,
    maxOutputTokens: AI_LIMITS.maxRefineOutputTokens,
  });

  if (!result.ok) {
    return {
      status: "error",
      proposals: [],
      errorCode: result.errorCode,
      errorMessage: result.errorMessage,
    };
  }

  const parsed = AiRefineOutputSchema.safeParse(result.data);
  if (!parsed.success) {
    return {
      status: "error",
      proposals: [],
      errorCode: "invalid-output",
      errorMessage:
        "Tsuvira could not map that request into valid preference adjustments. Try naming pace, budget, crowd level, weather, or surroundings.",
    };
  }

  const proposals = buildValidatedRefinementProposals(
    request.profile,
    parsed.data.proposedChanges
  );

  // Guard against empty valid proposals if the model used invalid enums
  if (proposals.length === 0 && !parsed.data.needsClarification) {
    return {
      status: "ok",
      summary: parsed.data.summary,
      needsClarification: true,
      clarificationPrompt:
        "Could you specify what to adjust (for example, quieter surroundings, slower pace, or lower budget)?",
      proposals: [],
    };
  }

  return {
    status: "ok",
    summary: parsed.data.summary,
    needsClarification: parsed.data.needsClarification,
    clarificationPrompt: parsed.data.clarificationPrompt,
    proposals,
  };
}
