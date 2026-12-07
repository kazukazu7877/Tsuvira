import { ArrowLeft, Compass } from "lucide-react";
import { TransitionLink } from "@/components/layout/TransitionLink";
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
 * upcoming Horizon destination guide experience without inventing facts or pricing.
 */
export function DestinationPlaceholder({ slug }: DestinationPlaceholderProps) {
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
            Full destination guides for places such as {displayName} will be
            introduced in the next phase of Tsuvira&apos;s development.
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
