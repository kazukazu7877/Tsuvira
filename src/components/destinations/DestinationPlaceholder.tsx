import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { buttonVariants } from "@/components/ui/button";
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
 * Calm editorial destination preview placeholder reserved for Tsuvira's
 * upcoming destination guide experience without inventing facts or pricing.
 */
export function DestinationPlaceholder({ slug }: DestinationPlaceholderProps) {
  const displayName = formatDestinationSlug(slug);

  return (
    <section
      aria-labelledby="destination-foundation-heading"
      className="mx-auto w-full max-w-[44rem]"
    >
      <EditorialReveal delayMs={0} distanceY={10}>
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            Destination guide · {displayName}
          </p>
          <h1
            id="destination-foundation-heading"
            className="font-display text-[2.2rem] font-medium leading-[1.1] tracking-tight text-foreground sm:text-[2.85rem]"
          >
            This destination page is taking shape
          </h1>
          <p className="max-w-xl text-[15.5px] leading-relaxed text-foreground-secondary">
            In-depth destination guides for places like {displayName} will
            appear here as Tsuvira&apos;s destination matching and editorial
            profiles are connected.
          </p>
        </div>
      </EditorialReveal>

      <EditorialReveal delayMs={120} distanceY={8}>
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
          <Link
            href="/discover"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-all duration-180 hover:bg-primary-hover active:scale-[0.985]"
            )}
          >
            <Compass className="size-4" />
            <span>Start discovery</span>
          </Link>

          <Link
            href="/recommendations"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 rounded-full border-border-strong/75 bg-transparent px-5 text-sm font-medium text-foreground transition-all duration-180 hover:border-foreground/40 hover:bg-background-secondary active:scale-[0.985]"
            )}
          >
            <ArrowLeft className="size-4" />
            <span>View travel brief</span>
          </Link>
        </div>
      </EditorialReveal>
    </section>
  );
}
