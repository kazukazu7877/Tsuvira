import type { DiscoveryProfile } from "@/lib/discovery/types";

export type RecommendationStageId =
  | "apply-hard-constraints"
  | "calculate-preference-compatibility"
  | "rank-eligible-destinations"
  | "return-top-five";

export interface RecommendationWorkflowStage {
  id: RecommendationStageId;
  step: number;
  title: string;
  description: string;
}

/**
 * Schema contract for a verified destination record in the future catalog.
 * No synthetic or placeholder destination entries are created in V1.
 */
export interface DestinationCatalogEntry {
  slug: string;
  name: string;
  country: string;
  region: string;
  summary: string;
  bestMonths: string[];
  supportedDurations: string[];
  climateTags: string[];
  surroundings: string[];
  experiences: string[];
  paceTags: string[];
  companionTags: string[];
  motivationTags: string[];
}

export interface ConstraintEvaluationResult {
  eligible: boolean;
  failedConstraints: string[];
}

export interface PreferenceCompatibilityBreakdown {
  totalScore: number;
  timingScore: number;
  budgetScore: number;
  companionScore: number;
  motivationScore: number;
  surroundingsScore: number;
  experiencesScore: number;
  paceScore: number;
}

export interface RankedDestination {
  rank: number;
  destination: DestinationCatalogEntry;
  compatibility: PreferenceCompatibilityBreakdown;
  matchRationale: string[];
}

export type RecommendationServiceStatus =
  | "catalog-unconfigured"
  | "recommendations-ready";

export interface RecommendationServiceResponse {
  status: RecommendationServiceStatus;
  profile: DiscoveryProfile;
  topLimit: 5;
  workflowStages: readonly RecommendationWorkflowStage[];
  destinations: RankedDestination[];
  notice: string;
}
