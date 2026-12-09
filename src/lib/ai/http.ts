import { NextResponse } from "next/server";
import type { ZodType } from "zod";
import { AI_LIMITS } from "@/lib/ai/config";
import { defaultAiRateLimiter } from "@/lib/ai/rate-limit";

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "local-client";
}

export async function parseBoundedJsonBody<T>(
  request: Request,
  schema: ZodType<T>
): Promise<
  | { ok: true; data: T }
  | { ok: false; response: NextResponse }
> {
  const limit = defaultAiRateLimiter.check(getClientKey(request));
  if (!limit.allowed) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          status: "error",
          errorCode: "rate-limited",
          errorMessage:
            "Too many AI requests in a short period. Please wait a moment and try again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSeconds) },
        }
      ),
    };
  }

  let rawText = "";
  try {
    rawText = await request.text();
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { status: "error", errorMessage: "Unable to read request body." },
        { status: 400 }
      ),
    };
  }

  if (Buffer.byteLength(rawText, "utf8") > AI_LIMITS.maxRequestBodyBytes) {
    return {
      ok: false,
      response: NextResponse.json(
        { status: "error", errorMessage: "Request payload exceeds size limit." },
        { status: 413 }
      ),
    };
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { status: "error", errorMessage: "Request body must be valid JSON." },
        { status: 400 }
      ),
    };
  }

  const validated = schema.safeParse(parsedJson);
  if (!validated.success) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          status: "error",
          errorMessage: "Invalid or incomplete discovery context provided.",
        },
        { status: 400 }
      ),
    };
  }

  return { ok: true, data: validated.data };
}
