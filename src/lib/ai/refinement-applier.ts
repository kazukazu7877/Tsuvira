import {
  CLIMATE_CONSTRAINT_OPTIONS,
  DESTINATION_SCOPE_OPTIONS,
  DURATION_OPTIONS,
  ENVIRONMENT_CONSTRAINT_OPTIONS,
  EXPERIENCE_OPTIONS,
  MOTIVATION_OPTIONS,
  SURROUNDINGS_OPTIONS,
  TRAVEL_PACE_OPTIONS,
} from "@/lib/discovery/questions";
import {
  MAX_EXPERIENCES_SELECTIONS,
  MAX_SURROUNDINGS_SELECTIONS,
} from "@/lib/discovery/questionnaire-config";
import type {
  ClimateConstraint,
  DestinationScopeConstraint,
  DiscoveryProfile,
  DurationOption,
  EnvironmentConstraint,
  ExperienceOption,
  MotivationOption,
  SurroundingsOption,
  TravelPaceOption,
} from "@/lib/discovery/types";
import type { AiProposedChangeItem } from "@/lib/ai/schemas";

const VALID_ENV = new Set<string>(ENVIRONMENT_CONSTRAINT_OPTIONS.map((o) => o.value));
const VALID_CLIMATE = new Set<string>(CLIMATE_CONSTRAINT_OPTIONS.map((o) => o.value));
const VALID_MOTIVATION = new Set<string>(MOTIVATION_OPTIONS.map((o) => o.value));
const VALID_SURROUNDINGS = new Set<string>(SURROUNDINGS_OPTIONS.map((o) => o.value));
const VALID_EXPERIENCES = new Set<string>(EXPERIENCE_OPTIONS.map((o) => o.value));
const VALID_PACE = new Set<string>(TRAVEL_PACE_OPTIONS.map((o) => o.value));
const VALID_DURATION = new Set<string>(DURATION_OPTIONS.map((o) => o.value));
const VALID_SCOPE = new Set<string>(DESTINATION_SCOPE_OPTIONS.map((o) => o.value));

export interface ValidatedRefinementProposal {
  readonly change: AiProposedChangeItem;
  readonly beforeSummary: string;
  readonly afterSummary: string;
}

export function isSupportedRefinementChange(
  change: AiProposedChangeItem,
  profile: DiscoveryProfile
): boolean {
  switch (change.field) {
    case "environment":
      return Boolean(change.value && VALID_ENV.has(change.value));
    case "climate":
      return Boolean(change.value && VALID_CLIMATE.has(change.value));
    case "motivation":
      return change.action === "set" && Boolean(change.value && VALID_MOTIVATION.has(change.value));
    case "surroundings":
      return Boolean(change.value && VALID_SURROUNDINGS.has(change.value));
    case "experiences":
      return Boolean(change.value && VALID_EXPERIENCES.has(change.value));
    case "travelPace":
      return change.action === "set" && Boolean(change.value && VALID_PACE.has(change.value));
    case "duration":
      return change.action === "set" && Boolean(change.value && VALID_DURATION.has(change.value));
    case "destinationScope":
      return (
        (change.action === "set" && Boolean(change.value && VALID_SCOPE.has(change.value))) ||
        change.action === "remove"
      );
    case "budget":
      if (change.action === "lower-budget") {
        return !profile.budget.flexible && (profile.budget.amount ?? 0) > 0;
      }
      return change.action === "make-budget-flexible";
    default:
      return false;
  }
}

function describeFieldValue(
  field: AiProposedChangeItem["field"],
  profile: DiscoveryProfile
): string {
  switch (field) {
    case "environment":
      return profile.nonNegotiables.environment.length > 0
        ? profile.nonNegotiables.environment.join(", ")
        : "None selected";
    case "climate":
      return profile.nonNegotiables.climate.length > 0
        ? profile.nonNegotiables.climate.join(", ")
        : "None selected";
    case "motivation":
      return MOTIVATION_OPTIONS.find((o) => o.value === profile.motivation)?.label ?? profile.motivation;
    case "surroundings":
      return profile.surroundings
        .map((v) => SURROUNDINGS_OPTIONS.find((o) => o.value === v)?.label ?? v)
        .join(", ");
    case "experiences":
      return profile.experiences
        .map((v) => EXPERIENCE_OPTIONS.find((o) => o.value === v)?.label ?? v)
        .join(", ");
    case "travelPace":
      return TRAVEL_PACE_OPTIONS.find((o) => o.value === profile.travelPace)?.label ?? profile.travelPace;
    case "duration":
      return DURATION_OPTIONS.find((o) => o.value === profile.duration)?.label ?? profile.duration;
    case "destinationScope":
      return profile.nonNegotiables.destinationScope
        ? (DESTINATION_SCOPE_OPTIONS.find((o) => o.value === profile.nonNegotiables.destinationScope)?.label ?? profile.nonNegotiables.destinationScope)
        : "Open (domestic or international)";
    case "budget":
      return profile.budget.flexible
        ? "Flexible"
        : `${profile.budget.currency} ${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(profile.budget.amount ?? 0)}`;
  }
}

export function applyRefinementChangesToProfile(
  original: DiscoveryProfile,
  changes: readonly AiProposedChangeItem[]
): DiscoveryProfile {
  const next: DiscoveryProfile = {
    ...original,
    travelWindow: { ...original.travelWindow, months: [...original.travelWindow.months] },
    budget: { ...original.budget },
    surroundings: [...original.surroundings],
    experiences: [...original.experiences],
    nonNegotiables: {
      destinationScope: original.nonNegotiables.destinationScope,
      climate: [...original.nonNegotiables.climate],
      environment: [...original.nonNegotiables.environment],
    },
  };

  for (const change of changes) {
    if (!isSupportedRefinementChange(change, next)) continue;

    switch (change.field) {
      case "environment": {
        const val = change.value as EnvironmentConstraint;
        if (change.action === "remove") {
          next.nonNegotiables.environment = next.nonNegotiables.environment.filter((v) => v !== val);
        } else if (!next.nonNegotiables.environment.includes(val)) {
          next.nonNegotiables.environment = [...next.nonNegotiables.environment, val];
        }
        break;
      }

      case "climate": {
        const val = change.value as ClimateConstraint;
        if (change.action === "remove") {
          next.nonNegotiables.climate = next.nonNegotiables.climate.filter((v) => v !== val);
        } else if (!next.nonNegotiables.climate.includes(val)) {
          next.nonNegotiables.climate = [...next.nonNegotiables.climate, val];
        }
        break;
      }

      case "motivation":
        next.motivation = change.value as MotivationOption;
        break;

      case "surroundings": {
        const val = change.value as SurroundingsOption;
        if (change.action === "remove" && next.surroundings.length > 1) {
          next.surroundings = next.surroundings.filter((v) => v !== val);
        } else if (!next.surroundings.includes(val)) {
          const updated = [...next.surroundings, val];
          next.surroundings =
            updated.length > MAX_SURROUNDINGS_SELECTIONS
              ? updated.slice(updated.length - MAX_SURROUNDINGS_SELECTIONS)
              : updated;
        }
        break;
      }

      case "experiences": {
        const val = change.value as ExperienceOption;
        if (change.action === "remove" && next.experiences.length > 1) {
          next.experiences = next.experiences.filter((v) => v !== val);
        } else if (!next.experiences.includes(val)) {
          const updated = [...next.experiences, val];
          next.experiences =
            updated.length > MAX_EXPERIENCES_SELECTIONS
              ? updated.slice(updated.length - MAX_EXPERIENCES_SELECTIONS)
              : updated;
        }
        break;
      }

      case "travelPace":
        next.travelPace = change.value as TravelPaceOption;
        break;

      case "duration":
        next.duration = change.value as DurationOption;
        break;

      case "destinationScope":
        next.nonNegotiables.destinationScope =
          change.action === "remove"
            ? null
            : (change.value as DestinationScopeConstraint);
        break;

      case "budget":
        if (change.action === "make-budget-flexible") {
          next.budget = { ...next.budget, flexible: true, amount: null };
        } else if (
          change.action === "lower-budget" &&
          !next.budget.flexible &&
          next.budget.amount !== null
        ) {
          const factor = change.budgetFactor ?? 0.75;
          const adjusted = Math.max(50, Math.round(next.budget.amount * factor));
          next.budget = { ...next.budget, amount: adjusted };
        }
        break;
    }
  }

  return next;
}

export function buildValidatedRefinementProposals(
  profile: DiscoveryProfile,
  rawChanges: readonly AiProposedChangeItem[]
): ValidatedRefinementProposal[] {
  const validChanges = rawChanges.filter((c) => isSupportedRefinementChange(c, profile));
  return validChanges.map((change) => {
    const previewProfile = applyRefinementChangesToProfile(profile, [change]);
    return {
      change,
      beforeSummary: describeFieldValue(change.field, profile),
      afterSummary: describeFieldValue(change.field, previewProfile),
    };
  });
}
