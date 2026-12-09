import { connection, NextResponse } from "next/server";
import { getGeminiServerConfig } from "@/lib/ai/config";

export async function GET() {
  await connection();
  const cfg = getGeminiServerConfig();
  return NextResponse.json(
    {
      configured: cfg.configured,
      provider: "Google Gemini Developer API",
      model: cfg.model,
    },
    { status: 200 }
  );
}
