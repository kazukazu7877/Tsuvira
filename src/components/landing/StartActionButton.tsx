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
 * Primary discovery CTA anchored in Deep Marine Ink / Midnight Blue.
 */
export function StartActionButton({
  href = "/discover",
  label = "Start discovering",
  className,
}: StartActionButtonProps) {
  return (
    <TransitionLink
      href={href}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary px-7 py-3 text-[15px] font-medium tracking-[0.02em] text-primary-foreground shadow-[0_2px_8px_rgba(27,48,64,0.14)] transition-[transform,background-color,box-shadow] duration-180 ease-out hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-0 active:scale-[0.985]",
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
