"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Compass, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { AskTsuviraPanel } from "@/components/recommendations/AskTsuviraPanel";
import { buttonVariants } from "@/components/ui/button";
import { getDestinationImageAsset } from "@/data/destinations/images";
import type { ExplainedDestinationItem } from "@/lib/ai/service";
import { DISCOVERY_QUESTIONS } from "@/lib/discovery/questions";
import type { DiscoveryProfile } from "@/lib/discovery/types";
import { formatQuestionAnswerSummary } from "@/lib/discovery/validation";
import {
  clearPendingDiscoveryProfile,
  discoveryProfileToDraft,
  readPendingDiscoveryProfile,
  requestDestinationRecommendations,
  saveDiscoveryDraft,
  savePendingDiscoveryProfile,
  triggerDiscoveryReset,
} from "@/lib/recommendations/service";
import type {
  RankedDestinationRecommendation,
  RecommendationServiceResponse,
} from "@/lib/recommendations/types";
import { cn } from "@/lib/utils";

function formatTimingLabel(item: RankedDestinationRecommendation): string {
  if (item.matchedMonths.length === 0) return "Flexible dates";
  if (item.matchedMonths.length <= 3) return item.matchedMonths.join(", ");
  return `${item.matchedMonths.slice(0, 3).join(", ")} & more`;
}

/**
 * Customer-facing `/recommendations` presentation.
 * Uses a distinct editorial hierarchy: Lead #01 feature paired with verified
 * destination photography, followed by an organised 2-up gallery for up to
 * four additional eligible matches, Ask Tsuvira companion, and travel brief.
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
  const [updateState, setUpdateState] = useState<"idle" | "updating" | "error">("idle");
  const [updateError, setUpdateError] = useState<string | null>(null);
  const [pendingRetryProfile, setPendingRetryProfile] =
    useState<{ profile: DiscoveryProfile; preserveOriginal: boolean } | null>(null);

  const updateAbortRef = useRef<AbortController | null>(null);
  const updateSeqRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      updateAbortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    let active = true;

    async function hydrateBrief() {
      try {
        const profile = readPendingDiscoveryProfile();
        if (!profile) return;

        const result = await requestDestinationRecommendations(profile);
        if (active) setResponse(result);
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
        if (active) setAiConfigured(Boolean(data?.configured));
      })
      .catch(() => {
        if (active) setAiConfigured(false);
      });

    return () => {
      active = false;
    };
  }, []);

  function handleCancelUpdate() {
    updateSeqRef.current += 1;
    updateAbortRef.current?.abort();
    updateAbortRef.current = null;
    setUpdateState("idle");
    setUpdateError(null);
  }

  async function applyUpdatedProfile(
    nextProfile: DiscoveryProfile,
    preserveOriginal: boolean
  ) {
    updateAbortRef.current?.abort();
    const controller = new AbortController();
    updateAbortRef.current = controller;
    const seq = ++updateSeqRef.current;

    setPendingRetryProfile({ profile: nextProfile, preserveOriginal });
    setUpdateState("updating");
    setUpdateError(null);

    let timeoutId: number | undefined;
    try {
      const nextResult = await Promise.race([
        requestDestinationRecommendations(nextProfile, { signal: controller.signal }),
        new Promise<never>((_, reject) => {
          timeoutId = window.setTimeout(() => {
            controller.abort(new DOMException("Timed out", "TimeoutError"));
            reject(new DOMException("Request timed out", "TimeoutError"));
          }, 8000);
        }),
      ]);

      if (controller.signal.aborted || seq !== updateSeqRef.current) return;

      if (preserveOriginal && !originalProfile && response) {
        setOriginalProfile(response.profile);
      }
      savePendingDiscoveryProfile(nextProfile);
      saveDiscoveryDraft(discoveryProfileToDraft(nextProfile));
      setAiExplanations({});
      setResponse(nextResult);
      setUpdateState("idle");
      setPendingRetryProfile(null);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (err) {
      if (seq !== updateSeqRef.current) return;
      if (err instanceof DOMException && err.name === "AbortError") {
        setUpdateState("idle");
        return;
      }
      setUpdateState("error");
      setUpdateError(
        "Unable to refresh your shortlist right now. Your current results are still shown below."
      );
    } finally {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      if (updateAbortRef.current === controller) {
        updateAbortRef.current = null;
      }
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
      <div className="mx-auto w-full max-w-[68rem] py-12 text-sm text-foreground-secondary">
        Preparing destinations for your journey...
      </div>
    );
  }

  if (!response) {
    return (
      <div className="mx-auto w-full max-w-[46rem]">
        <EditorialReveal delay={0} distanceY={8}>
          <section aria-labelledby="recommendation-empty-heading">
            <h1
              id="recommendation-empty-heading"
              className="font-display text-[clamp(1.85rem,3.2vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.015em] text-foreground"
            >
              Begin with your travel brief
            </h1>
            <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-foreground-secondary sm:text-[16px]">
              Answer ten brief questions about when you hope to travel, your
              budget, companions, and surroundings so Tsuvira can identify places
              that fit your plans.
            </p>
            <div className="mt-7">
              <TransitionLink
                href="/discover"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-160 hover:bg-primary-hover active:scale-[0.985]"
                )}
              >
                <Compass className="size-4" />
                <span>Start discovering</span>
              </TransitionLink>
            </div>
          </section>
        </EditorialReveal>
      </div>
    );
  }

  const hasMatches =
    response.status === "matched" && response.destinations.length > 0;
  const leadDestination = hasMatches ? response.destinations[0] : null;
  const secondaryDestinations = hasMatches
    ? response.destinations.slice(1)
    : [];

  return (
    <div className="mx-auto w-full max-w-[68rem] space-y-14">
      {/* Editorial Introduction */}
      <EditorialReveal delay={0} distanceY={8}>
        <section
          aria-labelledby="recommendation-ready-heading"
          className="border-b border-border pb-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[12.5px] font-medium tracking-[0.04em] text-slate">
              Departing from {response.profile.departureLocation}
            </p>
            <TransitionLink
              href="/discover"
              onNavigateClick={() => {
                handleCancelUpdate();
                saveDiscoveryDraft(discoveryProfileToDraft(response.profile));
              }}
              className="inline-flex min-h-9 items-center gap-1.5 text-[13.5px] font-medium text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary-hover hover:decoration-primary"
            >
              <SlidersHorizontal className="size-3.5" />
              <span>Adjust preferences</span>
            </TransitionLink>
          </div>
          <h1
            id="recommendation-ready-heading"
            className="mt-2 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] font-normal leading-[1.1] tracking-[-0.015em] text-foreground"
          >
            {hasMatches
              ? "Places worth getting to know."
              : response.status === "origin-unresolved"
                ? "Confirm your departure country"
                : "No exact matches under every condition"}
          </h1>
          <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-foreground-secondary sm:text-[16px]">
            {hasMatches
              ? "Here are the destinations that best reflect the journey you described."
              : response.message}
          </p>

          {updateState === "updating" && (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 flex flex-wrap items-center justify-between gap-3 border-l-2 border-primary bg-card/85 px-4 py-3 text-sm text-foreground"
            >
              <span>Refining your shortlist…</span>
              <button
                type="button"
                onClick={handleCancelUpdate}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-3 py-1 text-xs font-medium text-foreground hover:bg-background-secondary"
              >
                <X className="size-3.5" />
                <span>Cancel</span>
              </button>
            </div>
          )}

          {updateState === "error" && updateError && (
            <div
              role="alert"
              aria-live="polite"
              className="mt-5 flex flex-wrap items-center justify-between gap-3 border-l-2 border-destructive bg-card/85 px-4 py-3 text-sm text-destructive"
            >
              <span>{updateError}</span>
              <div className="flex flex-wrap items-center gap-2">
                {pendingRetryProfile && (
                  <button
                    type="button"
                    onClick={() =>
                      applyUpdatedProfile(
                        pendingRetryProfile.profile,
                        pendingRetryProfile.preserveOriginal
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-destructive/40 px-3 py-1 text-xs font-medium text-destructive hover:bg-destructive/10"
                  >
                    <RotateCcw className="size-3.5" />
                    <span>Retry</span>
                  </button>
                )}
                <TransitionLink
                  href="/discover"
                  onNavigateClick={() => {
                    handleCancelUpdate();
                    saveDiscoveryDraft(discoveryProfileToDraft(response.profile));
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-border-strong px-3 py-1 text-xs font-medium text-foreground hover:bg-background-secondary"
                >
                  <span>Edit preferences</span>
                </TransitionLink>
              </div>
            </div>
          )}
        </section>
      </EditorialReveal>

      {hasMatches && leadDestination ? (
        <>
          {/* Featured #01 Recommendation */}
          <EditorialReveal delay={0.04} distanceY={8}>
            <article
              aria-labelledby={`dest-title-${leadDestination.destination.identity.slug}`}
              className="grid grid-cols-1 items-center gap-8 border-b border-border pb-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12"
            >
              {(() => {
                const leadImg = getDestinationImageAsset(
                  leadDestination.destination.identity.slug
                );
                if (!leadImg) return null;
                return (
                  <div className="space-y-2">
                    <TransitionLink
                      href={`/destinations/${leadDestination.destination.identity.slug}`}
                      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-lg border border-border/80 bg-secondary"
                    >
                      <Image
                        src={leadImg.localPath}
                        alt={leadImg.alt}
                        fill
                        priority
                        sizes="(min-width: 1024px) 540px, 94vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                      />
                    </TransitionLink>
                    <p className="text-[11px] text-muted-foreground">
                      Photo: {leadImg.artist} · {leadImg.license}
                    </p>
                  </div>
                );
              })()}

              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <span className="font-medium tracking-[0.06em] text-slate">
                    01 · {leadDestination.destination.identity.regionLabel}
                  </span>
                  <span className="text-muted-foreground">
                    {leadDestination.routeContext.isDomestic
                      ? "Domestic"
                      : "International"}
                  </span>
                </div>

                <h2
                  id={`dest-title-${leadDestination.destination.identity.slug}`}
                  className="font-display text-[clamp(1.75rem,2.8vw,2.45rem)] font-normal leading-[1.12] tracking-[-0.015em] text-foreground"
                >
                  {leadDestination.destination.identity.name}
                </h2>

                <p className="text-[15px] leading-relaxed text-foreground-secondary">
                  {aiExplanations[leadDestination.destination.identity.slug]
                    ?.personalSummary ??
                    leadDestination.destination.identity.editorialSummary}
                </p>

                {aiExplanations[leadDestination.destination.identity.slug] ? (
                  <div className="space-y-2 border-l-2 border-slate/50 pl-4 text-[14.5px] leading-relaxed text-foreground">
                    <p>
                      {
                        aiExplanations[
                          leadDestination.destination.identity.slug
                        ].preferenceFit
                      }
                    </p>
                    <p className="text-[13.5px] text-foreground-secondary">
                      {
                        aiExplanations[
                          leadDestination.destination.identity.slug
                        ].tradeOffOrLimit
                      }
                    </p>
                  </div>
                ) : (
                  leadDestination.reasons.length > 0 && (
                    <ul className="space-y-1.5 border-l-2 border-slate/40 pl-4 text-[14.5px] leading-relaxed text-foreground">
                      {leadDestination.reasons.slice(0, 3).map((reason, rIdx) => (
                        <li key={rIdx}>{reason}</li>
                      ))}
                    </ul>
                  )
                )}

                <dl className="grid grid-cols-1 gap-2 border-t border-border/80 pt-3.5 text-[13.5px] sm:grid-cols-2">
                  <div>
                    <dt className="text-[12px] text-muted-foreground">
                      Timing
                    </dt>
                    <dd className="text-foreground">
                      {formatTimingLabel(leadDestination)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-muted-foreground">
                      Practical spending note
                    </dt>
                    <dd className="text-foreground">
                      {leadDestination.budgetContext.headline}
                    </dd>
                  </div>
                </dl>

                {leadDestination.caveatNotes[0] && (
                  <p className="text-[13px] leading-relaxed text-foreground-secondary">
                    Note: {leadDestination.caveatNotes[0]}
                  </p>
                )}

                <div className="pt-2">
                  <TransitionLink
                    href={`/destinations/${leadDestination.destination.identity.slug}`}
                    className={cn(
                      buttonVariants({ variant: "default" }),
                      "h-10.5 rounded-full bg-primary px-6 text-[13.5px] font-medium text-primary-foreground transition-[background-color,transform] duration-160 hover:bg-primary-hover active:scale-[0.985]"
                    )}
                  >
                    <span>Explore destination</span>
                    <ArrowRight className="size-4" />
                  </TransitionLink>
                </div>
              </div>
            </article>
          </EditorialReveal>

          {/* Remaining Shortlisted Destinations (#02 – #05) */}
          {secondaryDestinations.length > 0 && (
            <section
              aria-label="More destinations worth exploring"
              className="space-y-8"
            >
              <div className="grid grid-cols-1 gap-x-9 gap-y-12 sm:grid-cols-2">
                {secondaryDestinations.map((item) => {
                  const { destination } = item;
                  const slug = destination.identity.slug;
                  const paddedRank = String(item.rank).padStart(2, "0");
                  const photo = getDestinationImageAsset(slug);

                  return (
                    <article
                      key={destination.id}
                      className="flex flex-col justify-between space-y-4 border-b border-border/80 pb-8"
                    >
                      <div className="space-y-4">
                        {photo && (
                          <div className="space-y-1.5">
                            <TransitionLink
                              href={`/destinations/${slug}`}
                              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-lg border border-border/80 bg-secondary"
                            >
                              <Image
                                src={photo.localPath}
                                alt={photo.alt}
                                fill
                                sizes="(min-width: 640px) 46vw, 94vw"
                                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                              />
                            </TransitionLink>
                            <p className="text-[11px] text-muted-foreground">
                              {photo.artist} · {photo.license}
                            </p>
                          </div>
                        )}

                        <div className="flex items-baseline justify-between gap-2 text-xs">
                          <span className="font-medium tracking-[0.06em] text-slate">
                            {paddedRank} · {destination.identity.regionLabel}
                          </span>
                          <span className="text-muted-foreground">
                            {item.routeContext.isDomestic
                              ? "Domestic"
                              : "International"}
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <h2 className="font-display text-[clamp(1.45rem,2.2vw,1.85rem)] font-normal leading-[1.16] tracking-[-0.01em] text-foreground">
                            <TransitionLink
                              href={`/destinations/${slug}`}
                              className="transition-colors hover:text-primary"
                            >
                              {destination.identity.name}
                            </TransitionLink>
                          </h2>
                          <p className="text-[14.5px] leading-relaxed text-foreground-secondary">
                            {aiExplanations[slug]?.personalSummary ??
                              destination.identity.editorialSummary}
                          </p>
                        </div>

                        {aiExplanations[slug] ? (
                          <p className="border-l-2 border-slate/45 pl-3.5 text-[14px] leading-relaxed text-foreground">
                            {aiExplanations[slug].preferenceFit}
                          </p>
                        ) : (
                          item.reasons.length > 0 && (
                            <ul className="space-y-1.5 border-l-2 border-slate/35 pl-3.5 text-[14px] leading-relaxed text-foreground">
                              {item.reasons.slice(0, 2).map((reason, rIdx) => (
                                <li key={rIdx}>{reason}</li>
                              ))}
                            </ul>
                          )
                        )}
                      </div>

                      <div className="space-y-3 pt-2">
                        <p className="text-[12.5px] text-foreground-secondary">
                          {formatTimingLabel(item)} ·{" "}
                          {item.budgetContext.headline}
                        </p>

                        <TransitionLink
                          href={`/destinations/${slug}`}
                          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-primary transition-colors hover:text-primary-hover"
                        >
                          <span>Explore destination</span>
                          <ArrowRight className="size-3.5" />
                        </TransitionLink>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
        </>
      ) : (
        <EditorialReveal delay={0.08} distanceY={8}>
          <section className="space-y-4 border-y border-border py-6">
            {response.suggestedRelaxations.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-xs font-medium tracking-[0.08em] text-slate">
                  What narrowed your options
                </h2>
                <ul className="space-y-1.5 text-[14.5px] leading-relaxed text-foreground">
                  {response.suggestedRelaxations.map((text, idx) => (
                    <li key={idx}>— {text}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <TransitionLink
                href="/discover"
                onNavigateClick={() => {
                  handleCancelUpdate();
                  saveDiscoveryDraft(discoveryProfileToDraft(response.profile));
                }}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-10.5 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-160 hover:bg-primary-hover active:scale-[0.985]"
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
                  "h-10.5 rounded-full border-border-strong bg-transparent px-5 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-160 hover:border-foreground/45 hover:bg-background-secondary active:scale-[0.985]"
                )}
              >
                <ArrowLeft className="size-4" />
                <span>Start a new discovery</span>
              </TransitionLink>
            </div>
          </section>
        </EditorialReveal>
      )}

      {/* Ask Tsuvira Optional Companion */}
      {hasMatches && (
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
      )}

      {/* Practical Planning Notes */}
      {hasMatches &&
        (response.limitations.length > 0 ||
          response.suggestedRelaxations.length > 0) && (
          <section
            aria-labelledby="planning-notes-heading"
            className="space-y-2.5 border-t border-border pt-6"
          >
            <h2
              id="planning-notes-heading"
              className="text-xs font-medium tracking-[0.08em] text-slate"
            >
              Practical context &amp; limitations
            </h2>
            <ul className="space-y-1 text-[13.5px] leading-relaxed text-foreground-secondary">
              {response.suggestedRelaxations.map((item, idx) => (
                <li key={`rel-${idx}`}>— {item}</li>
              ))}
              {response.limitations.map((item, idx) => (
                <li key={`lim-${idx}`}>— {item}</li>
              ))}
            </ul>
          </section>
        )}

      {/* Compact Discovery Brief Ledger */}
      <section aria-labelledby="your-travel-brief-heading" className="space-y-3 border-t border-border pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2
            id="your-travel-brief-heading"
            className="text-xs font-medium tracking-[0.08em] text-slate"
          >
            Your travel brief
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <TransitionLink
              href="/discover"
              onNavigateClick={() => {
                handleCancelUpdate();
                saveDiscoveryDraft(discoveryProfileToDraft(response.profile));
              }}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
            >
              <span>Adjust preferences</span>
            </TransitionLink>
            <TransitionLink
              href="/discover"
              onNavigateClick={() => {
                handleCancelUpdate();
                clearPendingDiscoveryProfile();
                triggerDiscoveryReset();
              }}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-foreground-secondary underline underline-offset-4 hover:text-foreground"
            >
              <span>Start a new discovery</span>
            </TransitionLink>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-x-8 gap-y-4 border-t border-border/80 pt-5 sm:grid-cols-2">
          {DISCOVERY_QUESTIONS.map((question) => {
            const summaryItems = formatQuestionAnswerSummary(
              question.id,
              response.profile
            );
            const padded = String(question.stepNumber).padStart(2, "0");

            return (
              <div key={question.id} className="space-y-0.5">
                <dt className="text-[12.5px] font-medium text-foreground-secondary">
                  <span className="mr-2 tabular-nums text-slate">{padded}</span>
                  {question.title}
                </dt>
                <dd className="text-[14.5px] font-medium text-foreground">
                  {summaryItems.join(" · ")}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>
    </div>
  );
}
