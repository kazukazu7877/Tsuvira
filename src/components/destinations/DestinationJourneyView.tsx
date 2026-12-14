"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, Compass, ExternalLink } from "lucide-react";
import { HorizonHeroScene } from "@/components/destinations/HorizonHeroScene";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { AskTsuviraPanel } from "@/components/recommendations/AskTsuviraPanel";
import { buttonVariants } from "@/components/ui/button";
import type { DestinationImageAsset } from "@/data/destinations/images";
import { buildPersonalisedDestinationView } from "@/lib/destinations/personalisation";
import type { HorizonPaletteTheme } from "@/lib/destinations/horizon-theme";
import type { DestinationRecord, SourceReference } from "@/lib/destinations/types";
import type { DiscoveryProfile } from "@/lib/discovery/types";
import {
  clearPendingDiscoveryProfile,
  readPendingDiscoveryProfile,
  requestDestinationRecommendations,
  savePendingDiscoveryProfile,
  triggerDiscoveryReset,
} from "@/lib/recommendations/service";
import type { RankedDestinationRecommendation } from "@/lib/recommendations/types";
import { cn } from "@/lib/utils";

interface DestinationJourneyViewProps {
  record: DestinationRecord;
  sources: readonly SourceReference[];
  imageAsset: DestinationImageAsset | null;
  horizonTheme: HorizonPaletteTheme;
}

/**
 * Complete A–I Horizon destination exploration page personalised to the
 * visitor's active DiscoveryProfile while staying strictly source-grounded.
 */
export function DestinationJourneyView({
  record,
  sources,
  imageAsset,
  horizonTheme,
}: DestinationJourneyViewProps) {
  const [profile, setProfile] = useState<DiscoveryProfile | null>(null);
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;

    async function hydrateProfileAndAi() {
      const activeProfile = readPendingDiscoveryProfile();
      if (active) {
        setProfile(activeProfile);
        setHydrated(true);
      }

      try {
        const res = await fetch("/api/ai/status", {
          signal: AbortSignal.timeout(4000),
        });
        const data = res.ok
          ? ((await res.json()) as { configured?: boolean })
          : null;
        if (active) setAiConfigured(Boolean(data?.configured));
      } catch {
        if (active) setAiConfigured(false);
      }
    }

    hydrateProfileAndAi();
    return () => {
      active = false;
    };
  }, []);

  const view = buildPersonalisedDestinationView(record, hydrated ? profile : null);
  const { identity, environment } = record;

  // Minimal RankedDestinationRecommendation wrapper so AskTsuviraPanel can discuss this destination cleanly
  const singleDestinationContext: RankedDestinationRecommendation[] = [
    {
      rank: 1,
      destination: record,
      internalScore: 0,
      dataCoverage: { ratio: 1, confidence: "high", unknownFields: [] },
      matchedMonths: view.seasonalAssessment.selectedMonthsData.map((m) => m.month),
      reasons: [...view.alignmentReasons],
      caveatNotes: [...view.worthConsidering],
      budgetContext: {
        status: "fits-daily-unknown-transport",
        headline: "On-location daily baseline",
        detail: view.budgetAndPractical.dailyRangeText ?? "Unverified",
        dailyModerateLowUsd: record.cost.dailyModerateLowUsd,
        dailyModerateHighUsd: record.cost.dailyModerateHighUsd,
      },
      routeContext: {
        isDomestic: view.isDomesticToUser === true,
        distanceKm: null,
        transferStatus: "unknown",
        note: view.budgetAndPractical.transportDisclosure,
      },
      sourceLinks: sources,
    },
  ];

  async function handleConfirmRefinement(nextProfile: DiscoveryProfile) {
    savePendingDiscoveryProfile(nextProfile);
    setProfile(nextProfile);
    await requestDestinationRecommendations(nextProfile);
  }

  return (
    <article
      aria-labelledby="destination-detail-heading"
      className="mx-auto w-full max-w-[68rem] space-y-14"
    >
      {/* A. Destination introduction — Horizon WebGL + atmospheric heading */}
      <HorizonHeroScene
        destinationName={identity.name}
        regionLabel={identity.regionLabel}
        editorialSummary={identity.editorialSummary}
        theme={horizonTheme}
        imageAsset={imageAsset}
      />

      {/* Editorial Body Grid */}
      <div className="mx-auto max-w-[68rem] space-y-12">
        {/* Verified Documentary Photograph paired cleanly with B. Why this destination suits your journey */}
        <section
          aria-labelledby="destination-fit-heading"
          className="grid grid-cols-1 items-center gap-8 border-t border-border pt-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-11"
        >
          {imageAsset && (
            <figure className="space-y-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border/80 bg-secondary">
                <Image
                  src={imageAsset.localPath}
                  alt={imageAsset.alt}
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 520px, 94vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-[11.5px] text-muted-foreground">
                {identity.name}, {identity.country} — Photography by{" "}
                {imageAsset.artist} ({imageAsset.license})
              </figcaption>
            </figure>
          )}

          <div className="space-y-3.5">
            <h2
              id="destination-fit-heading"
              className="text-[12px] font-medium tracking-[0.08em] text-slate"
            >
              {view.hasProfile
                ? "Why this destination suits your journey"
                : "Destination overview"}
            </h2>
            <ul className="space-y-2.5 text-[15px] leading-relaxed text-foreground">
              {view.alignmentReasons.map((reason, idx) => (
                <li key={idx}>— {reason}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* C. Landscape, surroundings & destination character */}
        <section className="space-y-2.5 border-t border-border pt-7">
          <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.8rem)] font-normal text-foreground">
            Landscape and destination character
          </h2>
          <p className="text-[15px] leading-relaxed text-foreground-secondary">
            {view.landscapeSummary}
          </p>
        </section>

        {/* D. The experiences that brought you here */}
        {view.matchingExperiences.length > 0 && (
          <section className="space-y-3 border-t border-border pt-7">
            <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.8rem)] font-normal text-foreground">
              The experiences that brought you here
            </h2>
            <ul className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
              {view.matchingExperiences.map((exp) => (
                <li
                  key={exp.id}
                  className="border-l-2 border-atlantic/55 pl-4 text-[14.5px] leading-relaxed"
                >
                  <div className="font-medium text-foreground">{exp.label}</div>
                  {exp.relatedHighlight && (
                    <div className="mt-0.5 text-foreground-secondary">
                      {exp.relatedHighlight}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* E & F. Culture, architecture, and local food culture */}
        <section className="grid grid-cols-1 gap-8 border-t border-border pt-7 sm:grid-cols-2">
          <div className="space-y-2.5">
            <h2 className="font-display text-[clamp(1.35rem,2vw,1.65rem)] font-normal text-foreground">
              Culture &amp; heritage
            </h2>
            <ul className="space-y-1.5 text-[14.5px] leading-relaxed text-foreground-secondary">
              {view.culturalNotes.map((note, idx) => (
                <li key={idx}>— {note}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display text-[clamp(1.35rem,2vw,1.65rem)] font-normal text-foreground">
              Local cuisine &amp; markets
            </h2>
            <ul className="space-y-1.5 text-[14.5px] leading-relaxed text-foreground-secondary">
              {view.culinaryNotes.map((note, idx) => (
                <li key={idx}>— {note}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* D. When to visit */}
        <section className="space-y-4 border-t border-border pt-7">
          <div className="space-y-1.5">
            <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.8rem)] font-normal text-foreground">
              When to visit
            </h2>
            <p className="text-[15px] font-medium text-foreground">
              {view.seasonalAssessment.headline}
            </p>
            <p className="text-[14.5px] leading-relaxed text-foreground-secondary">
              {view.seasonalAssessment.detail}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {view.seasonalAssessment.selectedMonthsData.map((m) => (
              <div
                key={m.month}
                className="rounded-md border border-border/80 bg-card/75 px-3.5 py-2.5 text-sm"
              >
                <div className="font-medium text-foreground">{m.month}</div>
                <div className="tabular-nums text-foreground-secondary">
                  {m.meanHighC !== null && m.meanLowC !== null
                    ? `${Math.round(m.meanHighC)}° / ${Math.round(m.meanLowC)}°C`
                    : "Temp unavailable"}
                </div>
                <div className="tabular-nums text-xs text-muted-foreground">
                  {m.rainfallMm !== null
                    ? `${Math.round(m.rainfallMm)} mm rain`
                    : "Rain unverified"}
                </div>
              </div>
            ))}
          </div>
          <p className="text-[12px] text-muted-foreground">
            Climate reference: {view.seasonalAssessment.sourceNote}
          </p>
        </section>

        {/* E. The journey at your pace */}
        <section className="space-y-2 border-t border-border pt-7">
          <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.8rem)] font-normal text-foreground">
            The journey at your pace
          </h2>
          <p className="text-[15px] font-medium text-foreground">
            {view.paceAndDuration.headline}
          </p>
          <p className="text-[14.5px] leading-relaxed text-foreground-secondary">
            {view.paceAndDuration.detail}
          </p>
        </section>

        {/* F. Budget and practical considerations */}
        <section className="space-y-3 border-t border-border pt-7">
          <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.8rem)] font-normal text-foreground">
            Budget and practical considerations
          </h2>
          {view.budgetAndPractical.dailyRangeText && (
            <p className="text-[15px] font-medium text-foreground">
              {view.budgetAndPractical.dailyRangeText}
            </p>
          )}
          <p className="text-[14.5px] leading-relaxed text-foreground-secondary">
            {view.budgetAndPractical.transportDisclosure}
          </p>
          <dl className="grid grid-cols-1 gap-4 pt-1 text-[13.5px] sm:grid-cols-2">
            <div>
              <dt className="font-medium text-foreground">
                Included in on-location baseline
              </dt>
              <dd className="mt-1 text-foreground-secondary">
                {view.budgetAndPractical.includes.join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Excluded</dt>
              <dd className="mt-1 text-foreground-secondary">
                {view.budgetAndPractical.excludes.join(" · ")}
              </dd>
            </div>
          </dl>
        </section>

        {/* G. What to discover */}
        <section className="space-y-3 border-t border-border pt-7">
          <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.8rem)] font-normal text-foreground">
            What to discover
          </h2>
          <ul className="space-y-2 text-[14.5px] leading-relaxed text-foreground">
            {identity.elevationMeters.value !== null && (
              <li>
                — Geography &amp; elevation:{" "}
                {Math.round(identity.elevationMeters.value)} m above sea level
                in {identity.regionLabel}
              </li>
            )}
            {view.whatToDiscover.map((item, idx) => (
              <li key={idx}>— {item}</li>
            ))}
          </ul>
        </section>

        {/* H. Things worth considering */}
        {view.worthConsidering.length > 0 && (
          <section className="space-y-3 border-t border-border pt-7">
            <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.8rem)] font-normal text-foreground">
              Things worth considering
            </h2>
            <ul className="space-y-2 text-[14.5px] leading-relaxed text-foreground-secondary">
              {view.worthConsidering.map((note, idx) => (
                <li key={idx}>— {note}</li>
              ))}
              {environment.infrastructureReliability.status !== "limited" && (
                <li>— Infrastructure: {environment.infrastructureReliability.note}</li>
              )}
            </ul>
          </section>
        )}

        {/* I. Your journey, brought together */}
        <section className="space-y-3 border-t border-border pt-7">
          <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.8rem)] font-normal text-foreground">
            Your journey, brought together
          </h2>
          <p className="text-[15px] leading-relaxed text-foreground">
            {view.broughtTogetherSummary}
          </p>
        </section>

        {/* Ask Tsuvira scoped to this destination (when user has submitted profile) */}
        {view.hasProfile && profile && (
          <AskTsuviraPanel
            profile={profile}
            destinations={singleDestinationContext}
            aiConfigured={aiConfigured}
            aiExplanations={{}}
            onExplanationsReady={() => {}}
            onApplyConfirmedRefinement={handleConfirmRefinement}
            hasAppliedRefinement={false}
          />
        )}

        {/* Referenced Sources */}
        {sources.length > 0 && (
          <section className="space-y-2.5 border-t border-border pt-7">
            <h2 className="text-[12px] font-medium tracking-[0.08em] text-slate">
              Reference sources
            </h2>
            <ul className="space-y-1.5 text-[13.5px] text-foreground-secondary">
              {sources.map((src) => (
                <li key={src.id}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-baseline gap-1.5 underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary"
                  >
                    <span>
                      {src.title} ({src.publisher})
                    </span>
                    <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-7">
          <TransitionLink
            href="/recommendations"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-10.5 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-160 hover:bg-primary-hover active:scale-[0.985]"
            )}
          >
            <ArrowLeft className="size-4" />
            <span>Back to shortlist</span>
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
            <Compass className="size-4" />
            <span>New discovery</span>
          </TransitionLink>
        </div>
      </div>
    </article>
  );
}
