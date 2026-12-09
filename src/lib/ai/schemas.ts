import { z } from "zod";
import {
  CLIMATE_CONSTRAINT_OPTIONS,
  COMPANION_OPTIONS,
  DESTINATION_SCOPE_OPTIONS,
  DURATION_OPTIONS,
  ENVIRONMENT_CONSTRAINT_OPTIONS,
  EXPERIENCE_OPTIONS,
  MOTIVATION_OPTIONS,
  SURROUNDINGS_OPTIONS,
  TRAVEL_PACE_OPTIONS,
} from "@/lib/discovery/questions";
import {
  CURRENCY_OPTIONS,
  MONTH_OPTIONS,
} from "@/lib/discovery/questionnaire-config";
import { AI_LIMITS } from "@/lib/ai/config";

function toZodEnum<T extends string>(values: readonly T[]) {
  return z.enum(values as [T, ...T[]]);
}

export const MonthSchema = toZodEnum(MONTH_OPTIONS);
export const DurationSchema = toZodEnum(DURATION_OPTIONS.map((o) => o.value));
export const CurrencySchema = toZodEnum(CURRENCY_OPTIONS.map((c) => c.code));
export const CompanionSchema = toZodEnum(COMPANION_OPTIONS.map((o) => o.value));
export const MotivationSchema = toZodEnum(MOTIVATION_OPTIONS.map((o) => o.value));
export const SurroundingsSchema = toZodEnum(SURROUNDINGS_OPTIONS.map((o) => o.value));
export const ExperienceSchema = toZodEnum(EXPERIENCE_OPTIONS.map((o) => o.value));
export const TravelPaceSchema = toZodEnum(TRAVEL_PACE_OPTIONS.map((o) => o.value));
export const DestinationScopeSchema = toZodEnum(
  DESTINATION_SCOPE_OPTIONS.map((o) => o.value)
);
export const ClimateConstraintSchema = toZodEnum(
  CLIMATE_CONSTRAINT_OPTIONS.map((o) => o.value)
);
export const EnvironmentConstraintSchema = toZodEnum(
  ENVIRONMENT_CONSTRAINT_OPTIONS.map((o) => o.value)
);

export const DiscoveryProfileRequestSchema = z.object({
  departureLocation: z.string().trim().min(2).max(160),
  departureCountryIso: z.string().trim().length(2).optional(),
  departureCountryName: z.string().trim().max(100).optional(),
  travelWindow: z.object({
    months: z.array(MonthSchema).max(12),
    flexible: z.boolean(),
  }),
  duration: DurationSchema,
  budget: z.object({
    amount: z.number().finite().positive().nullable(),
    currency: CurrencySchema,
    flexible: z.boolean(),
    scope: z.literal("per-person-total-excluding-shopping"),
  }),
  companions: CompanionSchema,
  motivation: MotivationSchema,
  surroundings: z.array(SurroundingsSchema).min(1).max(2),
  experiences: z.array(ExperienceSchema).min(1).max(3),
  travelPace: TravelPaceSchema,
  nonNegotiables: z.object({
    destinationScope: DestinationScopeSchema.nullable(),
    climate: z.array(ClimateConstraintSchema).max(6),
    environment: z.array(EnvironmentConstraintSchema).max(7),
  }),
  submittedAt: z.string().max(64).default(""),
});

export const DestinationIdsArraySchema = z
  .array(z.string().trim().min(1).max(64))
  .min(1)
  .max(AI_LIMITS.maxDestinationIds);

export const ExplainShortlistRequestSchema = z.object({
  profile: DiscoveryProfileRequestSchema,
  destinationIds: DestinationIdsArraySchema,
});

export const AskHistoryTurnSchema = z.object({
  role: z.enum(["user", "assistant"]),
  text: z.string().trim().min(1).max(900),
});

export const AskShortlistRequestSchema = z.object({
  profile: DiscoveryProfileRequestSchema,
  destinationIds: DestinationIdsArraySchema,
  question: z.string().trim().min(3).max(AI_LIMITS.maxQuestionLength),
  history: z.array(AskHistoryTurnSchema).max(AI_LIMITS.maxHistoryTurns).optional(),
});

export const RefineShortlistRequestSchema = z.object({
  profile: DiscoveryProfileRequestSchema,
  destinationIds: DestinationIdsArraySchema,
  requestText: z.string().trim().min(3).max(AI_LIMITS.maxRefinementLength),
});

// --- Structured Model Output Validation Schemas ---

export const AiDestinationExplanationItemSchema = z.object({
  destinationId: z.string().trim().min(1).max(64),
  personalSummary: z.string().trim().min(12).max(420),
  preferenceFit: z.string().trim().min(10).max(320),
  tradeOffOrLimit: z.string().trim().min(6).max(260),
});

export const AiExplainOutputSchema = z.object({
  explanations: z.array(AiDestinationExplanationItemSchema).min(1).max(5),
});

export const AiAskOutputSchema = z.object({
  answer: z.string().trim().min(8).max(1500),
  referencedDestinationIds: z.array(z.string().trim().min(1).max(64)).max(5),
});

export const RefinementFieldSchema = z.enum([
  "environment",
  "climate",
  "motivation",
  "surroundings",
  "experiences",
  "travelPace",
  "budget",
  "duration",
  "destinationScope",
]);

export const AiProposedChangeItemSchema = z.object({
  field: RefinementFieldSchema,
  action: z.enum([
    "add",
    "remove",
    "set",
    "lower-budget",
    "make-budget-flexible",
  ]),
  value: z.string().trim().max(80).optional(),
  budgetFactor: z.number().min(0.4).max(0.95).optional(),
  label: z.string().trim().min(3).max(120),
  reason: z.string().trim().min(6).max(240),
});

export const AiRefineOutputSchema = z.object({
  summary: z.string().trim().min(8).max(320),
  needsClarification: z.boolean(),
  clarificationPrompt: z.string().trim().max(260).optional(),
  proposedChanges: z.array(AiProposedChangeItemSchema).max(4),
});

export type ValidatedExplainRequest = z.infer<typeof ExplainShortlistRequestSchema>;
export type ValidatedAskRequest = z.infer<typeof AskShortlistRequestSchema>;
export type ValidatedRefineRequest = z.infer<typeof RefineShortlistRequestSchema>;
export type AiDestinationExplanationItem = z.infer<
  typeof AiDestinationExplanationItemSchema
>;
export type AiProposedChangeItem = z.infer<typeof AiProposedChangeItemSchema>;
export type AiRefineOutput = z.infer<typeof AiRefineOutputSchema>;
