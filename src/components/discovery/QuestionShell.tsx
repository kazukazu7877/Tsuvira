"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { BlurText } from "@/components/discovery/BlurText";
import { Button } from "@/components/ui/button";
import { DISCOVERY_QUESTIONS } from "@/lib/discovery/questions";
import type { QuestionDefinition } from "@/lib/discovery/types";
import { cn } from "@/lib/utils";

interface QuestionShellProps {
  question: QuestionDefinition;
  stepIndex: number;
  furthestAccessibleStep: number;
  validationError: string | null;
  editingFromReview: boolean;
  onSelectStep: (index: number) => void;
  onBack: () => void;
  onContinue: () => void;
  onReturnToReview: () => void;
  children: React.ReactNode;
}

/**
 * Single-card guided questionnaire layout inspired by @aadixc0de's Questionnaire pattern.
 * Renders the 10-segment progress indicator, 01 / 10 counter, BlurText heading,
 * concise description, answer controls, validation feedback, and Back/Continue controls.
 */
export function QuestionShell({
  question,
  stepIndex,
  furthestAccessibleStep,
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
      className="mx-auto w-full max-w-3xl"
    >
      <div className="rounded-2xl border border-border/90 bg-card p-5 shadow-[0_1px_2px_rgba(23,29,26,0.04),0_18px_48px_-24px_rgba(23,29,26,0.14)] sm:p-8 lg:p-10">
        {/* Top bar: 10-segment progress bar + step readout */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="min-w-0 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground sm:tracking-[0.18em]">
              {formattedStep} — {question.title}
            </span>
            <span
              aria-label={`Question ${question.stepNumber} of ${DISCOVERY_QUESTIONS.length}`}
              className="shrink-0 whitespace-nowrap font-mono text-xs font-medium tracking-wider text-foreground"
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
                    "group relative h-2.5 w-full rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    isCurrent
                      ? "bg-accent"
                      : isCompleted
                        ? "bg-primary hover:bg-primary/85"
                        : isUnlocked
                          ? "bg-primary/35 hover:bg-primary/55"
                          : "cursor-not-allowed bg-muted"
                  )}
                />
              );
            })}
          </nav>
        </div>

        {/* Question Heading (BlurText used ONLY here) + Supporting Description */}
        <div className="mt-7 space-y-2.5 sm:mt-8">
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
              className="font-display text-[1.85rem] font-medium leading-[1.15] tracking-tight text-foreground sm:text-[2.35rem]"
            />
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {question.description}
          </p>
        </div>

        {/* Answer Controls */}
        <div className="mt-6 sm:mt-7">{children}</div>

        {/* Unobtrusive Validation Message */}
        {validationError ? (
          <p
            role="alert"
            aria-live="polite"
            className="mt-4 rounded-lg border border-destructive/25 bg-destructive/[0.06] px-3.5 py-2.5 text-xs font-medium text-destructive sm:text-[13px]"
          >
            {validationError}
          </p>
        ) : null}

        {/* Back & Continue Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border/75 pt-5 sm:mt-8">
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
            className="h-11 rounded-full border-border bg-transparent px-5 text-sm font-medium text-foreground hover:bg-muted/60"
          >
            <ArrowLeft className="size-4" />
            <span>{stepIndex === 0 ? "Home" : "Back"}</span>
          </Button>

          <div className="flex flex-wrap items-center gap-2.5">
            {editingFromReview ? (
              <Button
                type="button"
                variant="ghost"
                onClick={onReturnToReview}
                className="h-11 rounded-full px-4 text-sm font-medium text-primary hover:bg-primary/10"
              >
                Back to review
              </Button>
            ) : null}

            <Button
              type="button"
              onClick={onContinue}
              className="h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-xs hover:bg-primary/90"
            >
              <span>Continue</span>
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
