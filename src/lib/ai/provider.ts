import { GoogleGenAI } from "@google/genai";
import { AI_LIMITS, getGeminiServerConfig } from "@/lib/ai/config";

export interface AiGenerateRequest {
  readonly systemInstruction: string;
  readonly prompt: string;
  readonly maxOutputTokens: number;
}

export type AiGenerateErrorCode =
  | "not-configured"
  | "rate-limited"
  | "timeout"
  | "invalid-output"
  | "upstream-error";

export type AiGenerateResult =
  | {
      readonly ok: true;
      readonly model: string;
      readonly data: unknown;
    }
  | {
      readonly ok: false;
      readonly errorCode: AiGenerateErrorCode;
      readonly errorMessage: string;
    };

export interface TravelAiProvider {
  readonly model: string;
  generateJson(request: AiGenerateRequest): Promise<AiGenerateResult>;
}

function isTransientError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  const msg = error.message.toLowerCase();
  return (
    msg.includes("429") ||
    msg.includes("503") ||
    msg.includes("502") ||
    msg.includes("unavailable") ||
    msg.includes("econnreset") ||
    msg.includes("fetch failed")
  );
}

function isTimeoutError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  return (
    error.name === "TimeoutError" ||
    error.name === "AbortError" ||
    error.message.toLowerCase().includes("timed out")
  );
}

function extractJsonObject(rawText: string): unknown {
  const trimmed = rawText.trim();
  const unfenced = trimmed
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();
  return JSON.parse(unfenced);
}

export function createGeminiAiProvider(
  apiKey: string,
  model: string
): TravelAiProvider {
  const client = new GoogleGenAI({ apiKey });

  return {
    model,
    async generateJson(request: AiGenerateRequest): Promise<AiGenerateResult> {
      let lastError: unknown = null;

      for (
        let attempt = 0;
        attempt <= AI_LIMITS.maxTransientRetries;
        attempt += 1
      ) {
        try {
          const response = await client.models.generateContent({
            model,
            contents: request.prompt,
            config: {
              systemInstruction: request.systemInstruction,
              responseMimeType: "application/json",
              temperature: 0.25,
              maxOutputTokens: request.maxOutputTokens,
              abortSignal: AbortSignal.timeout(AI_LIMITS.requestTimeoutMs),
            },
          });

          const text = response.text?.trim();
          if (!text) {
            return {
              ok: false,
              errorCode: "invalid-output",
              errorMessage: "AI provider returned an empty response.",
            };
          }

          try {
            const parsed = extractJsonObject(text);
            return { ok: true, model, data: parsed };
          } catch {
            return {
              ok: false,
              errorCode: "invalid-output",
              errorMessage: "AI response could not be parsed as structured JSON.",
            };
          }
        } catch (error) {
          lastError = error;
          if (attempt < AI_LIMITS.maxTransientRetries && isTransientError(error)) {
            await new Promise((r) => setTimeout(r, 350));
            continue;
          }
          break;
        }
      }

      if (isTimeoutError(lastError)) {
        return {
          ok: false,
          errorCode: "timeout",
          errorMessage: "The AI request timed out before finishing.",
        };
      }

      return {
        ok: false,
        errorCode: "upstream-error",
        errorMessage: "The AI provider could not complete this request cleanly.",
      };
    },
  };
}

export function getConfiguredAiProvider(): TravelAiProvider | null {
  const config = getGeminiServerConfig();
  if (!config.configured || !config.apiKey) {
    return null;
  }
  return createGeminiAiProvider(config.apiKey, config.model);
}
