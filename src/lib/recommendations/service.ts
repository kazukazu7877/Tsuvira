import type { DiscoveryProfile } from "@/lib/discovery/types";
import {
  MAX_RECOMMENDED_DESTINATIONS,
  RECOMMENDATION_WORKFLOW_STAGES,
  rankEligibleDestinations,
} from "@/lib/recommendations/scoring";
import type {
  DestinationCatalogEntry,
  RecommendationServiceResponse,
} from "@/lib/recommendations/types";

const PENDING_PROFILE_STORAGE_KEY = "tsuvira.discovery.latestProfile.v1";

/**
 * Service boundary for Tsuvira's recommendation engine.
 *
 * Accepts a complete, validated `DiscoveryProfile` and executes the 4-stage
 * recommendation workflow against a verified destination catalog when connected.
 * In V1, no synthetic destination catalog or fabricated travel claims exist;
 * calling this boundary returns the structured contract with `catalog-unconfigured`.
 */
export async function requestDestinationRecommendations(
  profile: DiscoveryProfile,
  verifiedCatalog: readonly DestinationCatalogEntry[] = []
): Promise<RecommendationServiceResponse> {
  if (verifiedCatalog.length === 0) {
    return {
      status: "catalog-unconfigured",
      profile,
      topLimit: MAX_RECOMMENDED_DESTINATIONS,
      workflowStages: RECOMMENDATION_WORKFLOW_STAGES,
      destinations: [],
      notice:
        "Your discovery profile has been validated and handed to the Tsuvira recommendation service boundary. Verified destination matching and Horizon destination profiles will connect in the next milestone.",
    };
  }

  const destinations = rankEligibleDestinations(profile, verifiedCatalog);

  return {
    status: "recommendations-ready",
    profile,
    topLimit: MAX_RECOMMENDED_DESTINATIONS,
    workflowStages: RECOMMENDATION_WORKFLOW_STAGES,
    destinations,
    notice: `Returned ${destinations.length} eligible destination matches.`,
  };
}

/**
 * Client-side handoff helper passing the validated profile from `/discover`
 * to `/recommendations` without introducing a database or auth layer in V1.
 */
export function savePendingDiscoveryProfile(
  profile: DiscoveryProfile
): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.sessionStorage.setItem(
      PENDING_PROFILE_STORAGE_KEY,
      JSON.stringify(profile)
    );
    return true;
  } catch {
    return false;
  }
}

export function readPendingDiscoveryProfile(): DiscoveryProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(PENDING_PROFILE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DiscoveryProfile>;
    if (
      !parsed ||
      typeof parsed.departureLocation !== "string" ||
      !parsed.travelWindow ||
      !parsed.duration ||
      !parsed.budget ||
      !parsed.companions ||
      !parsed.motivation ||
      !Array.isArray(parsed.surroundings) ||
      !Array.isArray(parsed.experiences) ||
      !parsed.travelPace ||
      !parsed.nonNegotiables
    ) {
      return null;
    }
    return parsed as DiscoveryProfile;
  } catch {
    return null;
  }
}

export function clearPendingDiscoveryProfile(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(PENDING_PROFILE_STORAGE_KEY);
  } catch {
    // Ignore storage restriction errors
  }
}

let discoverySessionVersion = 0;
const discoverySessionListeners = new Set<() => void>();

/**
 * Signals `/discover` to start a fresh questionnaire instance when navigating from
 * "Start a new discovery" while React <Activity> preserves route mounts.
 */
export function triggerDiscoveryReset(): void {
  discoverySessionVersion += 1;
  for (const listener of discoverySessionListeners) {
    listener();
  }
}

export function subscribeDiscoverySession(onStoreChange: () => void): () => void {
  discoverySessionListeners.add(onStoreChange);
  return () => {
    discoverySessionListeners.delete(onStoreChange);
  };
}

export function getDiscoverySessionSnapshot(): number {
  return discoverySessionVersion;
}
