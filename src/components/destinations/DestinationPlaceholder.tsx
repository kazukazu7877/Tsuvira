import { ArrowLeft, Compass } from "lucide-react";
import { DestinationJourneyView } from "@/components/destinations/DestinationJourneyView";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { buttonVariants } from "@/components/ui/button";
import { getDestinationImageAsset } from "@/data/destinations/images";
import {
  getDestinationBySlug,
  getDestinationSources,
} from "@/lib/destinations/catalogue";
import { resolveHorizonTheme } from "@/lib/destinations/horizon-theme";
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
 * Resolves catalogued destinations into the personalised Horizon exploration
 * experience (`DestinationJourneyView`) while falling back gracefully for
 * unknown slugs outside the verified starter collection.
 */
export function DestinationPlaceholder({ slug }: DestinationPlaceholderProps) {
  const record = getDestinationBySlug(slug);

  if (!record) {
    const displayName = formatDestinationSlug(slug);

    return (
      <section
        aria-labelledby="destination-foundation-heading"
        className="mx-auto w-full max-w-[46rem]"
      >
        <EditorialReveal delay={0} distanceY={8}>
          <div className="space-y-3">
            <p className="text-[12px] font-medium tracking-[0.08em] text-slate">
              Destination guide · {displayName}
            </p>
            <h1
              id="destination-foundation-heading"
              className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.015em] text-foreground"
            >
              This destination guide is not yet in our verified collection
            </h1>
            <p className="max-w-[48ch] text-[15px] leading-relaxed text-foreground-secondary">
              Verified records for places outside Tsuvira&apos;s current
              starter collection are still being researched before publication.
            </p>
          </div>
        </EditorialReveal>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
          <TransitionLink
            href="/discover"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-10.5 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-160 hover:bg-primary-hover active:scale-[0.985]"
            )}
          >
            <Compass className="size-4" />
            <span>Start discovery</span>
          </TransitionLink>

          <TransitionLink
            href="/recommendations"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-10.5 rounded-full border-border-strong bg-transparent px-5 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-160 hover:border-foreground/45 hover:bg-background-secondary active:scale-[0.985]"
            )}
          >
            <ArrowLeft className="size-4" />
            <span>Back to shortlist</span>
          </TransitionLink>
        </div>
      </section>
    );
  }

  return (
    <DestinationJourneyView
      record={record}
      sources={getDestinationSources(record)}
      imageAsset={getDestinationImageAsset(record.identity.slug)}
      horizonTheme={resolveHorizonTheme(record)}
    />
  );
}
