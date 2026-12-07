import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DestinationPlaceholderProps {
  slug: string;
}

/**
 * Architectural route boundary reserved for Tsuvira's original Horizon
 * destination-detail experience in a subsequent implementation milestone.
 */
export function DestinationPlaceholder({ slug }: DestinationPlaceholderProps) {
  return (
    <section
      aria-labelledby="destination-foundation-heading"
      className="mx-auto w-full max-w-3xl rounded-2xl border border-border/90 bg-card p-6 shadow-[0_1px_2px_rgba(23,29,26,0.04),0_18px_48px_-24px_rgba(23,29,26,0.14)] sm:p-10"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge
          variant="secondary"
          className="rounded-full border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
        >
          /destinations/{slug}
        </Badge>
        <Badge
          variant="outline"
          className="rounded-full border-accent/35 bg-terracotta-soft/50 px-3 py-1 text-[11px] font-medium text-accent"
        >
          Reserved for Horizon integration
        </Badge>
      </div>

      <h1
        id="destination-foundation-heading"
        className="mt-5 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
      >
        Destination detail architecture
      </h1>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
        This dynamic route is established as the architectural boundary for
        Tsuvira&apos;s original Horizon destination experience, to be integrated
        once verified destination profiles and the recommendation catalog are
        connected.
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Link
          href="/discover"
          className={cn(
            buttonVariants({ variant: "default" }),
            "h-11 rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90"
          )}
        >
          <Compass className="size-4" />
          <span>Start discovery</span>
        </Link>

        <Link
          href="/recommendations"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-11 rounded-full border-border bg-transparent px-5"
          )}
        >
          <ArrowLeft className="size-4" />
          <span>Recommendations boundary</span>
        </Link>
      </div>
    </section>
  );
}
