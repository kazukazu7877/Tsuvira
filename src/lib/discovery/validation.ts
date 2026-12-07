import {
  CURRENCY_OPTIONS,
  MAX_EXPERIENCES_SELECTIONS,
  MAX_SURROUNDINGS_SELECTIONS,
} from "@/lib/discovery/questionnaire-config";
import {
  CLIMATE_CONSTRAINT_OPTIONS,
  COMPANION_OPTIONS,
  DESTINATION_SCOPE_OPTIONS,
  DISCOVERY_QUESTIONS,
  DURATION_OPTIONS,
  ENVIRONMENT_CONSTRAINT_OPTIONS,
  EXPERIENCE_OPTIONS,
  MOTIVATION_OPTIONS,
  SURROUNDINGS_OPTIONS,
  TRAVEL_PACE_OPTIONS,
} from "@/lib/discovery/questions";
import type {
  DiscoveryDraft,
  DiscoveryProfile,
  OptionMeta,
  QuestionId,
} from "@/lib/discovery/types";
import { resolveOriginLocation } from "@/lib/discovery/origin-resolver";

export interface StepValidationResult {
  valid: boolean;
  message?: string;
}

export function validateQuestionStep(
  questionId: QuestionId,
  draft: DiscoveryDraft
): StepValidationResult {
  switch (questionId) {
    case "starting-point": {
      const origin = resolveOriginLocation(draft.departureLocation);
      if (!origin.resolved) {
        return {
          valid: false,
          message: origin.message,
        };
      }
      return { valid: true };
    }

    case "travel-window": {
      const { months, flexible } = draft.travelWindow;
      if (flexible && months.length > 0) {
        return {
          valid: false,
          message:
            "Flexible cannot be combined with individual month selections.",
        };
      }
      if (!flexible && months.length === 0) {
        return {
          valid: false,
          message: "Select at least one preferred month or choose Flexible.",
        };
      }
      return { valid: true };
    }

    case "available-time": {
      if (!draft.duration) {
        return {
          valid: false,
          message: "Select how much time you can set aside for this trip.",
        };
      }
      return { valid: true };
    }

    case "budget": {
      const { amount, currency, flexible } = draft.budget;
      if (flexible) {
        return { valid: true };
      }
      if (amount === null || !Number.isFinite(amount) || amount <= 0) {
        return {
          valid: false,
          message:
            "Enter an approximate per-person amount or select Flexible / not decided.",
        };
      }
      if (!currency) {
        return {
          valid: false,
          message: "Choose a currency for your budget.",
        };
      }
      return { valid: true };
    }

    case "travel-companions": {
      if (!draft.companions) {
        return {
          valid: false,
          message: "Select who will be joining you on this journey.",
        };
      }
      return { valid: true };
    }

    case "primary-motivation": {
      if (!draft.motivation) {
        return {
          valid: false,
          message: "Select what you most want from this journey.",
        };
      }
      return { valid: true };
    }

    case "preferred-surroundings": {
      if (draft.surroundings.length === 0) {
        return {
          valid: false,
          message: "Choose one or two preferred surroundings to continue.",
        };
      }
      if (draft.surroundings.length > MAX_SURROUNDINGS_SELECTIONS) {
        return {
          valid: false,
          message: `You may select at most ${MAX_SURROUNDINGS_SELECTIONS} surroundings.`,
        };
      }
      return { valid: true };
    }

    case "desired-experiences": {
      if (draft.experiences.length === 0) {
        return {
          valid: false,
          message: "Choose one to three experiences to continue.",
        };
      }
      if (draft.experiences.length > MAX_EXPERIENCES_SELECTIONS) {
        return {
          valid: false,
          message: `You may select at most ${MAX_EXPERIENCES_SELECTIONS} experiences.`,
        };
      }
      return { valid: true };
    }

    case "travel-rhythm": {
      if (!draft.travelPace) {
        return {
          valid: false,
          message: "Select the travel pace that feels right for your trip.",
        };
      }
      return { valid: true };
    }

    case "non-negotiables": {
      // Question 10 is optional and may be left completely blank.
      return { valid: true };
    }
  }
}

/**
 * Returns the highest step index (0..9) the user may navigate to without skipping
 * any prior required question. Ensures users cannot jump ahead past unanswered steps.
 */
export function getFurthestAccessibleStepIndex(draft: DiscoveryDraft): number {
  for (let i = 0; i < DISCOVERY_QUESTIONS.length; i += 1) {
    const question = DISCOVERY_QUESTIONS[i];
    if (question.required && !validateQuestionStep(question.id, draft).valid) {
      return i;
    }
  }
  return DISCOVERY_QUESTIONS.length - 1;
}

export function areAllRequiredQuestionsValid(draft: DiscoveryDraft): boolean {
  return DISCOVERY_QUESTIONS.every((question) => {
    if (!question.required) return true;
    return validateQuestionStep(question.id, draft).valid;
  });
}

export function canNavigateToStep(
  targetIndex: number,
  draft: DiscoveryDraft
): boolean {
  if (targetIndex < 0 || targetIndex >= DISCOVERY_QUESTIONS.length) {
    return false;
  }
  return targetIndex <= getFurthestAccessibleStepIndex(draft);
}

export type ProfileValidationOutcome =
  | { ok: true; profile: DiscoveryProfile }
  | { ok: false; errors: Partial<Record<QuestionId, string>> };

/**
 * Validates all 10 steps and converts the client draft into a clean,
 * strongly typed `DiscoveryProfile` ready for the recommendation service boundary.
 */
export function buildValidatedDiscoveryProfile(
  draft: DiscoveryDraft
): ProfileValidationOutcome {
  const errors: Partial<Record<QuestionId, string>> = {};

  for (const question of DISCOVERY_QUESTIONS) {
    const result = validateQuestionStep(question.id, draft);
    if (!result.valid && result.message) {
      errors[question.id] = result.message;
    }
  }

  if (
    Object.keys(errors).length > 0 ||
    !draft.duration ||
    !draft.companions ||
    !draft.motivation ||
    !draft.travelPace
  ) {
    return { ok: false, errors };
  }

  const origin = resolveOriginLocation(draft.departureLocation);

  const profile: DiscoveryProfile = {
    departureLocation: origin.normalizedInput,
    ...(origin.resolved
      ? {
          departureCountryIso: origin.countryIso,
          departureCountryName: origin.countryName,
        }
      : {}),
    travelWindow: {
      months: draft.travelWindow.flexible ? [] : [...draft.travelWindow.months],
      flexible: draft.travelWindow.flexible,
    },
    duration: draft.duration,
    budget: {
      amount: draft.budget.flexible ? null : draft.budget.amount,
      currency: draft.budget.currency,
      flexible: draft.budget.flexible,
      scope: "per-person-total-excluding-shopping",
    },
    companions: draft.companions,
    motivation: draft.motivation,
    surroundings: [...draft.surroundings],
    experiences: [...draft.experiences],
    travelPace: draft.travelPace,
    nonNegotiables: {
      destinationScope: draft.nonNegotiables.destinationScope,
      climate: [...draft.nonNegotiables.climate],
      environment: [...draft.nonNegotiables.environment],
    },
    submittedAt: new Date().toISOString(),
  };

  return { ok: true, profile };
}

function findOptionLabel<T extends string>(
  options: readonly OptionMeta<T>[],
  value: T | null
): string {
  if (!value) return "Not selected";
  return options.find((opt) => opt.value === value)?.label ?? value;
}

export function formatBudgetSummary(budget: DiscoveryDraft["budget"]): string {
  if (budget.flexible) {
    return "Flexible / not decided";
  }
  if (budget.amount === null || !Number.isFinite(budget.amount)) {
    return "Not entered";
  }
  const currencyMeta = CURRENCY_OPTIONS.find((c) => c.code === budget.currency);
  const formattedNumber = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(budget.amount);
  const symbol = currencyMeta ? `${currencyMeta.symbol} ` : "";
  return `${budget.currency} ${symbol}${formattedNumber} per person (excl. shopping)`;
}

export function formatQuestionAnswerSummary(
  questionId: QuestionId,
  draft: DiscoveryDraft
): string[] {
  switch (questionId) {
    case "starting-point":
      return [draft.departureLocation.trim() || "Not specified"];

    case "travel-window":
      if (draft.travelWindow.flexible) return ["Flexible"];
      return draft.travelWindow.months.length > 0
        ? [draft.travelWindow.months.join(", ")]
        : ["Not selected"];

    case "available-time":
      return [findOptionLabel(DURATION_OPTIONS, draft.duration)];

    case "budget":
      return [formatBudgetSummary(draft.budget)];

    case "travel-companions":
      return [findOptionLabel(COMPANION_OPTIONS, draft.companions)];

    case "primary-motivation":
      return [findOptionLabel(MOTIVATION_OPTIONS, draft.motivation)];

    case "preferred-surroundings":
      return draft.surroundings.length > 0
        ? draft.surroundings.map((item) =>
            findOptionLabel(SURROUNDINGS_OPTIONS, item)
          )
        : ["Not selected"];

    case "desired-experiences":
      return draft.experiences.length > 0
        ? draft.experiences.map((item) =>
            findOptionLabel(EXPERIENCE_OPTIONS, item)
          )
        : ["Not selected"];

    case "travel-rhythm":
      return [findOptionLabel(TRAVEL_PACE_OPTIONS, draft.travelPace)];

    case "non-negotiables": {
      const items: string[] = [];
      if (draft.nonNegotiables.destinationScope) {
        items.push(
          findOptionLabel(
            DESTINATION_SCOPE_OPTIONS,
            draft.nonNegotiables.destinationScope
          )
        );
      }
      for (const climate of draft.nonNegotiables.climate) {
        items.push(findOptionLabel(CLIMATE_CONSTRAINT_OPTIONS, climate));
      }
      for (const env of draft.nonNegotiables.environment) {
        items.push(findOptionLabel(ENVIRONMENT_CONSTRAINT_OPTIONS, env));
      }
      return items.length > 0 ? items : ["No non-negotiables added (open)"];
    }
  }
}
