import type { Metadata } from "next";
import { BrandHeader } from "@/components/layout/BrandHeader";
import { RecommendationShell } from "@/components/recommendations/RecommendationShell";

export const metadata: Metadata = {
  title: "Recommendations",
  description:
    "Tsuvira recommendation service boundary receiving validated discovery profiles for destination matching.",
};

export default function RecommendationsPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <BrandHeader
        variant="editorial"
        rightSlot={
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Recommendations
          </span>
        }
      />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-8 sm:px-8 sm:py-12">
        <RecommendationShell />
      </main>
    </div>
  );
}
