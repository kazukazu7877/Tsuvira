"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Compass } from "lucide-react";
import { TransitionLink } from "@/components/layout/TransitionLink";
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
 * Uses restrained Newsreader + Source Sans 3 hierarchy on Limestone paper,
 * keeps internal engineering details hidden, and communicates honestly.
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
        <EditorialReveal delay={0} distanceY={10}>
          <section aria-labelledby="recommendation-empty-heading">
            <h1
              id="recommendation-empty-heading"
              className="font-display text-[2.25rem] font-normal leading-[1.1] tracking-[-0.015em] text-foreground sm:text-[2.85rem]"
            >
              Begin with your travel brief
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground-secondary">
              Answer ten brief questions about when you hope to travel, your
              budget, companions and surroundings so Tsuvira can look for
              destinations that suit your journey.
            </p>
            <div className="mt-8">
              <TransitionLink
                href="/discover"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-12 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-160 hover:bg-primary-hover active:scale-[0.985]"
                )}
              >
                <Compass className="size-4" />
                <span>Start discovery</span>
              </TransitionLink>
            </div>
          </section>
        </EditorialReveal>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[44rem] space-y-12">
      <EditorialReveal delay={0} distanceY={10}>
        <section aria-labelledby="recommendation-ready-heading">
          <h1
            id="recommendation-ready-heading"
            className="font-display text-[2.25rem] font-normal leading-[1.08] tracking-[-0.015em] text-foreground sm:text-[3rem]"
          >
            Your travel brief is ready
          </h1>
          <p className="mt-4 max-w-xl text-[16.5px] leading-relaxed text-foreground-secondary">
            We&apos;ve brought together the preferences you&apos;ve shared to
            create a clearer picture of the journey you&apos;re looking for.
          </p>
        </section>
      </EditorialReveal>

      <section aria-labelledby="your-travel-brief-heading" className="space-y-2">
        <EditorialReveal delay={0.06} distanceY={8}>
          <div className="border-b border-border pb-3">
            <h2
              id="your-travel-brief-heading"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground-secondary"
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
                delay={0.08 + index * tsuviraMotion.reviewItemStagger}
                distanceY={6}
              >
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[13.5rem_1fr] sm:items-baseline sm:gap-6 sm:py-4">
                  <dt className="flex items-baseline gap-2.5 text-sm font-medium text-foreground-secondary">
                    <span className="tabular-nums text-muted-foreground">
                      {padded}
                    </span>
                    <span>{question.title}</span>
                  </dt>
                  <dd className="text-[15.5px] font-medium leading-snug text-foreground">
                    {summaryItems.join(" · ")}
                  </dd>
                </div>
              </EditorialReveal>
            );
          })}
        </dl>

        <EditorialReveal delay={0.34} distanceY={8}>
          <div className="pt-5">
            <TransitionLink
              href="/discover"
              onNavigateClick={() => {
                clearPendingDiscoveryProfile();
                triggerDiscoveryReset();
              }}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-11 rounded-full border-border-strong bg-transparent px-6 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-160 hover:border-foreground/45 hover:bg-background-secondary active:scale-[0.985]"
              )}
            >
              <ArrowLeft className="size-4" />
              <span>Start a new discovery</span>
            </TransitionLink>
          </div>
        </EditorialReveal>
      </section>

      <EditorialReveal delay={0.38} distanceY={8}>
        <section
          aria-labelledby="how-we-understand-heading"
          className="border-t border-border pt-8"
        >
          <h2
            id="how-we-understand-heading"
            className="font-display text-2xl font-normal tracking-[-0.01em] text-foreground sm:text-[1.85rem]"
          >
            Your travel preferences, thoughtfully considered
          </h2>
          <div className="mt-3 max-w-xl space-y-3 text-base leading-relaxed text-foreground-secondary">
            <p>
              Your answers help us understand the journey you have in mind —
              from when you can travel and what you would like to spend to the
              places, experiences and pace you enjoy.
            </p>
            <p>
              We bring these details together when exploring destinations that
              may suit your plans.
            </p>
          </div>
        </section>
      </EditorialReveal>
    </div>
  );
}
