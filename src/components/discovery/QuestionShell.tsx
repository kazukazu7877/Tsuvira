"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { BlurText } from "@/components/discovery/BlurText";
import { DirectionalStepTransition } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";
import { DISCOVERY_QUESTIONS } from "@/lib/discovery/questions";
import type { QuestionDefinition } from "@/lib/discovery/types";
import { cn } from "@/lib/utils";

interface QuestionShellProps {
  question: QuestionDefinition;
  stepIndex: number;
  furthestAccessibleStep: number;
  direction: "forward" | "backward";
  validationError: string | null;
  editingFromReview: boolean;
  onSelectStep: (index: number) => void;
  onBack: () => void;
  onContinue: () => void;
  onReturnToReview: () => void;
  children: React.ReactNode;
}

/**
 * Editorial single-question stage inspired by @aadixc0de's Questionnaire pattern.
 * Replaces heavy floating SaaS cards with quiet paper surfaces, generous negative space,
 * 10-segment progress tracking, BlurText heading animation, and directional step motion.
 */
export function QuestionShell({
  question,
  stepIndex,
  furthestAccessibleStep,
  direction,
  validationError,
  editingFromReview,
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
      <div className="space-y-3.5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="min-w-0 text-[13px] font-medium text-foreground-secondary">
            <span className="tabular-nums text-muted-foreground">
              {formattedStep}
            </span>
            <span className="mx-2 text-border-strong">—</span>
            <span>{question.title}</span>
          </span>
          <span
            aria-label={`Question ${question.stepNumber} of ${DISCOVERY_QUESTIONS.length}`}
            className="shrink-0 whitespace-nowrap text-xs font-medium tabular-nums tracking-wide text-foreground-secondary"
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
                  "h-1.5 w-full rounded-full transition-all duration-300 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isCurrent
                    ? "bg-accent"
                    : isCompleted
                      ? "bg-primary hover:bg-primary-hover"
                      : isUnlocked
                        ? "bg-primary/35 hover:bg-primary/55"
                        : "cursor-not-allowed bg-border"
                )}
              />
            );
          })}
        </nav>
      </div>

      {/* Question Heading (BlurText used ONLY here) + Supporting Copy */}
      <div className="mt-8 space-y-3 sm:mt-10">
        <div id={`question-heading-${question.id}`}>
          <BlurText
            key={question.id}
            text={question.heading}
            effect="focus"
            animateBy="words"
            trigger="load"
            stepDuration={0.25}
            delay={45}
            blur={6}
            distance={0}
            loop={false}
            as="h1"
            className="font-display text-[2rem] font-medium leading-[1.12] tracking-tight text-foreground sm:text-[2.65rem]"
          />
        </div>

        <p className="max-w-xl text-[14.5px] leading-relaxed text-foreground-secondary sm:text-[15.5px]">
          {question.description}
        </p>
      </div>

      {/* Direction-aware answer controls */}
      <DirectionalStepTransition
        stepKey={question.id}
        direction={direction}
        className="mt-7 sm:mt-8"
      >
        {children}
      </DirectionalStepTransition>

      {/* Unobtrusive validation notice */}
      {validationError ? (
        <p
          role="alert"
          aria-live="polite"
          className="mt-5 border-l-2 border-destructive pl-3.5 text-[13px] font-medium text-destructive"
        >
          {validationError}
        </p>
      ) : null}

      {/* Back & Continue navigation */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border/85 pt-6 sm:mt-10">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="h-11 rounded-full border-border-strong/75 bg-transparent px-5 text-sm font-medium text-foreground transition-all duration-180 hover:border-foreground/40 hover:bg-background-secondary active:scale-[0.985]"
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
              className="h-11 rounded-full px-4 text-sm font-medium text-primary transition-colors duration-180 hover:bg-primary/8"
            >
              Back to review
            </Button>
          ) : null}

          <Button
            type="button"
            onClick={onContinue}
            className="h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-all duration-180 hover:bg-primary-hover active:scale-[0.985]"
          >
            <span>Continue</span>
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
