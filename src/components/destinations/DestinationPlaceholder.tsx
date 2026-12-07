import { ArrowLeft, Compass, ExternalLink } from "lucide-react";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { buttonVariants } from "@/components/ui/button";
import {
  getDestinationBySlug,
  getDestinationSources,
} from "@/lib/destinations/catalogue";
import { cn } from "@/lib/utils";

interface DestinationPlaceholderProps {
  slug: string;
}

function formatDestinationSlug(slug: string): string {
  return decodeURIComponent(slug)
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Renders verified geographic, climatological, and practical notes for
 * destinations in Tsuvira's curated catalogue, while falling back honestly
 * for slugs outside the current verified collection.
 */
export function DestinationPlaceholder({ slug }: DestinationPlaceholderProps) {
  const record = getDestinationBySlug(slug);

  if (!record) {
    const displayName = formatDestinationSlug(slug);

    return (
      <section
        aria-labelledby="destination-foundation-heading"
        className="mx-auto w-full max-w-[44rem]"
      >
        <EditorialReveal delay={0} distanceY={10}>
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-[0.12em] text-primary">
              Destination guide · {displayName}
            </p>
            <h1
              id="destination-foundation-heading"
              className="font-display text-[2.2rem] font-normal leading-[1.1] tracking-[-0.015em] text-foreground sm:text-[2.85rem]"
            >
              This destination page is taking shape
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-foreground-secondary">
              Verified records for places outside Tsuvira&apos;s current
              starter collection are still being researched and checked before
              publication.
            </p>
          </div>
        </EditorialReveal>

        <EditorialReveal delay={0.12} distanceY={8}>
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
            <TransitionLink
              href="/discover"
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-160 hover:bg-primary-hover active:scale-[0.985]"
              )}
            >
              <Compass className="size-4" />
              <span>Start discovery</span>
            </TransitionLink>

            <TransitionLink
              href="/recommendations"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-11 rounded-full border-border-strong bg-transparent px-5 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-160 hover:border-foreground/45 hover:bg-background-secondary active:scale-[0.985]"
              )}
            >
              <ArrowLeft className="size-4" />
              <span>View recommendations</span>
            </TransitionLink>
          </div>
        </EditorialReveal>
      </section>
    );
  }

  const sources = getDestinationSources(record);
  const { identity, climate, cost, environment, highlights } = record;

  return (
    <article
      aria-labelledby="destination-detail-heading"
      className="mx-auto w-full max-w-[44rem] space-y-10"
    >
      <EditorialReveal delay={0} distanceY={10}>
        <header className="space-y-3">
          <p className="text-xs font-medium tracking-[0.12em] text-primary">
            {identity.regionLabel}
          </p>
          <h1
            id="destination-detail-heading"
            className="font-display text-[2.4rem] font-normal leading-[1.08] tracking-[-0.015em] text-foreground sm:text-[3.15rem]"
          >
            {identity.name}
          </h1>
          <p className="max-w-2xl text-[17px] leading-relaxed text-foreground-secondary">
            {identity.editorialSummary}
          </p>
        </header>
      </EditorialReveal>

      <EditorialReveal delay={0.08} distanceY={8}>
        <section className="space-y-3 border-t border-border pt-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground-secondary">
            DEFINING PLACES & CHARACTER
          </h2>
          <ul className="space-y-2 text-[15.5px] leading-relaxed text-foreground">
            {highlights.map((item, idx) => (
              <li key={idx}>— {item}</li>
            ))}
          </ul>
        </section>
      </EditorialReveal>

      <EditorialReveal delay={0.14} distanceY={8}>
        <section className="space-y-4 border-t border-border pt-6">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground-secondary">
              SEASONAL CLIMATOLOGY
            </h2>
            <p className="mt-1.5 text-sm text-foreground-secondary">
              {climate.seasonNote}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-4">
            {climate.monthly.map((m) => (
              <div
                key={m.month}
                className="border-b border-border/70 pb-2"
              >
                <div className="font-medium text-foreground">
                  {m.month.slice(0, 3)}
                </div>
                <div className="tabular-nums text-foreground-secondary">
                  {m.meanHighC !== null && m.meanLowC !== null
                    ? `${Math.round(m.meanHighC)}° / ${Math.round(m.meanLowC)}°C`
                    : "Unavailable"}
                </div>
                <div className="tabular-nums text-xs text-muted-foreground">
                  {m.rainfallMm !== null
                    ? `${Math.round(m.rainfallMm)} mm rain`
                    : "Rain unverified"}
                </div>
              </div>
            ))}
          </div>
        </section>
      </EditorialReveal>

      <EditorialReveal delay={0.2} distanceY={8}>
        <section className="space-y-4 border-t border-border pt-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground-secondary">
            PRACTICAL CONDITIONS & SPENDING OUTLOOK
          </h2>

          <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-medium text-foreground">Terrain & Elevation</dt>
              <dd className="mt-1 leading-relaxed text-foreground-secondary">
                {identity.elevationMeters.value !== null
                  ? `${Math.round(identity.elevationMeters.value)} m elevation. `
                  : ""}
                {environment.steepTerrain.note}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">
                Step-Free Mobility
              </dt>
              <dd className="mt-1 leading-relaxed text-foreground-secondary">
                {environment.stepFreeAccessibility.note}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Visitor Rhythm</dt>
              <dd className="mt-1 leading-relaxed text-foreground-secondary">
                {record.character.crowdProfile.note}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">
                On-Location Daily Spending ({identity.localCurrencyCode} local currency)
              </dt>
              <dd className="mt-1 leading-relaxed text-foreground-secondary">
                {cost.dailyModerateLowUsd !== null &&
                cost.dailyModerateHighUsd !== null
                  ? `Indicative USD ${cost.dailyModerateLowUsd}–${cost.dailyModerateHighUsd} per person/day. ${cost.basis}`
                  : "Unverified"}
              </dd>
            </div>
          </dl>
        </section>
      </EditorialReveal>

      {sources.length > 0 && (
        <EditorialReveal delay={0.26} distanceY={8}>
          <section className="space-y-3 border-t border-border pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground-secondary">
              REFERENCED SOURCES
            </h2>
            <ul className="space-y-1.5 text-sm text-foreground-secondary">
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
        </EditorialReveal>
      )}

      <EditorialReveal delay={0.3} distanceY={8}>
        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-6">
          <TransitionLink
            href="/recommendations"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-160 hover:bg-primary-hover active:scale-[0.985]"
            )}
          >
            <ArrowLeft className="size-4" />
            <span>Back to shortlist</span>
          </TransitionLink>

          <TransitionLink
            href="/discover"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 rounded-full border-border-strong bg-transparent px-5 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-160 hover:border-foreground/45 hover:bg-background-secondary active:scale-[0.985]"
            )}
          >
            <Compass className="size-4" />
            <span>Adjust brief</span>
          </TransitionLink>
        </div>
      </EditorialReveal>
    </article>
  );
}
