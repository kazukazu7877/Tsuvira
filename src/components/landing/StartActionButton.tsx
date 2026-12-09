"use client";

import { ArrowRight } from "lucide-react";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { cn } from "@/lib/utils";

interface StartActionButtonProps {
  href?: string;
  label?: string;
  variant?: "default" | "hero";
  className?: string;
}

/**
 * Primary CTA component for the Tsuvira landing page.
 */
export function StartActionButton({
  href = "/discover",
  label = "Start discovering",
  variant = "default",
  className,
}: StartActionButtonProps) {
  const isHero = variant === "hero";

  return (
    <TransitionLink
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center justify-center gap-3 rounded-full px-6 py-2.5 text-[14px] font-medium tracking-[0.03em] transition-[transform,background-color,box-shadow,border-color] duration-180 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:translate-y-0 active:scale-[0.985] sm:min-h-[2.85rem] sm:px-7 sm:text-[15px]",
        isHero
          ? "border border-[#F8F7F3]/25 bg-[#F8F7F3] text-[#252C32] shadow-[0_4px_14px_-6px_rgba(0,0,0,0.35)] hover:bg-[#FFFFFF] focus-visible:ring-offset-[#252C32]"
          : "bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(37,44,50,0.08)] hover:bg-primary-hover focus-visible:ring-offset-background",
        className
      )}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={cn(
          "flex size-5 items-center justify-center rounded-full transition-transform duration-180 ease-out group-hover:translate-x-0.5",
          isHero
            ? "bg-[#252C32]/10 text-[#252C32]"
            : "bg-primary-foreground/15 text-primary-foreground"
        )}
      >
        <ArrowRight className="size-3.5" />
      </span>
    </TransitionLink>
  );
}
