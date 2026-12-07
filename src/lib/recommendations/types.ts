import type {
  DestinationRecord,
  SourceReference,
} from "@/lib/destinations/types";
import type { OriginResolutionResult } from "@/lib/discovery/origin-resolver";
import type { DiscoveryProfile, MonthOption } from "@/lib/discovery/types";

export type RecommendationStatus =
  | "matched"
  | "no-exact-matches"
  | "origin-unresolved"
  | "catalog-unconfigured";

export type ConfidenceLevel = "high" | "moderate" | "limited";

export interface DestinationBudgetContext {
  readonly status:
    | "flexible-budget"
    | "fits-daily-unknown-transport"
    | "fits-total-with-transport"
    | "tight-indicative-daily"
    | "unknown-cost";
  readonly headline: string;
  readonly detail: string;
  readonly dailyModerateLowUsd: number | null;
  readonly dailyModerateHighUsd: number | null;
}

export interface DestinationRouteContext {
  readonly isDomestic: boolean;
  readonly distanceKm: number | null;
  readonly transferStatus: "unknown" | "known";
  readonly note: string;
}

export interface DestinationDataCoverage {
  readonly ratio: number;
  readonly confidence: ConfidenceLevel;
  readonly unknownFields: readonly string[];
  readonly note?: string;
}

export interface RankedDestinationRecommendation {
  readonly rank: number;
  readonly destination: DestinationRecord;
  /** Internal deterministic composite rank (0–100); not surfaced in customer UI. */
  readonly internalScore: number;
  readonly dataCoverage: DestinationDataCoverage;
  readonly matchedMonths: readonly MonthOption[];
  readonly reasons: readonly string[];
  readonly caveatNotes: readonly string[];
  readonly budgetContext: DestinationBudgetContext;
  readonly routeContext: DestinationRouteContext;
  readonly sourceLinks: readonly SourceReference[];
}

export interface RecommendationServiceResponse {
  readonly profile: DiscoveryProfile;
  readonly status: RecommendationStatus;
  readonly topLimit: number;
  readonly origin: OriginResolutionResult;
  readonly totalEvaluatedCount: number;
  readonly eligibleCount: number;
  readonly excludedCount: number;
  readonly destinations: readonly RankedDestinationRecommendation[];
  readonly limitations: readonly string[];
  readonly suggestedRelaxations: readonly string[];
  readonly message: string;
}
