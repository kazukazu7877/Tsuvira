"use client";

import { type CSSProperties, useMemo } from "react";
import { tsuviraMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface BlurTextProps {
  text: string;
  /** Visual preset matching React Bits BlurText controls */
  effect?: "focus" | "slide";
  animateBy?: "words" | "characters";
  trigger?: "load" | "mount";
  /** Duration per word/segment step in seconds (recommended: ~0.25s) */
  stepDuration?: number;
  /** Delay between staggered segments in milliseconds (recommended: ~45ms) */
  delay?: number;
  /** Initial blur radius in px (recommended: ~6) */
  blur?: number;
  /** Initial directional offset in px (recommended: 0) */
  distance?: number;
  direction?: "top" | "bottom" | "left" | "right";
  loop?: boolean;
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
}

/**
 * React Bits BlurText adaptation for Tsuvira question headings.
 *
 * Uses CSS keyframes (`tsuvira-blur-focus`) with zero layout shift and strict
 * `prefers-reduced-motion` support. Remount via `key={question.id}` on step change.
 */
export function BlurText({
  text,
  effect = tsuviraMotion.blurText.effect,
  animateBy = tsuviraMotion.blurText.animateBy,
  trigger = tsuviraMotion.blurText.trigger,
  stepDuration = tsuviraMotion.blurText.stepDurationSeconds,
  delay = tsuviraMotion.blurText.delayMs,
  blur = tsuviraMotion.blurText.blurPx,
  distance = tsuviraMotion.blurText.distancePx,
  direction = "top",
  loop = tsuviraMotion.blurText.loop,
  as: Component = "h1",
  className,
}: BlurTextProps) {
  const segments = useMemo(() => {
    if (animateBy === "characters") {
      return Array.from(text);
    }
    return text.split(" ");
  }, [animateBy, text]);

  const effectiveDistance = effect === "focus" ? distance : distance || 12;
  const offsetX =
    direction === "left"
      ? -effectiveDistance
      : direction === "right"
        ? effectiveDistance
        : 0;
  const offsetY =
    direction === "top"
      ? -effectiveDistance
      : direction === "bottom"
        ? effectiveDistance
        : 0;

  return (
    <Component
      aria-label={text}
      data-blur-trigger={trigger}
      className={cn("flex flex-wrap gap-y-1", className)}
    >
      {segments.map((segment, index) => {
        const isLast = index === segments.length - 1;
        const style = {
          "--blur-amount": `${blur}px`,
          "--blur-offset-x": `${offsetX}px`,
          "--blur-offset-y": `${offsetY}px`,
          animationDuration: `${stepDuration}s`,
          animationDelay: `${index * delay}ms`,
          animationIterationCount: loop ? "infinite" : "1",
        } as CSSProperties;

        return (
          <span
            key={`${index}-${segment}`}
            aria-hidden="true"
            className="tsuvira-blur-word"
            style={style}
          >
            {segment === " " ? "\u00A0" : segment}
            {animateBy === "words" && !isLast ? "\u00A0" : null}
          </span>
        );
      })}
    </Component>
  );
}
