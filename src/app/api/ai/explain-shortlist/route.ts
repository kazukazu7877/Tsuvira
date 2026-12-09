import { NextResponse } from "next/server";
import { parseBoundedJsonBody } from "@/lib/ai/http";
import { getConfiguredAiProvider } from "@/lib/ai/provider";
import { ExplainShortlistRequestSchema } from "@/lib/ai/schemas";
import { explainShortlistWithAi } from "@/lib/ai/service";

export async function POST(request: Request) {
  const parsed = await parseBoundedJsonBody(
    request,
    ExplainShortlistRequestSchema
  );
  if (!parsed.ok) return parsed.response;

  const provider = getConfiguredAiProvider();
  const outcome = await explainShortlistWithAi(parsed.data, { provider });

  if (outcome.status === "unavailable") {
    return NextResponse.json(outcome, { status: 503 });
  }

  return NextResponse.json(outcome, { status: 200 });
}
