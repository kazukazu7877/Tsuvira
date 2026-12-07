import type { Metadata } from "next";
import { DiscoveryExperience } from "@/components/discovery/DiscoveryExperience";

export const metadata: Metadata = {
  title: "Discovery Questionnaire",
  description:
    "Answer ten focused questions about your origin, dates, duration, budget, companions, and travel style to build your Tsuvira discovery profile.",
};

export default function DiscoverPage() {
  return <DiscoveryExperience />;
}
