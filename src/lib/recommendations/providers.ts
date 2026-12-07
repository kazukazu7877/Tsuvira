import type {
  DestinationRecord,
  DataQuality,
} from "@/lib/destinations/types";
import type { CurrencyCode, DurationOption, MonthOption } from "@/lib/discovery/types";

export interface OriginCoordinates {
  readonly countryIso: string;
  readonly countryName: string;
  readonly cityLabel: string;
}

export interface TravelCostEstimateRequest {
  readonly origin: OriginCoordinates;
  readonly destination: DestinationRecord;
  readonly travelMonths: readonly MonthOption[];
  readonly duration: DurationOption;
  readonly currency: CurrencyCode;
}

export type TravelCostEstimateResult =
  | {
      readonly status: "estimated";
      readonly returnTransportUsd: number;
      readonly quality: Extract<DataQuality, "verified" | "indicative">;
      readonly note: string;
    }
  | {
      readonly status: "unknown";
      readonly returnTransportUsd: null;
      readonly quality: "unknown";
      readonly note: string;
    };

/**
 * Clean service boundary for future origin-to-destination flight/rail fare pricing.
 * Default implementation never fabricates return transport prices.
 */
export interface TravelCostProvider {
  estimateReturnTransport(
    request: TravelCostEstimateRequest
  ): TravelCostEstimateResult;
}

export const defaultUnconfiguredTravelCostProvider: TravelCostProvider = {
  estimateReturnTransport() {
    return {
      status: "unknown",
      returnTransportUsd: null,
      quality: "unknown",
      note: "Return transport from your departure point is not priced in this release.",
    };
  },
};

export interface RouteFeasibilityRequest {
  readonly origin: OriginCoordinates;
  readonly destination: DestinationRecord;
}

export interface RouteFeasibilityResult {
  /** Approximate straight-line distance from representative origin/country coordinates when available. */
  readonly distanceKm: number | null;
  readonly distanceQuality: DataQuality;
  readonly transfers: number | null;
  readonly transferQuality: DataQuality;
  readonly isLongHaulByDistance: boolean | null;
  readonly note: string;
}

/**
 * Clean boundary for future flight/rail route & transfer integration.
 * Default implementation preserves unknown transfer counts rather than guessing connections.
 */
export interface RouteFeasibilityProvider {
  assessRoute(request: RouteFeasibilityRequest): RouteFeasibilityResult;
}

export const COUNTRY_CENTROID_COORDS: Readonly<
  Record<string, { readonly lat: number; readonly lon: number }>
> = {
  IN: { lat: 21.1458, lon: 79.0882 },
  GB: { lat: 53.4808, lon: -2.2426 },
  US: { lat: 39.8283, lon: -98.5795 },
  CA: { lat: 45.4215, lon: -75.6972 },
  AU: { lat: -33.8688, lon: 151.2093 },
  SG: { lat: 1.3521, lon: 103.8198 },
  AE: { lat: 25.2048, lon: 55.2708 },
  JP: { lat: 35.6762, lon: 139.6503 },
  DE: { lat: 50.1109, lon: 8.6821 },
  FR: { lat: 48.8566, lon: 2.3522 },
  CH: { lat: 47.3769, lon: 8.5417 },
  NL: { lat: 52.3676, lon: 4.9041 },
  IT: { lat: 41.9028, lon: 12.4964 },
  ES: { lat: 40.4168, lon: -3.7038 },
  PT: { lat: 38.7223, lon: -9.1393 },
  TH: { lat: 13.7563, lon: 100.5018 },
  ID: { lat: -6.2088, lon: 106.8456 },
  NZ: { lat: -36.8485, lon: 174.7633 },
  ZA: { lat: -26.2041, lon: 28.0473 },
  MX: { lat: 19.4326, lon: -99.1332 },
  PE: { lat: -12.0464, lon: -77.0428 },
  MA: { lat: 33.5731, lon: -7.5898 },
  OM: { lat: 23.588, lon: 58.3829 },
  NO: { lat: 59.9139, lon: 10.7522 },
  IS: { lat: 64.1466, lon: -21.9426 },
  SI: { lat: 46.0569, lon: 14.5058 },
  HR: { lat: 45.815, lon: 15.9819 },
  LA: { lat: 17.9757, lon: 102.6331 },
};

const CITY_COORD_HINTS: Readonly<
  Record<string, { readonly lat: number; readonly lon: number }>
> = {
  mumbai: { lat: 19.076, lon: 72.8777 },
  "new delhi": { lat: 28.6139, lon: 77.209 },
  delhi: { lat: 28.6139, lon: 77.209 },
  bengaluru: { lat: 12.9716, lon: 77.5946 },
  bangalore: { lat: 12.9716, lon: 77.5946 },
  chennai: { lat: 13.0827, lon: 80.2707 },
  kolkata: { lat: 22.5726, lon: 88.3639 },
  hyderabad: { lat: 17.385, lon: 78.4867 },
  pune: { lat: 18.5204, lon: 73.8567 },
  london: { lat: 51.5072, lon: -0.1276 },
  manchester: { lat: 53.4808, lon: -2.2426 },
  edinburgh: { lat: 55.9533, lon: -3.1883 },
  "new york": { lat: 40.7128, lon: -74.006 },
  "san francisco": { lat: 37.7749, lon: -122.4194 },
  "los angeles": { lat: 34.0522, lon: -118.2437 },
  chicago: { lat: 41.8781, lon: -87.6298 },
  toronto: { lat: 43.6532, lon: -79.3832 },
  vancouver: { lat: 49.2827, lon: -123.1207 },
  sydney: { lat: -33.8688, lon: 151.2093 },
  melbourne: { lat: -37.8136, lon: 144.9631 },
  singapore: { lat: 1.3521, lon: 103.8198 },
  dubai: { lat: 25.2048, lon: 55.2708 },
  tokyo: { lat: 35.6762, lon: 139.6503 },
  paris: { lat: 48.8566, lon: 2.3522 },
  zurich: { lat: 47.3769, lon: 8.5417 },
  frankfurt: { lat: 50.1109, lon: 8.6821 },
};

export function haversineDistanceKm(
  a: { readonly lat: number; readonly lon: number },
  b: { readonly lat: number; readonly lon: number }
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const r = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const sinLat = Math.sin(dLat / 2);
  const sinLon = Math.sin(dLon / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLon * sinLon;
  return Math.round(2 * r * Math.asin(Math.min(1, Math.sqrt(h))));
}

export function createDistanceOnlyRouteFeasibilityProvider(
  longHaulDistanceKm: number
): RouteFeasibilityProvider {
  return {
    assessRoute({ origin, destination }) {
      const cityKey = origin.cityLabel.trim().toLowerCase();
      const originPoint =
        CITY_COORD_HINTS[cityKey] ??
        COUNTRY_CENTROID_COORDS[origin.countryIso] ??
        null;

      if (!originPoint) {
        return {
          distanceKm: null,
          distanceQuality: "unknown",
          transfers: null,
          transferQuality: "unknown",
          isLongHaulByDistance: null,
          note: "Route distance and flight connections from your origin require external route data.",
        };
      }

      const distanceKm = haversineDistanceKm(
        originPoint,
        destination.identity.coordinates
      );
      return {
        distanceKm,
        distanceQuality: CITY_COORD_HINTS[cityKey] ? "indicative" : "indicative",
        transfers: null,
        transferQuality: "unknown",
        isLongHaulByDistance: distanceKm > longHaulDistanceKm,
        note: "Based on straight-line distance only; live airline routes and layover counts are not integrated.",
      };
    },
  };
}
