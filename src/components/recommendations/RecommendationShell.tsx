"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { buttonVariants } from "@/components/ui/button";
import { DISCOVERY_QUESTIONS } from "@/lib/discovery/questions";
import { formatQuestionAnswerSummary } from "@/lib/discovery/validation";
import { tsuviraMotion } from "@/lib/motion";
import {
  clearPendingDiscoveryProfile,
  readPendingDiscoveryProfile,
  requestDestinationRecommendations,
  triggerDiscoveryReset,
} from "@/lib/recommendations/service";
import type { RecommendationServiceResponse } from "@/lib/recommendations/types";
import { cn } from "@/lib/utils";

/**
 * Customer-facing `/recommendations` presentation.
 * Intentionally omits internal pipeline stage terminology, scoring internals,
 * and JSON debugging views. Accurately communicates the current V1 state
 * without fabricating destinations, prices, or unsupported data promises.
 */
export function RecommendationShell() {
  const [response, setResponse] =
    useState<RecommendationServiceResponse | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    async function hydrateBrief() {
      const profile = readPendingDiscoveryProfile();
      if (!profile) {
        if (active) setLoaded(true);
        return;
      }

      const result = await requestDestinationRecommendations(profile);
      if (active) {
        setResponse(result);
        setLoaded(true);
      }
    }

    hydrateBrief();

    return () => {
      active = false;
    };
  }, []);

  if (!loaded) {
    return (
      <div className="mx-auto w-full max-w-[44rem] py-8 text-sm text-foreground-secondary">
        Preparing your travel brief...
      </div>
    );
  }

  if (!response) {
    return (
      <div className="mx-auto w-full max-w-[44rem]">
        <EditorialReveal delayMs={0} distanceY={10}>
          <section aria-labelledby="recommendation-empty-heading">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Travel discovery
            </p>
            <h1
              id="recommendation-empty-heading"
              className="mt-3 font-display text-[2.2rem] font-medium leading-[1.1] tracking-tight text-foreground sm:text-[2.85rem]"
            >
              Begin with your travel brief
            </h1>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-foreground-secondary">
              Share your starting point, travel dates, budget, companions and the
              kind of journey you&apos;re picturing across ten brief questions.
            </p>
            <div className="mt-8">
              <Link
                href="/discover"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-12 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground transition-all duration-180 hover:bg-primary-hover active:scale-[0.985]"
                )}
              >
                <Compass className="size-4" />
                <span>Start discovery</span>
              </Link>
            </div>
          </section>
        </EditorialReveal>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[44rem] space-y-12">
      {/* Honest primary outcome */}
      <EditorialReveal delayMs={0} distanceY={10}>
        <section aria-labelledby="recommendation-ready-heading">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            Tsuvira travel brief
          </p>
          <h1
            id="recommendation-ready-heading"
            className="mt-3 font-display text-[2.25rem] font-medium leading-[1.08] tracking-tight text-foreground sm:text-[3rem]"
          >
            Your travel brief is ready
          </h1>
          <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-foreground-secondary sm:text-[16.5px]">
            We&apos;ve brought together the preferences you&apos;ve shared to
            create a clearer picture of the journey you&apos;re looking for.
            Personalised destination matching is the next part of
            Tsuvira&apos;s development.
          </p>
        </section>
      </EditorialReveal>

      {/* Editorial summary of the user's submitted brief */}
      <section aria-labelledby="your-travel-brief-heading" className="space-y-2">
        <EditorialReveal delayMs={80} distanceY={8}>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-3">
            <h2
              id="your-travel-brief-heading"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground-secondary"
            >
              YOUR TRAVEL BRIEF
            </h2>
          </div>
        </EditorialReveal>

        <dl className="divide-y divide-border/80">
          {DISCOVERY_QUESTIONS.map((question, index) => {
            const summaryItems = formatQuestionAnswerSummary(
              question.id,
              response.profile
            );
            const padded = String(question.stepNumber).padStart(2, "0");

            return (
              <EditorialReveal
                key={question.id}
                delayMs={110 + index * tsuviraMotion.reviewItemStaggerMs}
                distanceY={6}
              >
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[13.5rem_1fr] sm:items-baseline sm:gap-6 sm:py-4">
                  <dt className="flex items-baseline gap-2.5 text-[13px] font-medium text-foreground-secondary">
                    <span className="tabular-nums text-muted-foreground">
                      {padded}
                    </span>
                    <span>{question.title}</span>
                  </dt>
                  <dd className="text-[15px] font-medium leading-snug text-foreground">
                    {summaryItems.join(" · ")}
                  </dd>
                </div>
              </EditorialReveal>
            );
          })}
        </dl>

        <EditorialReveal delayMs={380} distanceY={8}>
          <div className="pt-5">
            <Link
              href="/discover"
              onClick={() => {
                clearPendingDiscoveryProfile();
                triggerDiscoveryReset();
              }}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-11 rounded-full border-border-strong/75 bg-transparent px-6 text-sm font-medium text-foreground transition-all duration-180 hover:border-foreground/40 hover:bg-background-secondary active:scale-[0.985]"
              )}
            >
              <ArrowLeft className="size-4" />
              <span>Start a new discovery</span>
            </Link>
          </div>
        </EditorialReveal>
      </section>

      {/* Natural editorial explanation */}
      <EditorialReveal delayMs={420} distanceY={8}>
        <section
          aria-labelledby="how-we-understand-heading"
          className="border-t border-border pt-8"
        >
          <h2
            id="how-we-understand-heading"
            className="font-display text-2xl font-medium tracking-tight text-foreground sm:text-[1.75rem]"
          >
            How we understand your travel preferences
          </h2>
          <div className="mt-3 max-w-xl space-y-3 text-[15px] leading-relaxed text-foreground-secondary">
            <p>
              Every journey is different. The details you share help us
              understand the kind of experience you&apos;re looking for.
            </p>
            <p>
              We bring together practical considerations such as your travel
              dates, available time, budget and essential requirements with the
              experiences, surroundings and travel pace you enjoy. Together,
              these details help guide us towards destinations that make sense
              for your journey.
            </p>
          </div>
        </section>
      </EditorialReveal>
    </div>
  );
}
