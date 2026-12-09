"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";
import { AskTsuviraPanel } from "@/components/recommendations/AskTsuviraPanel";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { buttonVariants } from "@/components/ui/button";
import type { ExplainedDestinationItem } from "@/lib/ai/service";
import { DISCOVERY_QUESTIONS } from "@/lib/discovery/questions";
import type { DiscoveryProfile } from "@/lib/discovery/types";
import { formatQuestionAnswerSummary } from "@/lib/discovery/validation";
import { tsuviraMotion } from "@/lib/motion";
import {
  clearPendingDiscoveryProfile,
  readPendingDiscoveryProfile,
  requestDestinationRecommendations,
  savePendingDiscoveryProfile,
  triggerDiscoveryReset,
} from "@/lib/recommendations/service";
import type { RecommendationServiceResponse } from "@/lib/recommendations/types";
import { cn } from "@/lib/utils";

/**
 * Customer-facing `/recommendations` presentation.
 * Uses restrained Newsreader + Source Sans 3 hierarchy on Limestone paper,
 * displays ranked verified destinations and honest limitations, and integrates
 * optional Gemini-powered companion assistance without altering engine ranking.
 */
export function RecommendationShell() {
  const [response, setResponse] =
    useState<RecommendationServiceResponse | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);
  const [aiExplanations, setAiExplanations] = useState<
    Record<string, ExplainedDestinationItem>
  >({});
  const [originalProfile, setOriginalProfile] =
    useState<DiscoveryProfile | null>(null);

  useEffect(() => {
    let active = true;

    async function hydrateBrief() {
      try {
        const profile = readPendingDiscoveryProfile();
        if (!profile) return;

        const result = await requestDestinationRecommendations(profile);
        if (active) {
          setResponse(result);
        }
      } finally {
        if (active) setLoaded(true);
      }
    }

    hydrateBrief();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    fetch("/api/ai/status", { signal: AbortSignal.timeout(4000) })
      .then((r) =>
        r.ok ? (r.json() as Promise<{ configured?: boolean }>) : null
      )
      .then((data) => {
        if (active) {
          setAiConfigured(Boolean(data?.configured));
        }
      })
      .catch(() => {
        if (active) setAiConfigured(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function applyUpdatedProfile(
    nextProfile: DiscoveryProfile,
    preserveOriginal: boolean
  ) {
    if (preserveOriginal && !originalProfile && response) {
      setOriginalProfile(response.profile);
    }
    savePendingDiscoveryProfile(nextProfile);
    setAiExplanations({});
    const nextResult = await requestDestinationRecommendations(nextProfile);
    setResponse(nextResult);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleExplanationsReady(items: readonly ExplainedDestinationItem[]) {
    const map: Record<string, ExplainedDestinationItem> = {};
    for (const item of items) {
      map[item.destinationId] = item;
    }
    setAiExplanations(map);
  }

  if (!loaded) {
    return (
      <div className="mx-auto w-full max-w-[44rem] py-8 text-sm text-foreground-secondary">
        Considering destinations for your travel brief...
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

  const hasMatches =
    response.status === "matched" && response.destinations.length > 0;
  const headingText = hasMatches
    ? "Destinations for your journey"
    : response.status === "origin-unresolved"
      ? "Confirm your departure country"
      : "No exact matches under every condition";

  return (
    <div className="mx-auto w-full max-w-[44rem] space-y-12">
      <EditorialReveal delay={0} distanceY={10}>
        <section aria-labelledby="recommendation-ready-heading">
          <p className="text-xs font-medium tracking-[0.12em] text-primary">
            Departing from {response.profile.departureLocation}
          </p>
          <h1
            id="recommendation-ready-heading"
            className="mt-2 font-display text-[2.25rem] font-normal leading-[1.08] tracking-[-0.015em] text-foreground sm:text-[3rem]"
          >
            {headingText}
          </h1>
          <p className="mt-4 max-w-xl text-[16.5px] leading-relaxed text-foreground-secondary">
            {response.message}
          </p>
        </section>
      </EditorialReveal>

      {hasMatches ? (
        <section
          aria-labelledby="recommended-destinations-heading"
          className="space-y-2"
        >
          <EditorialReveal delay={0.05} distanceY={8}>
            <div className="border-b border-border pb-3">
              <h2
                id="recommended-destinations-heading"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground-secondary"
              >
                RECOMMENDED DESTINATIONS
              </h2>
            </div>
          </EditorialReveal>

          <ol className="divide-y divide-border">
            {response.destinations.map((item, idx) => {
              const { destination } = item;
              const paddedRank = String(item.rank).padStart(2, "0");
              const timingLabel =
                item.matchedMonths.length > 0
                  ? item.matchedMonths.slice(0, 4).join(", ") +
                    (item.matchedMonths.length > 4 ? " & more" : "")
                  : "Flexible season";

              return (
                <li key={destination.id} className="py-7 first:pt-5 sm:py-8">
                  <EditorialReveal
                    delay={0.06 + idx * tsuviraMotion.reviewItemStagger}
                    distanceY={8}
                  >
                    <article className="space-y-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-3">
                          <span className="tabular-nums text-xs font-semibold tracking-[0.12em] text-primary">
                            {paddedRank}
                          </span>
                          <span className="text-xs font-medium tracking-[0.06em] text-foreground-secondary">
                            {destination.identity.regionLabel}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {item.routeContext.isDomestic
                            ? "Domestic"
                            : "International"}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-display text-[1.75rem] font-normal leading-[1.15] tracking-[-0.01em] text-foreground sm:text-[2.1rem]">
                          <TransitionLink
                            href={`/destinations/${destination.identity.slug}`}
                            className="inline-flex items-baseline gap-2 transition-colors hover:text-primary"
                          >
                            <span>{destination.identity.name}</span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-4 shrink-0 text-primary/80"
                            />
                          </TransitionLink>
                        </h3>
                        <p className="max-w-2xl text-[15.5px] leading-relaxed text-foreground-secondary">
                          {aiExplanations[destination.identity.slug]?.personalSummary ??
                            destination.identity.editorialSummary}
                        </p>
                      </div>

                      {aiExplanations[destination.identity.slug] ? (
                        <div className="space-y-2 border-l-2 border-primary/40 pl-4 text-[15px] leading-relaxed text-foreground">
                          <p>
                            {aiExplanations[destination.identity.slug].preferenceFit}
                          </p>
                          <p className="text-[14px] text-foreground-secondary">
                            {aiExplanations[destination.identity.slug].tradeOffOrLimit}
                          </p>
                        </div>
                      ) : (
                        item.reasons.length > 0 && (
                          <ul className="space-y-1.5 border-l-2 border-primary/30 pl-4 text-[15px] leading-relaxed text-foreground">
                            {item.reasons.map((reason, rIdx) => (
                              <li key={rIdx}>{reason}</li>
                            ))}
                          </ul>
                        )
                      )}

                      <dl className="grid grid-cols-1 gap-3 pt-1 text-sm sm:grid-cols-2">
                        <div>
                          <dt className="text-xs font-medium text-muted-foreground">
                            Suited months
                          </dt>
                          <dd className="mt-0.5 text-foreground">
                            {timingLabel}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-muted-foreground">
                            Spending outlook
                          </dt>
                          <dd className="mt-0.5 text-foreground">
                            {item.budgetContext.headline}
                          </dd>
                        </div>
                      </dl>

                      <p className="text-[13.5px] leading-relaxed text-foreground-secondary">
                        {item.budgetContext.detail}
                      </p>

                      {item.caveatNotes.length > 0 && (
                        <div className="space-y-1 text-[13.5px] leading-relaxed text-foreground-secondary">
                          {item.caveatNotes.map((note, cIdx) => (
                            <p key={cIdx}>Note: {note}</p>
                          ))}
                        </div>
                      )}

                      <div className="pt-1">
                        <TransitionLink
                          href={`/destinations/${destination.identity.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
                        >
                          <span>Explore {destination.identity.name}</span>
                          <ArrowUpRight className="size-3.5" />
                        </TransitionLink>
                      </div>
                    </article>
                  </EditorialReveal>
                </li>
              );
            })}
          </ol>
        </section>
      ) : (
        <EditorialReveal delay={0.08} distanceY={8}>
          <section className="space-y-4 border-y border-border py-6">
            {response.suggestedRelaxations.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground-secondary">
                  WHAT NARROWED YOUR OPTIONS
                </h2>
                <ul className="space-y-1.5 text-[15px] leading-relaxed text-foreground">
                  {response.suggestedRelaxations.map((text, idx) => (
                    <li key={idx}>— {text}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <TransitionLink
                href="/discover"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-160 hover:bg-primary-hover active:scale-[0.985]"
                )}
              >
                <Compass className="size-4" />
                <span>Adjust preferences</span>
              </TransitionLink>

              <TransitionLink
                href="/discover"
                onNavigateClick={() => {
                  clearPendingDiscoveryProfile();
                  triggerDiscoveryReset();
                }}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-11 rounded-full border-border-strong bg-transparent px-5 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-160 hover:border-foreground/45 hover:bg-background-secondary active:scale-[0.985]"
                )}
              >
                <ArrowLeft className="size-4" />
                <span>Start a new discovery</span>
              </TransitionLink>
            </div>
          </section>
        </EditorialReveal>
      )}

      {hasMatches && (
        <EditorialReveal delay={0.14} distanceY={8}>
          <AskTsuviraPanel
            profile={response.profile}
            destinations={response.destinations}
            aiConfigured={aiConfigured}
            aiExplanations={aiExplanations}
            onExplanationsReady={handleExplanationsReady}
            onApplyConfirmedRefinement={(nextProfile) =>
              applyUpdatedProfile(nextProfile, true)
            }
            onRevertRefinement={
              originalProfile
                ? () => {
                    const reverted = originalProfile;
                    setOriginalProfile(null);
                    applyUpdatedProfile(reverted, false);
                  }
                : undefined
            }
            hasAppliedRefinement={Boolean(originalProfile)}
          />
        </EditorialReveal>
      )}

      {hasMatches &&
        (response.limitations.length > 0 ||
          response.suggestedRelaxations.length > 0) && (
          <EditorialReveal delay={0.2} distanceY={8}>
            <section
              aria-labelledby="planning-notes-heading"
              className="space-y-3 border-t border-border pt-6"
            >
              <h2
                id="planning-notes-heading"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground-secondary"
              >
                PLANNING NOTES & LIMITATIONS
              </h2>
              {response.suggestedRelaxations.length > 0 && (
                <ul className="space-y-1 text-sm leading-relaxed text-foreground-secondary">
                  {response.suggestedRelaxations.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              )}
              {response.limitations.length > 0 && (
                <ul className="space-y-1 text-sm leading-relaxed text-foreground-secondary">
                  {response.limitations.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              )}
            </section>
          </EditorialReveal>
        )}

      <section aria-labelledby="your-travel-brief-heading" className="space-y-2">
        <EditorialReveal delay={0.08} distanceY={8}>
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

        {hasMatches && (
          <EditorialReveal delay={0.28} distanceY={8}>
            <div className="flex flex-wrap items-center gap-3 pt-5">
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
        )}
      </section>

      <EditorialReveal delay={0.32} distanceY={8}>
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
              Each destination above is checked directly against your timing,
              climate conditions, terrain needs, and budget context using
              documented geographical and climatological records.
            </p>
            <p>
              Where local transport fares or accessibility details remain
              unverified, Tsuvira leaves them open rather than guessing.
            </p>
          </div>
        </section>
      </EditorialReveal>
    </div>
  );
}
