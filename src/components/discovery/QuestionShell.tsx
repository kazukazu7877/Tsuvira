"use client";

import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Compass,
  Landmark,
  Mountain,
  Trees,
  Waves,
} from "lucide-react";
import { BlurText } from "@/components/discovery/BlurText";
import { DirectionalStepTransition } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";
import { DISCOVERY_QUESTIONS } from "@/lib/discovery/questions";
import type {
  MotivationOption,
  QuestionDefinition,
  SurroundingsOption,
} from "@/lib/discovery/types";
import { cn } from "@/lib/utils";

interface QuestionShellProps {
  question: QuestionDefinition;
  stepIndex: number;
  furthestAccessibleStep: number;
  direction: "forward" | "backward";
  validationError: string | null;
  editingFromReview: boolean;
  selectedSurroundings?: readonly SurroundingsOption[];
  selectedMotivation?: MotivationOption | null;
  onSelectStep: (index: number) => void;
  onBack: () => void;
  onContinue: () => void;
  onReturnToReview: () => void;
  children: React.ReactNode;
}

function ResponseAccentMotif({
  questionId,
  surroundings,
  motivation,
}: {
  questionId: string;
  surroundings?: readonly SurroundingsOption[];
  motivation?: MotivationOption | null;
}) {
  if (
    questionId === "preferred-surroundings" &&
    surroundings &&
    surroundings.length > 0
  ) {
    const latest = surroundings[surroundings.length - 1];
    const Icon =
      latest === "mountains" || latest === "remote-nature"
        ? Mountain
        : latest === "beaches" || latest === "islands"
          ? Waves
          : latest === "forests-lakes"
            ? Trees
            : latest === "historic-towns"
              ? Landmark
              : Building2;

    return (
      <span
        aria-hidden="true"
        className="inline-flex size-6 items-center justify-center rounded-full border border-border-strong bg-card text-atlantic transition-colors duration-200"
      >
        <Icon className="size-3.5" />
      </span>
    );
  }

  if (questionId === "primary-motivation" && motivation) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex size-6 items-center justify-center rounded-full border border-border-strong bg-card text-atlantic"
      >
        <Compass className="size-3.5" />
      </span>
    );
  }

  return null;
}

/**
 * Refined consultation shell for Q01–Q10 on pale glacier-blue paper.
 * Fits standard laptop/desktop viewports comfortably without floating panel noise.
 */
export function QuestionShell({
  question,
  stepIndex,
  furthestAccessibleStep,
  direction,
  validationError,
  editingFromReview,
  selectedSurroundings,
  selectedMotivation,
  onSelectStep,
  onBack,
  onContinue,
  onReturnToReview,
  children,
}: QuestionShellProps) {
  const formattedStep = String(question.stepNumber).padStart(2, "0");
  const totalFormatted = String(DISCOVERY_QUESTIONS.length).padStart(2, "0");

  return (
    <section
      aria-labelledby={`question-heading-${question.id}`}
      className="mx-auto w-full max-w-[44rem]"
    >
      {/* Top progress header */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="min-w-0 text-[13.5px] font-medium text-foreground-secondary">
              <span className="tabular-nums text-atlantic">{formattedStep}</span>
              <span className="mx-2 text-border-strong">—</span>
              <span>{question.title}</span>
            </span>
            <ResponseAccentMotif
              questionId={question.id}
              surroundings={selectedSurroundings}
              motivation={selectedMotivation}
            />
          </div>
          <span
            aria-label={`Question ${question.stepNumber} of ${DISCOVERY_QUESTIONS.length}`}
            className="shrink-0 whitespace-nowrap text-xs font-medium tabular-nums text-foreground-secondary"
          >
            {formattedStep} / {totalFormatted}
          </span>
        </div>

        <nav
          aria-label="Questionnaire progress"
          className="grid grid-cols-10 gap-1.5"
        >
          {DISCOVERY_QUESTIONS.map((item, idx) => {
            const isCurrent = idx === stepIndex;
            const isUnlocked = idx <= furthestAccessibleStep;
            const isCompleted = idx < stepIndex;

            return (
              <button
                key={item.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => onSelectStep(idx)}
                aria-label={`Question ${item.stepNumber}: ${item.title}${isCurrent ? " (current)" : ""}`}
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "h-[3px] w-full rounded-full transition-colors duration-240 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isCurrent
                    ? "bg-primary"
                    : isCompleted
                      ? "bg-slate/60 hover:bg-slate/85"
                      : isUnlocked
                        ? "bg-slate/28 hover:bg-slate/45"
                        : "cursor-not-allowed bg-border"
                )}
              />
            );
          })}
        </nav>
      </div>

      {/* Question Heading (BlurText used ONLY here) + Supporting Copy */}
      <div className="mt-6 space-y-2 sm:mt-8">
        <div id={`question-heading-${question.id}`}>
          <BlurText
            key={question.id}
            text={question.heading}
            effect="focus"
            animateBy="words"
            trigger="load"
            stepDuration={0.24}
            delay={40}
            blur={5}
            distance={0}
            loop={false}
            as="h1"
            className="font-display text-[clamp(1.65rem,3vw,2.35rem)] font-normal leading-[1.15] tracking-[-0.015em] text-foreground"
          />
        </div>

        <p className="max-w-[54ch] text-[14px] leading-relaxed text-foreground-secondary sm:text-[15px]">
          {question.description}
        </p>
      </div>

      {/* Direction-aware answer controls */}
      <DirectionalStepTransition
        stepKey={question.id}
        direction={direction}
        className="mt-6 sm:mt-7"
      >
        {children}
      </DirectionalStepTransition>

      {/* Unobtrusive validation notice */}
      {validationError ? (
        <p
          role="alert"
          aria-live="polite"
          className="mt-4 border-l-2 border-destructive pl-3.5 text-sm font-medium text-destructive"
        >
          {validationError}
        </p>
      ) : null}

      {/* Back & Continue navigation */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 sm:mt-8">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="h-10.5 rounded-full border-border-strong bg-transparent px-5 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-160 hover:border-foreground/45 hover:bg-background-secondary active:scale-[0.985]"
        >
          <ArrowLeft className="size-4" />
          <span>{stepIndex === 0 ? "Home" : "Back"}</span>
        </Button>

        <div className="flex flex-wrap items-center gap-3">
          {editingFromReview ? (
            <Button
              type="button"
              variant="ghost"
              onClick={onReturnToReview}
              className="h-10.5 rounded-full px-4 text-sm font-medium text-primary transition-colors duration-160 hover:bg-selection-bg"
            >
              Back to review
            </Button>
          ) : null}

          <Button
            type="button"
            onClick={onContinue}
            className="h-10.5 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-160 hover:bg-primary-hover active:scale-[0.985]"
          >
            <span>Continue</span>
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
