import type {
  CompanionOption,
  DurationOption,
  ExperienceOption,
  MonthOption,
  MotivationOption,
  SurroundingsOption,
  TravelPaceOption,
} from "@/lib/discovery/types";

export type DataQuality = "verified" | "indicative" | "unknown";

export type SourceCategory =
  | "climatology"
  | "geography"
  | "country-metadata"
  | "heritage"
  | "tourism-guide"
  | "cost-reference";

export interface SourceReference {
  readonly id: string;
  readonly title: string;
  readonly publisher: string;
  readonly url: string;
  readonly accessedAt: string;
  readonly category: SourceCategory;
  readonly note?: string;
}

export type MacroRegion =
  | "south-asia"
  | "east-southeast-asia"
  | "middle-east"
  | "europe"
  | "africa"
  | "americas"
  | "oceania";

export interface DestinationIdentity {
  readonly slug: string;
  readonly name: string;
  readonly country: string;
  readonly countryIso: string;
  readonly regionLabel: string;
  readonly macroRegion: MacroRegion;
  readonly coordinates: {
    readonly lat: number;
    readonly lon: number;
  };
  readonly elevationMeters: {
    readonly value: number | null;
    readonly quality: DataQuality;
    readonly sourceIds: readonly string[];
  };
  readonly localCurrencyCode: string;
  readonly editorialSummary: string;
}

export type CrowdLevel = "quiet" | "moderate" | "busy" | "peak-seasonal-busy";

export interface CrowdProfile {
  readonly level: CrowdLevel;
  readonly peakMonths: readonly MonthOption[];
  readonly quality: DataQuality;
  readonly note: string;
  readonly sourceIds: readonly string[];
}

export interface DestinationCharacter {
  readonly motivations: readonly Exclude<MotivationOption, "everything">[];
  readonly surroundings: readonly SurroundingsOption[];
  readonly experiences: readonly ExperienceOption[];
  readonly idealPaces: readonly TravelPaceOption[];
  readonly recommendedDurations: readonly DurationOption[];
  readonly companionSuitability: readonly CompanionOption[];
  readonly crowdProfile: CrowdProfile;
  readonly sourceIds: readonly string[];
}

export interface MonthlyClimateRecord {
  readonly month: MonthOption;
  readonly meanHighC: number | null;
  readonly meanLowC: number | null;
  readonly rainfallMm: number | null;
  readonly rainDays: number | null;
  readonly quality: DataQuality;
  readonly sourceIds: readonly string[];
}

export interface DestinationClimateProfile {
  readonly stationName: string;
  readonly quality: DataQuality;
  readonly monthly: readonly MonthlyClimateRecord[];
  readonly seasonNote: string;
  readonly sourceIds: readonly string[];
}

export interface DestinationCostInfo {
  readonly dailyModerateLowUsd: number | null;
  readonly dailyModerateHighUsd: number | null;
  readonly quality: DataQuality;
  readonly basis: string;
  readonly includes: readonly string[];
  readonly excludes: readonly string[];
  readonly sourceIds: readonly string[];
}

export type TriStateStatus<T extends string> = {
  readonly status: T | "unknown";
  readonly quality: DataQuality;
  readonly note: string;
  readonly sourceIds: readonly string[];
};

export interface AccessibilityAndEnvironment {
  readonly stepFreeAccessibility: TriStateStatus<"strong" | "limited">;
  readonly steepTerrain: TriStateStatus<"present" | "minimal">;
  readonly familyFacilities: TriStateStatus<"strong" | "adequate" | "limited">;
  readonly infrastructureReliability: TriStateStatus<"high" | "moderate" | "limited">;
}

export interface DestinationRecord {
  readonly id: string;
  readonly identity: DestinationIdentity;
  readonly character: DestinationCharacter;
  readonly climate: DestinationClimateProfile;
  readonly cost: DestinationCostInfo;
  readonly environment: AccessibilityAndEnvironment;
  readonly highlights: readonly string[];
  readonly sourceIds: readonly string[];
}

export interface VerifiedDestinationCatalogue {
  readonly destinations: readonly DestinationRecord[];
  readonly sources: Readonly<Record<string, SourceReference>>;
}
