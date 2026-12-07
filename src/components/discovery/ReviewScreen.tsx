"use client";

import { ArrowLeft, Compass, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { DISCOVERY_QUESTIONS } from "@/lib/discovery/questions";
import type { DiscoveryDraft } from "@/lib/discovery/types";
import { formatQuestionAnswerSummary } from "@/lib/discovery/validation";

interface ReviewScreenProps {
  draft: DiscoveryDraft;
  isSubmitting: boolean;
  submitError: string | null;
  onEditQuestion: (stepIndex: number) => void;
  onBackToLastQuestion: () => void;
  onSubmit: () => void;
}

/**
 * Separate editorial review screen displayed after Question 10.
 * Not numbered as an 11th question; summarizes all 10 typed answers with
 * per-question edit actions and the final "Discover my destinations" CTA.
 */
export function ReviewScreen({
  draft,
  isSubmitting,
  submitError,
  onEditQuestion,
  onBackToLastQuestion,
  onSubmit,
}: ReviewScreenProps) {
  return (
    <section aria-labelledby="review-screen-heading" className="mx-auto w-full max-w-3xl">
      <div className="rounded-2xl border border-border/90 bg-card p-5 shadow-[0_1px_2px_rgba(23,29,26,0.04),0_18px_48px_-24px_rgba(23,29,26,0.14)] sm:p-8 lg:p-10">
        <div className="space-y-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            Final review
          </p>
          <h1
            id="review-screen-heading"
            className="font-display text-[1.9rem] font-medium leading-tight tracking-tight text-foreground sm:text-[2.4rem]"
          >
            Review your journey brief
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            Confirm the details below or edit any response before passing your
            profile to Tsuvira&apos;s recommendation service.
          </p>
        </div>

        <Separator className="my-6 bg-border/80" />

        <dl className="divide-y divide-border/70">
          {DISCOVERY_QUESTIONS.map((question, index) => {
            const summaryItems = formatQuestionAnswerSummary(question.id, draft);
            const padded = String(question.stepNumber).padStart(2, "0");

            return (
              <div
                key={question.id}
                className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
              >
                <div className="min-w-0 space-y-1.5">
                  <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    <span className="font-mono text-[11px] text-foreground/75">
                      {padded}
                    </span>
                    <span>{question.title}</span>
                  </dt>
                  <dd className="flex flex-wrap gap-1.5 text-sm font-medium text-foreground sm:text-[15px]">
                    {summaryItems.length > 1 ? (
                      summaryItems.map((item) => (
                        <Badge
                          key={item}
                          variant="secondary"
                          className="rounded-full border border-border/80 bg-muted/65 px-2.5 py-0.5 text-xs font-medium text-foreground"
                        >
                          {item}
                        </Badge>
                      ))
                    ) : (
                      <span>{summaryItems[0]}</span>
                    )}
                  </dd>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onEditQuestion(index)}
                  aria-label={`Edit ${question.title}`}
                  className="h-9 self-start rounded-full px-3 text-xs font-medium text-primary hover:bg-primary/10 sm:shrink-0"
                >
                  <Pencil className="size-3.5" />
                  <span>Edit</span>
                </Button>
              </div>
            );
          })}
        </dl>

        {submitError ? (
          <p
            role="alert"
            aria-live="polite"
            className="mt-5 rounded-lg border border-destructive/25 bg-destructive/[0.06] px-3.5 py-2.5 text-xs font-medium text-destructive sm:text-[13px]"
          >
            {submitError}
          </p>
        ) : null}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border/75 pt-6 sm:mt-8">
          <Button
            type="button"
            variant="outline"
            onClick={onBackToLastQuestion}
            disabled={isSubmitting}
            className="h-11 rounded-full border-border bg-transparent px-5 text-sm font-medium text-foreground hover:bg-muted/60"
          >
            <ArrowLeft className="size-4" />
            <span>Back</span>
          </Button>

          <Button
            type="button"
            onClick={onSubmit}
            disabled={isSubmitting}
            className="h-12 rounded-full bg-primary px-7 text-sm font-semibold tracking-wide text-primary-foreground shadow-sm hover:bg-primary/90"
          >
            <Compass className="size-4" />
            <span>
              {isSubmitting ? "Submitting..." : "Discover my destinations"}
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
}
