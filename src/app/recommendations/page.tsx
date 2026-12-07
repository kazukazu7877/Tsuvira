import type { Metadata } from "next";
import { RecommendationShell } from "@/components/recommendations/RecommendationShell";

export const metadata: Metadata = {
  title: "Recommendations",
  description:
    "Destination suggestions matched to your Tsuvira travel brief.",
};

export default function RecommendationsPage() {
  return (
    <main className="mx-auto flex w-full max-w-[74rem] flex-1 flex-col justify-center px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
      <RecommendationShell />
    </main>
  );
}
