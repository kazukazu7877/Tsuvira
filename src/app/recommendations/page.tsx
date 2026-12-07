import type { Metadata } from "next";
import { BrandHeader } from "@/components/layout/BrandHeader";
import { RecommendationShell } from "@/components/recommendations/RecommendationShell";

export const metadata: Metadata = {
  title: "Your Travel Brief",
  description:
    "Review your Tsuvira travel brief gathered from the ten-question destination discovery journey.",
};

export default function RecommendationsPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <BrandHeader
        variant="editorial"
        rightSlot={
          <span className="text-xs font-medium tracking-wide text-muted-foreground">
            Your travel brief
          </span>
        }
      />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
        <RecommendationShell />
      </main>
    </div>
  );
}
