"use client";

import { ArrowLeft, Compass, Pencil, RotateCcw, X } from "lucide-react";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";
import { DISCOVERY_QUESTIONS } from "@/lib/discovery/questions";
import type { DiscoveryDraft } from "@/lib/discovery/types";
import { formatQuestionAnswerSummary } from "@/lib/discovery/validation";
import { tsuviraMotion } from "@/lib/motion";

export type ReviewSubmissionState = "idle" | "updating" | "error";

interface ReviewScreenProps {
  draft: DiscoveryDraft;
  submitState: ReviewSubmissionState;
  submitError: string | null;
  onEditQuestion: (stepIndex: number) => void;
  onBackToLastQuestion: () => void;
  onSubmit: () => void;
  onCancelSubmit: () => void;
}

/**
 * Separate editorial review screen after Question 10.
 * Preserves full Back, Edit, Cancel, and Retry recoverability at all times
 * so updating preferences never traps or locks the interface.
 */
export function ReviewScreen({
  draft,
  submitState,
  submitError,
  onEditQuestion,
  onBackToLastQuestion,
  onSubmit,
  onCancelSubmit,
}: ReviewScreenProps) {
  const isUpdating = submitState === "updating";
  const isError = submitState === "error";

  return (
    <section
      aria-labelledby="review-screen-heading"
      className="mx-auto w-full max-w-[44rem]"
    >
      <EditorialReveal delay={0} distanceY={10}>
        <div className="space-y-2.5 border-b border-border pb-6">
          <p className="text-[12px] font-medium tracking-[0.06em] text-slate">
            Final review
          </p>
          <h1
            id="review-screen-heading"
            className="font-display text-[clamp(1.7rem,2.9vw,2.35rem)] font-normal leading-[1.12] tracking-[-0.015em] text-foreground"
          >
            Review your journey brief
          </h1>
          <p className="max-w-[52ch] text-[14.5px] leading-relaxed text-foreground-secondary sm:text-[15px]">
            Look over the details you shared below. You can adjust any answer
            before continuing.
          </p>
        </div>
      </EditorialReveal>

      <dl className="divide-y divide-border/80">
        {DISCOVERY_QUESTIONS.map((question, index) => {
          const summaryItems = formatQuestionAnswerSummary(question.id, draft);
          const padded = String(question.stepNumber).padStart(2, "0");

          return (
            <EditorialReveal
              key={question.id}
              delay={0.03 + index * tsuviraMotion.reviewItemStagger}
              distanceY={6}
            >
              <div className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:py-4">
                <div className="min-w-0 space-y-1">
                  <dt className="flex items-baseline gap-2.5 text-[13.5px] font-medium text-foreground-secondary">
                    <span className="tabular-nums text-slate">{padded}</span>
                    <span>{question.title}</span>
                  </dt>
                  <dd className="text-[15px] font-medium leading-snug text-foreground sm:text-[15.5px]">
                    {summaryItems.join(" · ")}
                  </dd>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    if (isUpdating) onCancelSubmit();
                    onEditQuestion(index);
                  }}
                  aria-label={`Edit ${question.title}`}
                  className="h-9 self-start rounded-full px-3 text-xs font-medium text-primary transition-colors duration-160 hover:bg-selection-bg hover:text-primary-hover sm:shrink-0"
                >
                  <Pencil className="size-3.5" />
                  <span>Edit</span>
                </Button>
              </div>
            </EditorialReveal>
          );
        })}
      </dl>

      {isUpdating && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 flex flex-wrap items-center justify-between gap-3 border-l-2 border-primary bg-card/85 px-4 py-3 text-sm text-foreground"
        >
          <span>Refining your shortlist…</span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onCancelSubmit}
            className="h-8 rounded-full border-border-strong bg-transparent px-3.5 text-xs font-medium text-foreground hover:bg-background-secondary"
          >
            <X className="size-3.5" />
            <span>Cancel</span>
          </Button>
        </div>
      )}

      {submitError ? (
        <div
          role="alert"
          aria-live="polite"
          className="mt-5 flex flex-wrap items-center justify-between gap-3 border-l-2 border-destructive bg-card/85 px-4 py-3 text-sm text-destructive"
        >
          <span className="font-medium">{submitError}</span>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onSubmit}
              className="h-8 rounded-full border-destructive/40 bg-transparent px-3.5 text-xs font-medium text-destructive hover:bg-destructive/10"
            >
              <RotateCcw className="size-3.5" />
              <span>Retry</span>
            </Button>
          </div>
        </div>
      ) : null}

      <EditorialReveal delay={0.28} distanceY={8}>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 sm:mt-8">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (isUpdating) onCancelSubmit();
              onBackToLastQuestion();
            }}
            className="h-11 rounded-full border-border-strong bg-transparent px-5 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-160 hover:border-foreground/45 hover:bg-background-secondary active:scale-[0.985]"
          >
            <ArrowLeft className="size-4" />
            <span>Back</span>
          </Button>

          {isUpdating ? (
            <Button
              type="button"
              variant="outline"
              onClick={onCancelSubmit}
              className="h-12 rounded-full border-border-strong bg-card px-7 text-sm font-medium text-foreground transition-[background-color,transform] duration-160 hover:bg-background-secondary active:scale-[0.985]"
            >
              <X className="size-4" />
              <span>Cancel update</span>
            </Button>
          ) : (
            <Button
              type="button"
              onClick={onSubmit}
              className="h-12 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-160 hover:bg-primary-hover active:scale-[0.985]"
            >
              {isError ? (
                <RotateCcw className="size-4" />
              ) : (
                <Compass className="size-4" />
              )}
              <span>{isError ? "Retry discovery" : "Discover my destinations"}</span>
            </Button>
          )}
        </div>
      </EditorialReveal>
    </section>
  );
}
