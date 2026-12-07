"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BrandHeader } from "@/components/layout/BrandHeader";
import { QuestionShell } from "@/components/discovery/QuestionShell";
import { ReviewScreen } from "@/components/discovery/ReviewScreen";
import { BudgetStep } from "@/components/discovery/steps/BudgetStep";
import { ExperiencesStep } from "@/components/discovery/steps/ExperiencesStep";
import { NonNegotiablesStep } from "@/components/discovery/steps/NonNegotiablesStep";
import { SingleChoiceGrid } from "@/components/discovery/steps/SingleChoiceGrid";
import { StartingPointStep } from "@/components/discovery/steps/StartingPointStep";
import { SurroundingsStep } from "@/components/discovery/steps/SurroundingsStep";
import { TravelWindowStep } from "@/components/discovery/steps/TravelWindowStep";
import { INITIAL_DISCOVERY_DRAFT } from "@/lib/discovery/questionnaire-config";
import {
  COMPANION_OPTIONS,
  DISCOVERY_QUESTIONS,
  DURATION_OPTIONS,
  MOTIVATION_OPTIONS,
  TRAVEL_PACE_OPTIONS,
} from "@/lib/discovery/questions";
import type { DiscoveryDraft } from "@/lib/discovery/types";
import {
  areAllRequiredQuestionsValid,
  buildValidatedDiscoveryProfile,
  canNavigateToStep,
  getFurthestAccessibleStepIndex,
  validateQuestionStep,
} from "@/lib/discovery/validation";
import {
  requestDestinationRecommendations,
  savePendingDiscoveryProfile,
} from "@/lib/recommendations/service";

type DiscoveryViewMode = "question" | "review";

/**
 * Stateful client orchestrator for `/discover`.
 * Maintains one source of truth (`DiscoveryDraft`) across all 10 steps,
 * enforces forward-jump protection, preserves answers on Back navigation,
 * and hands the validated `DiscoveryProfile` to the recommendation boundary.
 */
export function DiscoveryExperience() {
  const router = useRouter();
  const [draft, setDraft] = useState<DiscoveryDraft>(INITIAL_DISCOVERY_DRAFT);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<DiscoveryViewMode>("question");
  const [editingFromReview, setEditingFromReview] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const activeQuestion = DISCOVERY_QUESTIONS[stepIndex];
  const furthestAccessibleStep = getFurthestAccessibleStepIndex(draft);

  function updateDraft(updater: (prev: DiscoveryDraft) => DiscoveryDraft) {
    setDraft(updater);
    if (validationError) setValidationError(null);
    if (submitError) setSubmitError(null);
  }

  function handleSelectStep(targetIndex: number) {
    if (!canNavigateToStep(targetIndex, draft)) return;
    setValidationError(null);
    setViewMode("question");
    setStepIndex(targetIndex);
  }

  function handleBack() {
    setValidationError(null);
    if (stepIndex === 0) {
      router.push("/");
      return;
    }
    setStepIndex((prev) => Math.max(0, prev - 1));
  }

  function handleContinue() {
    const check = validateQuestionStep(activeQuestion.id, draft);
    if (!check.valid) {
      setValidationError(check.message ?? "Please complete this question.");
      return;
    }

    setValidationError(null);

    if (stepIndex < DISCOVERY_QUESTIONS.length - 1) {
      setStepIndex((prev) => prev + 1);
      return;
    }

    setEditingFromReview(false);
    setViewMode("review");
  }

  function handleReturnToReview() {
    const check = validateQuestionStep(activeQuestion.id, draft);
    if (!check.valid) {
      setValidationError(check.message ?? "Please complete this question.");
      return;
    }
    if (!areAllRequiredQuestionsValid(draft)) {
      const firstIncomplete = getFurthestAccessibleStepIndex(draft);
      setStepIndex(firstIncomplete);
      setEditingFromReview(false);
      setValidationError(
        "Please complete the remaining required question before reviewing."
      );
      return;
    }

    setValidationError(null);
    setEditingFromReview(false);
    setViewMode("review");
  }

  function handleEditFromReview(targetIndex: number) {
    setValidationError(null);
    setSubmitError(null);
    setEditingFromReview(true);
    setStepIndex(targetIndex);
    setViewMode("question");
  }

  async function handleSubmitProfile() {
    const outcome = buildValidatedDiscoveryProfile(draft);
    if (!outcome.ok) {
      const firstInvalidIndex = DISCOVERY_QUESTIONS.findIndex(
        (q) => outcome.errors[q.id]
      );
      if (firstInvalidIndex >= 0) {
        const failedQuestion = DISCOVERY_QUESTIONS[firstInvalidIndex];
        setStepIndex(firstInvalidIndex);
        setViewMode("question");
        setEditingFromReview(false);
        setValidationError(
          outcome.errors[failedQuestion.id] ??
            "Please check your response before continuing."
        );
      } else {
        setSubmitError(
          "Please verify that all required questions are completed."
        );
      }
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await requestDestinationRecommendations(outcome.profile);
      savePendingDiscoveryProfile(response.profile);
      router.push("/recommendations");
    } catch {
      setSubmitError(
        "Unable to hand off your discovery profile right now. Please try again."
      );
      setIsSubmitting(false);
    }
  }

  function renderActiveQuestionControls() {
    switch (activeQuestion.id) {
      case "starting-point":
        return (
          <StartingPointStep
            value={draft.departureLocation}
            onChange={(departureLocation) =>
              updateDraft((prev) => ({ ...prev, departureLocation }))
            }
            onSubmitStep={handleContinue}
          />
        );

      case "travel-window":
        return (
          <TravelWindowStep
            value={draft.travelWindow}
            onChange={(travelWindow) =>
              updateDraft((prev) => ({ ...prev, travelWindow }))
            }
          />
        );

      case "available-time":
        return (
          <SingleChoiceGrid
            options={DURATION_OPTIONS}
            value={draft.duration}
            onChange={(duration) =>
              updateDraft((prev) => ({ ...prev, duration }))
            }
            ariaLabel="Available trip duration"
          />
        );

      case "budget":
        return (
          <BudgetStep
            value={draft.budget}
            onChange={(budget) => updateDraft((prev) => ({ ...prev, budget }))}
            onSubmitStep={handleContinue}
          />
        );

      case "travel-companions":
        return (
          <SingleChoiceGrid
            options={COMPANION_OPTIONS}
            value={draft.companions}
            onChange={(companions) =>
              updateDraft((prev) => ({ ...prev, companions }))
            }
            ariaLabel="Travel companions"
          />
        );

      case "primary-motivation":
        return (
          <SingleChoiceGrid
            options={MOTIVATION_OPTIONS}
            value={draft.motivation}
            onChange={(motivation) =>
              updateDraft((prev) => ({ ...prev, motivation }))
            }
            ariaLabel="Primary motivation"
          />
        );

      case "preferred-surroundings":
        return (
          <SurroundingsStep
            value={draft.surroundings}
            onChange={(surroundings) =>
              updateDraft((prev) => ({ ...prev, surroundings }))
            }
          />
        );

      case "desired-experiences":
        return (
          <ExperiencesStep
            value={draft.experiences}
            onChange={(experiences) =>
              updateDraft((prev) => ({ ...prev, experiences }))
            }
          />
        );

      case "travel-rhythm":
        return (
          <SingleChoiceGrid
            options={TRAVEL_PACE_OPTIONS}
            value={draft.travelPace}
            onChange={(travelPace) =>
              updateDraft((prev) => ({ ...prev, travelPace }))
            }
            ariaLabel="Travel rhythm"
            columns={1}
          />
        );

      case "non-negotiables":
        return (
          <NonNegotiablesStep
            value={draft.nonNegotiables}
            onChange={(nonNegotiables) =>
              updateDraft((prev) => ({ ...prev, nonNegotiables }))
            }
          />
        );
    }
  }

  const headerStatus =
    viewMode === "review"
      ? "Review brief"
      : `Step ${String(activeQuestion.stepNumber).padStart(2, "0")} of ${DISCOVERY_QUESTIONS.length}`;

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <BrandHeader
        variant="editorial"
        rightSlot={
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            {headerStatus}
          </span>
        }
      />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-6 sm:px-8 sm:py-10">
        {viewMode === "review" ? (
          <ReviewScreen
            draft={draft}
            isSubmitting={isSubmitting}
            submitError={submitError}
            onEditQuestion={handleEditFromReview}
            onBackToLastQuestion={() => {
              setEditingFromReview(false);
              setStepIndex(DISCOVERY_QUESTIONS.length - 1);
              setViewMode("question");
            }}
            onSubmit={handleSubmitProfile}
          />
        ) : (
          <QuestionShell
            question={activeQuestion}
            stepIndex={stepIndex}
            furthestAccessibleStep={furthestAccessibleStep}
            validationError={validationError}
            editingFromReview={
              editingFromReview && areAllRequiredQuestionsValid(draft)
            }
            onSelectStep={handleSelectStep}
            onBack={handleBack}
            onContinue={handleContinue}
            onReturnToReview={handleReturnToReview}
          >
            {renderActiveQuestionControls()}
          </QuestionShell>
        )}
      </main>
    </div>
  );
}
