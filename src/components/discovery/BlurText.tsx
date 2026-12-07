"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { tsuviraMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface BlurTextProps {
  text: string;
  effect?: "focus" | "slide";
  animateBy?: "words" | "characters";
  trigger?: "load" | "mount";
  stepDuration?: number;
  delay?: number;
  blur?: number;
  distance?: number;
  direction?: "top" | "bottom" | "left" | "right";
  loop?: boolean;
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
}

/**
 * React Bits BlurText component powered by `motion/react`.
 *
 * Used strictly on questionnaire headings with restrained focus reveal,
 * zero layout shift, and immediate static rendering under reduced-motion.
 * Remount via `key={question.id}` on step transitions.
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
  const prefersReduced = useReducedMotion();

  const segments = useMemo(() => {
    if (animateBy === "characters") {
      return Array.from(text);
    }
    return text.split(" ");
  }, [animateBy, text]);

  const effectiveDistance = effect === "focus" ? distance : distance || 10;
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

        return (
          <motion.span
            key={`${index}-${segment}`}
            aria-hidden="true"
            initial={
              prefersReduced
                ? { opacity: 1, filter: "blur(0px)", x: 0, y: 0 }
                : {
                    opacity: 0,
                    filter: `blur(${blur}px)`,
                    x: offsetX,
                    y: offsetY,
                  }
            }
            animate={{ opacity: 1, filter: "blur(0px)", x: 0, y: 0 }}
            transition={{
              duration: prefersReduced ? 0 : stepDuration,
              delay: prefersReduced ? 0 : (index * delay) / 1000,
              ease: tsuviraMotion.easings.entrance,
              repeat: loop ? Infinity : 0,
            }}
            className="inline-block will-change-[transform,filter,opacity]"
          >
            {segment === " " ? "\u00A0" : segment}
            {animateBy === "words" && !isLast ? "\u00A0" : null}
          </motion.span>
        );
      })}
    </Component>
  );
}
