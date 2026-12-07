export interface OriginResolutionSuccess {
  readonly resolved: true;
  readonly normalizedInput: string;
  readonly cityLabel: string;
  readonly countryName: string;
  readonly countryIso: string;
}

export interface OriginResolutionFailure {
  readonly resolved: false;
  readonly normalizedInput: string;
  readonly reason: "empty" | "missing-or-ambiguous-country" | "subdivision-only";
  readonly message: string;
}

export type OriginResolutionResult =
  | OriginResolutionSuccess
  | OriginResolutionFailure;

const SOVEREIGN_CITY_STATES = new Map<string, { iso: string; name: string }>([
  ["singapore", { iso: "SG", name: "Singapore" }],
  ["monaco", { iso: "MC", name: "Monaco" }],
  ["vatican city", { iso: "VA", name: "Vatican City" }],
  ["san marino", { iso: "SM", name: "San Marino" }],
  ["luxembourg city", { iso: "LU", name: "Luxembourg" }],
  ["hong kong", { iso: "HK", name: "Hong Kong" }],
  ["macau", { iso: "MO", name: "Macao" }],
  ["macao", { iso: "MO", name: "Macao" }],
]);

const SUBDIVISION_CODES = new Set([
  // US states & DC
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA", "HI", "ID", "IL",
  "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT",
  "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI",
  "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY", "DC",
  // Canadian provinces & territories
  "AB", "BC", "MB", "NB", "NL", "NS", "NT", "NU", "ON", "PE", "QC", "SK", "YT",
  // Australian states & territories
  "NSW", "VIC", "QLD", "SA", "WA", "TAS", "NT", "ACT",
]);

const COUNTRY_ALIASES = new Map<string, string>([
  ["uk", "GB"],
  ["u k", "GB"],
  ["united kingdom", "GB"],
  ["great britain", "GB"],
  ["britain", "GB"],
  ["england", "GB"],
  ["scotland", "GB"],
  ["wales", "GB"],
  ["northern ireland", "GB"],
  ["usa", "US"],
  ["u s a", "US"],
  ["us", "US"],
  ["u s", "US"],
  ["united states", "US"],
  ["united states of america", "US"],
  ["uae", "AE"],
  ["u a e", "AE"],
  ["united arab emirates", "AE"],
  ["south korea", "KR"],
  ["republic of korea", "KR"],
  ["north korea", "KP"],
  ["czech republic", "CZ"],
  ["czechia", "CZ"],
  ["vietnam", "VN"],
  ["viet nam", "VN"],
  ["turkiye", "TR"],
  ["turkey", "TR"],
  ["russia", "RU"],
  ["russian federation", "RU"],
  ["the netherlands", "NL"],
  ["netherlands", "NL"],
  ["holland", "NL"],
  ["taiwan", "TW"],
  ["hong kong", "HK"],
  ["hong kong sar", "HK"],
  ["macau", "MO"],
  ["macao", "MO"],
  ["laos", "LA"],
  ["lao pdr", "LA"],
  ["lao peoples democratic republic", "LA"],
  ["iran", "IR"],
  ["syria", "SY"],
  ["tanzania", "TZ"],
  ["bolivia", "BO"],
  ["venezuela", "VE"],
  ["moldova", "MD"],
  ["brunei", "BN"],
  ["palestine", "PS"],
  ["ivory coast", "CI"],
  ["cote divoire", "CI"],
  ["cabo verde", "CV"],
  ["cape verde", "CV"],
  ["eswatini", "SZ"],
  ["north macedonia", "MK"],
  ["republic of ireland", "IE"],
  ["new zealand", "NZ"],
  ["aotearoa", "NZ"],
  ["south africa", "ZA"],
  ["saudi arabia", "SA"],
  ["ksa", "SA"],
  ["sri lanka", "LK"],
  ["costa rica", "CR"],
  ["puerto rico", "PR"],
]);

function normalizeText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[.’']/g, "")
    .replace(/\./g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function buildCountryLookup(): {
  nameToIso: Map<string, string>;
  isoToDisplayName: Map<string, string>;
} {
  const nameToIso = new Map<string, string>(COUNTRY_ALIASES);
  const isoToDisplayName = new Map<string, string>();
  const displayNames = new Intl.DisplayNames(["en"], { type: "region" });

  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  for (let i = 0; i < letters.length; i++) {
    for (let j = 0; j < letters.length; j++) {
      const code = letters[i] + letters[j];
      try {
        const label = displayNames.of(code);
        if (!label || label === code) continue;
        // Skip macro/UN numeric-style names if any slipped through and preserve standard sovereign/region codes
        if (label.toLowerCase().includes("unknown region")) continue;
        isoToDisplayName.set(code, label);
        const norm = normalizeText(label);
        if (!nameToIso.has(norm)) {
          nameToIso.set(norm, code);
        }
      } catch {
        // Ignore invalid alpha pairs
      }
    }
  }

  // Ensure clear canonical display names for common acronyms
  isoToDisplayName.set("GB", "United Kingdom");
  isoToDisplayName.set("US", "United States");
  isoToDisplayName.set("AE", "United Arab Emirates");

  return { nameToIso, isoToDisplayName };
}

const COUNTRY_LOOKUP = buildCountryLookup();

/**
 * Deterministically resolves a user-entered departure location (Q01) to an
 * ISO 3166-1 alpha-2 country code without using IP lookup or guesswork.
 * City-only entries (except sovereign city-states like Singapore) or trailing
 * state/province codes without a country cleanly fail with guidance.
 */
export function resolveOriginLocation(rawInput: string): OriginResolutionResult {
  const trimmed = rawInput.trim().replace(/\s+/g, " ");
  if (trimmed.length < 2) {
    return {
      resolved: false,
      normalizedInput: trimmed,
      reason: "empty",
      message: "Please enter your departure city and country to continue.",
    };
  }

  // Split comma, slash, dash-separated, or parenthetical parts from right to left
  const expanded = trimmed.replace(/\(([^)]+)\)/g, ", $1");
  const segments = expanded
    .split(/[,/|;]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (segments.length >= 2) {
    const lastRaw = segments[segments.length - 1];
    const lastNorm = normalizeText(lastRaw);
    const upperLast = lastRaw.trim().toUpperCase();

    // Explicit guard: do not let state/province codes ("CA", "IN", "WA", "ON") silently map to countries.
    if (SUBDIVISION_CODES.has(upperLast) && upperLast !== "US" && upperLast !== "UK") {
      return {
        resolved: false,
        normalizedInput: trimmed,
        reason: "subdivision-only",
        message:
          "Please include your full country name after the state or province (for example, Los Angeles, USA or Vancouver, Canada).",
      };
    }

    const matchedIso = COUNTRY_LOOKUP.nameToIso.get(lastNorm);
    if (matchedIso) {
      const cityParts = segments.slice(0, -1).join(", ");
      if (cityParts.length < 2) {
        return {
          resolved: false,
          normalizedInput: trimmed,
          reason: "missing-or-ambiguous-country",
          message:
            "Please include both your departure city and country (for example, Mumbai, India or London, UK).",
        };
      }
      return {
        resolved: true,
        normalizedInput: trimmed,
        cityLabel: cityParts,
        countryName: COUNTRY_LOOKUP.isoToDisplayName.get(matchedIso) ?? lastRaw,
        countryIso: matchedIso,
      };
    }

    // Check if second-to-last + last was "City, State Country" (no comma before country)
    const spaceSplitLast = lastNorm.split(" ");
    if (spaceSplitLast.length >= 2) {
      for (let len = Math.min(4, spaceSplitLast.length); len >= 1; len--) {
        const candidate = spaceSplitLast.slice(-len).join(" ");
        const iso = COUNTRY_LOOKUP.nameToIso.get(candidate);
        if (iso) {
          return {
            resolved: true,
            normalizedInput: trimmed,
            cityLabel: segments[0],
            countryName: COUNTRY_LOOKUP.isoToDisplayName.get(iso) ?? candidate,
            countryIso: iso,
          };
        }
      }
    }
  }

  // Single-segment check: only sovereign city-states or explicit multi-token "City Country" with unambiguous multi-word/name match
  const wholeNorm = normalizeText(trimmed);
  const sovereign = SOVEREIGN_CITY_STATES.get(wholeNorm);
  if (sovereign) {
    return {
      resolved: true,
      normalizedInput: trimmed,
      cityLabel: trimmed,
      countryName: sovereign.name,
      countryIso: sovereign.iso,
    };
  }

  // Allow "Mumbai India" / "London UK" (space-separated without comma), requiring unambiguous city prefix + full country suffix
  const words = wholeNorm.split(" ");
  if (words.length >= 2) {
    for (let len = Math.min(4, words.length - 1); len >= 1; len--) {
      const suffixWords = words.slice(-len);
      const candidateCountry = suffixWords.join(" ");
      // Only match unambiguous multi-letter names or UK/USA/UAE (not "in"/"co"/"or" prepositions or 2-letter codes)
      if (candidateCountry.length < 3 && !["uk", "us"].includes(candidateCountry)) {
        continue;
      }
      // Avoid matching "New York US" accidentally? "us" after a 2-word city is usually US, though safer to only match "uk" / "usa" / "uae" or len >= 4 unless comma-separated
      if (candidateCountry === "us" && segments.length === 1) continue;
      const iso = COUNTRY_LOOKUP.nameToIso.get(candidateCountry);
      if (iso) {
        const rawWords = trimmed.split(/\s+/);
        const cityLabel = rawWords.slice(0, rawWords.length - len).join(" ");
        if (cityLabel.length >= 2) {
          return {
            resolved: true,
            normalizedInput: trimmed,
            cityLabel,
            countryName: COUNTRY_LOOKUP.isoToDisplayName.get(iso) ?? candidateCountry,
            countryIso: iso,
          };
        }
      }
    }
  }

  return {
    resolved: false,
    normalizedInput: trimmed,
    reason: "missing-or-ambiguous-country",
    message:
      "Please enter both your departure city and country (for example, Mumbai, India or London, UK) so domestic and international routes stay accurate.",
  };
}
