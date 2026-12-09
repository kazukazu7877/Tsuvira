export const DEFAULT_GEMINI_MODEL = "gemini-3.8-flash";

export const GEMINI_PRICING_REFERENCE = {
  provider: "Google Gemini Developer API",
  defaultModel: DEFAULT_GEMINI_MODEL,
  pricingNote:
    "Gemini 3.8 Flash Paid Tier: $0.75 / 1M input tokens and $3.75 / 1M output tokens through Dec 31, 2026 ($1.50 / $7.50 starting Jan 1, 2027); Free Tier available under lower quotas where Google notes submitted data may be used to improve products.",
  docsUrl: "https://ai.google.dev/gemini-api/docs/models/gemini-3.8-flash",
} as const;

export const AI_LIMITS = {
  maxRequestBodyBytes: 32 * 1024,
  maxQuestionLength: 400,
  maxRefinementLength: 350,
  maxHistoryTurns: 6,
  maxDestinationIds: 5,
  requestTimeoutMs: 12000,
  maxTransientRetries: 1,
  maxExplainOutputTokens: 700,
  maxAskOutputTokens: 480,
  maxRefineOutputTokens: 340,
  rateLimitWindowMs: 60_000,
  rateLimitMaxRequests: 15,
} as const;

export interface GeminiServerConfig {
  readonly apiKey: string | null;
  readonly model: string;
  readonly configured: boolean;
}

/**
 * Reads Gemini credentials exclusively on the server.
 * Never import this module from client components.
 */
export function getGeminiServerConfig(): GeminiServerConfig {
  const apiKey = process.env.GEMINI_API_KEY?.trim() || null;
  const envModel = process.env.GEMINI_MODEL?.trim();
  return {
    apiKey,
    model: envModel && envModel.length > 0 ? envModel : DEFAULT_GEMINI_MODEL,
    configured: Boolean(apiKey),
  };
}
