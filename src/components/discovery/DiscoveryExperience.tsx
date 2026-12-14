"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouteTransition } from "@/components/layout/AppShell";
import { QuestionShell } from "@/components/discovery/QuestionShell";
import {
  ReviewScreen,
  type ReviewSubmissionState,
} from "@/components/discovery/ReviewScreen";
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
  discoveryProfileToDraft,
  getDiscoverySessionSnapshot,
  readDiscoveryDraft,
  readPendingDiscoveryProfile,
  requestDestinationRecommendations,
  saveDiscoveryDraft,
  savePendingDiscoveryProfile,
  subscribeDiscoverySession,
} from "@/lib/recommendations/service";

type DiscoveryViewMode = "question" | "review";

const RECOMMENDATION_REQUEST_TIMEOUT_MS = 8000;

/**
 * Stateful client orchestrator for `/discover`.
 * Preserves in-progress answers across logo-to-home navigation and
 * "Adjust preferences" returns from `/recommendations`, resets cleanly on
 * "Start a new discovery", and uses an abortable, timeout-guarded state
 * machine so submissions can never block or trap the user.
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
  const { navigate } = useRouteTransition();
  const [draft, setDraft] = useState<DiscoveryDraft>(INITIAL_DISCOVERY_DRAFT);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [viewMode, setViewMode] = useState<DiscoveryViewMode>("question");
  const [editingFromReview, setEditingFromReview] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<ReviewSubmissionState>("idle");

  const abortControllerRef = useRef<AbortController | null>(null);
  const submitSeqRef = useRef<number>(0);

  // Hydrate previously saved answers / "Adjust preferences" brief cleanly after mount
  useEffect(() => {
    let active = true;

    async function hydrateSavedBrief() {
      const savedDraft = readDiscoveryDraft();
      const savedProfile = readPendingDiscoveryProfile();
      const restored =
        savedDraft ?? (savedProfile ? discoveryProfileToDraft(savedProfile) : null);

      if (!active || !restored) return;
      setDraft(restored);
      setSubmitState("idle");
      setSubmitError(null);

      if (savedProfile && areAllRequiredQuestionsValid(restored)) {
        setStepIndex(DISCOVERY_QUESTIONS.length - 1);
        setViewMode("review");
      } else {
        setStepIndex(getFurthestAccessibleStepIndex(restored));
      }
    }

    hydrateSavedBrief();

    return () => {
      active = false;
      abortControllerRef.current?.abort();
      abortControllerRef.current = null;
    };
  }, []);

  const activeQuestion = DISCOVERY_QUESTIONS[stepIndex];
  const furthestAccessibleStep = getFurthestAccessibleStepIndex(draft);

  function cancelPendingSubmit() {
    submitSeqRef.current += 1;
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setSubmitState("idle");
  }

  function updateDraft(updater: (prev: DiscoveryDraft) => DiscoveryDraft) {
    setDraft((prev) => {
      const next = updater(prev);
      saveDiscoveryDraft(next);
      return next;
    });
    if (validationError) setValidationError(null);
    if (submitError) setSubmitError(null);
    if (submitState !== "idle") cancelPendingSubmit();
  }

  function handleSelectStep(targetIndex: number) {
    if (!canNavigateToStep(targetIndex, draft)) return;
    if (submitState === "updating") cancelPendingSubmit();
    setDirection(targetIndex < stepIndex ? "backward" : "forward");
    setValidationError(null);
    setViewMode("question");
    setStepIndex(targetIndex);
  }

  function handleBack() {
    if (submitState === "updating") cancelPendingSubmit();
    setValidationError(null);
    if (stepIndex === 0) {
      navigate("/");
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
    saveDiscoveryDraft(draft);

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
    saveDiscoveryDraft(draft);
    setViewMode("review");
  }

  function handleEditFromReview(targetIndex: number) {
    if (submitState === "updating") cancelPendingSubmit();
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
        setSubmitState("error");
      }
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    const seq = ++submitSeqRef.current;

    setSubmitState("updating");
    setSubmitError(null);

    let timeoutId: number | undefined;
    try {
      const response = await Promise.race([
        requestDestinationRecommendations(outcome.profile, {
          signal: controller.signal,
        }),
        new Promise<never>((_, reject) => {
          timeoutId = window.setTimeout(() => {
            controller.abort(new DOMException("Timed out", "TimeoutError"));
            reject(new DOMException("Request timed out", "TimeoutError"));
          }, RECOMMENDATION_REQUEST_TIMEOUT_MS);
        }),
      ]);

      if (controller.signal.aborted || seq !== submitSeqRef.current) return;

      saveDiscoveryDraft(draft);
      savePendingDiscoveryProfile(response.profile);
      setSubmitState("idle");
      navigate("/recommendations");
    } catch (err) {
      if (seq !== submitSeqRef.current) return;
      if (err instanceof DOMException && err.name === "AbortError") {
        setSubmitState("idle");
        return;
      }

      setSubmitError(
        "Unable to update destinations right now. Your answers remain intact—retry or continue editing."
      );
      setSubmitState("error");
    } finally {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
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

  return (
    <main className="w-full flex-1 bg-pale-blue">
      <div className="mx-auto flex min-h-full w-full max-w-[74rem] flex-col justify-center px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
        {viewMode === "review" ? (
          <ReviewScreen
            draft={draft}
            submitState={submitState}
            submitError={submitError}
            onEditQuestion={handleEditFromReview}
            onBackToLastQuestion={() => {
              if (submitState === "updating") cancelPendingSubmit();
              setDirection("backward");
              setEditingFromReview(false);
              setStepIndex(DISCOVERY_QUESTIONS.length - 1);
              setViewMode("question");
            }}
            onSubmit={handleSubmitProfile}
            onCancelSubmit={cancelPendingSubmit}
          />
        ) : (
          <QuestionShell
            question={activeQuestion}
            stepIndex={stepIndex}
            furthestAccessibleStep={furthestAccessibleStep}
            direction={direction}
            validationError={validationError}
            selectedSurroundings={draft.surroundings}
            selectedMotivation={draft.motivation}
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
      </div>
    </main>
  );
}
