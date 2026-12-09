import { NextResponse } from "next/server";
import { parseBoundedJsonBody } from "@/lib/ai/http";
import { getConfiguredAiProvider } from "@/lib/ai/provider";
import { AskShortlistRequestSchema } from "@/lib/ai/schemas";
import { askTsuviraWithAi } from "@/lib/ai/service";

export async function POST(request: Request) {
  const parsed = await parseBoundedJsonBody(request, AskShortlistRequestSchema);
  if (!parsed.ok) return parsed.response;

  const provider = getConfiguredAiProvider();
  const outcome = await askTsuviraWithAi(parsed.data, { provider });

  if (outcome.status === "unavailable") {
    return NextResponse.json(outcome, { status: 503 });
  }
  if (outcome.status === "error") {
    const httpCode = outcome.errorCode === "timeout" ? 504 : 502;
    return NextResponse.json(outcome, { status: httpCode });
  }

  return NextResponse.json(outcome, { status: 200 });
}
