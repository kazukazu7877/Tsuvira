"use client";

import { useState, useSyncExternalStore } from "react";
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
  getDiscoverySessionSnapshot,
  requestDestinationRecommendations,
  savePendingDiscoveryProfile,
  subscribeDiscoverySession,
} from "@/lib/recommendations/service";

type DiscoveryViewMode = "question" | "review";

/**
 * Stateful client orchestrator for `/discover`.
 * Subscribes to discovery session version so clicking "Start a new discovery"
 * cleanly resets to Question 01 even when Next.js <Activity> keeps routes mounted.
 */
export function DiscoveryExperience() {
  const sessionVersion = useSyncExternalStore(
    subscribeDiscoverySession,
    getDiscoverySessionSnapshot,
    () => 0
  );

  return <DiscoveryExperienceInner key={sessionVersion} />;
}

function DiscoveryExperienceInner() {
  const router = useRouter();
  const [draft, setDraft] = useState<DiscoveryDraft>(INITIAL_DISCOVERY_DRAFT);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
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
    setDirection(targetIndex < stepIndex ? "backward" : "forward");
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
    setDirection("backward");
    setStepIndex((prev) => Math.max(0, prev - 1));
  }

  function handleContinue() {
    const check = validateQuestionStep(activeQuestion.id, draft);
    if (!check.valid) {
      setValidationError(check.message ?? "Please complete this question.");
      return;
    }

    setValidationError(null);
    setDirection("forward");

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
      setDirection("backward");
      setStepIndex(firstIncomplete);
      setEditingFromReview(false);
      setValidationError(
        "Please complete the remaining required question before reviewing."
      );
      return;
    }

    setValidationError(null);
    setDirection("forward");
    setEditingFromReview(false);
    setViewMode("review");
  }

  function handleEditFromReview(targetIndex: number) {
    setValidationError(null);
    setSubmitError(null);
    setDirection("backward");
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
        setDirection("backward");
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
        "Unable to continue right now. Please try again in a moment."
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
      ? "Journey review"
      : `Step ${String(activeQuestion.stepNumber).padStart(2, "0")} of ${DISCOVERY_QUESTIONS.length}`;

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <BrandHeader
        variant="editorial"
        rightSlot={
          <span className="text-xs font-medium tabular-nums tracking-wide text-muted-foreground">
            {headerStatus}
          </span>
        }
      />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
        {viewMode === "review" ? (
          <ReviewScreen
            draft={draft}
            isSubmitting={isSubmitting}
            submitError={submitError}
            onEditQuestion={handleEditFromReview}
            onBackToLastQuestion={() => {
              setDirection("backward");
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
            direction={direction}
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
