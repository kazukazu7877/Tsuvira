"use client";

import { ArrowRight } from "lucide-react";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { cn } from "@/lib/utils";

interface StartActionButtonProps {
  href?: string;
  label?: string;
  className?: string;
}

/**
 * Isolated START CTA component for the Tsuvira landing page.
 * Preserves a clean boundary for future visual button customisation.
 */
export function StartActionButton({
  href = "/discover",
  label = "START",
  className,
}: StartActionButtonProps) {
  return (
    <TransitionLink
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-primary px-6 py-2.5 text-[14px] font-medium tracking-[0.12em] text-primary-foreground shadow-[0_1px_2px_rgba(37,44,45,0.08)] transition-[transform,background-color,box-shadow] duration-180 ease-out hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[0_10px_22px_-14px_rgba(37,44,45,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-0 active:scale-[0.985] sm:min-h-12 sm:px-7 sm:text-[14.5px]",
        className
      )}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="flex size-5 items-center justify-center rounded-full bg-primary-foreground/15 text-primary-foreground transition-transform duration-180 ease-out group-hover:translate-x-0.5"
      >
        <ArrowRight className="size-3.5" />
      </span>
    </TransitionLink>
  );
}
