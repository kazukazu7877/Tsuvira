"use client";

import { useRouteTransition } from "@/components/layout/AppShell";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { cn } from "@/lib/utils";

function getRouteContextLabel(pathname: string): string | null {
  if (pathname === "/discover") return "Discovery";
  if (pathname === "/recommendations") return "Shortlist";
  if (pathname.startsWith("/destinations/")) return "Destination guide";
  return null;
}

/**
 * Persistent single-instance TSUVIRA wordmark header mounted inside `AppShell`.
 * Displays strictly the wordmark alone (`TSUVIRA`, with zero icon/symbol) and
 * zero top-right call-to-action buttons on the landing page.
 */
export function BrandHeader({ className }: { className?: string }) {
  const { currentPath } = useRouteTransition();
  const isDiscover = currentPath === "/discover";
  const contextLabel = getRouteContextLabel(currentPath);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 w-full border-b border-border/80 transition-colors duration-200",
        isDiscover ? "bg-pale-blue text-marine" : "bg-background text-marine",
        className
      )}
    >
      <div className="mx-auto flex h-16 max-w-[78rem] items-center justify-between gap-4 px-6 sm:h-[4.25rem] sm:px-10 lg:px-14">
        <TransitionLink
          href="/"
          aria-label="TSUVIRA home"
          className="inline-flex min-w-0 items-center rounded-sm py-1 text-marine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="font-display text-[20px] font-medium tracking-[0.22em] sm:text-[22px]">
            TSUVIRA
          </span>
        </TransitionLink>

        {contextLabel && (
          <span className="shrink-0 text-[13.5px] font-medium text-atlantic">
            {contextLabel}
          </span>
        )}
      </div>
    </header>
  );
}
