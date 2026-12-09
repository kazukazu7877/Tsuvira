"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { cn } from "@/lib/utils";

function getRouteContextLabel(pathname: string): string | null {
  if (pathname === "/discover") return "Discovery";
  if (pathname === "/recommendations") return "Your shortlist";
  if (pathname.startsWith("/destinations/")) return "Destination guide";
  return null;
}

function RouteContextLabel() {
  const pathname = usePathname();
  const contextLabel = getRouteContextLabel(pathname);

  if (!contextLabel) return null;

  return (
    <span className="shrink-0 text-[13.5px] font-medium text-foreground-secondary">
      {contextLabel}
    </span>
  );
}

/**
 * Persistent minimal TSUVIRA header mounted once in `AppShell`.
 * Contains no top-right CTA on `/` so the hero retains quiet visual hierarchy,
 * while remaining completely stationary across internal navigation.
 */
export function BrandHeader({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        "sticky top-0 z-30 w-full border-b border-border/80 bg-background text-foreground",
        className
      )}
    >
      <div className="mx-auto flex h-14 max-w-[74rem] items-center justify-between gap-4 px-5 sm:h-16 sm:px-8 lg:px-12">
        <TransitionLink
          href="/"
          aria-label="TSUVIRA home"
          className="group inline-flex min-w-0 items-center gap-2.5 rounded-sm py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span
            aria-hidden="true"
            className="flex size-6 shrink-0 items-center justify-center rounded-full border border-border-strong bg-card text-slate transition-colors duration-150 group-hover:border-slate"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-3.5"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <circle cx="12" cy="12" r="7.5" strokeOpacity="0.45" />
              <path d="M12 4.5v3M12 16.5v3M4.5 12h3M16.5 12h3" />
              <circle
                cx="12"
                cy="12"
                r="1.4"
                fill="var(--sunlit)"
                stroke="none"
              />
            </svg>
          </span>
          <span className="font-display text-[18px] font-medium tracking-[0.18em] text-foreground sm:text-[20px]">
            TSUVIRA
          </span>
        </TransitionLink>

        <Suspense fallback={null}>
          <RouteContextLabel />
        </Suspense>
      </div>
    </header>
  );
}
