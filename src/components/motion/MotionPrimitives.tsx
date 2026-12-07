"use client";

import { motion, useReducedMotion } from "motion/react";
import { tsuviraMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Single page-level entrance wrapper used by `src/app/template.tsx`.
 * Coordinates cleanly with `AppShell`'s exit transition without remounting
 * the shared `<BrandHeader />`.
 */
export function PageEntrance({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced ? { opacity: 1, y: 0 } : tsuviraMotion.variants.route.initial
      }
      animate={tsuviraMotion.variants.route.animate}
      transition={{
        duration: prefersReduced ? 0 : tsuviraMotion.durations.routeEnter,
        ease: tsuviraMotion.easings.entrance,
      }}
      className={cn("flex flex-1 flex-col", className)}
    >
      {children}
    </motion.div>
  );
}

interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  distanceY?: number;
  className?: string;
}

/**
 * Restrained opacity + vertical settle for editorial headlines, summaries, and results.
 */
export function EditorialReveal({
  children,
  delay = 0,
  distanceY = 10,
  className,
}: EditorialRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: distanceY }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReduced ? 0 : tsuviraMotion.durations.content,
        delay: prefersReduced ? 0 : delay,
        ease: tsuviraMotion.easings.entrance,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Reusable image reveal preset reserved for destination photography (e.g., Horizon).
 */
export function ImageReveal({
  children,
  delay = 0,
  className,
}: ImageRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 1, scale: 1 }
          : tsuviraMotion.variants.imageReveal.initial
      }
      animate={tsuviraMotion.variants.imageReveal.animate}
      transition={{
        duration: prefersReduced ? 0 : tsuviraMotion.durations.heroReveal,
        delay: prefersReduced ? 0 : delay,
        ease: tsuviraMotion.easings.entrance,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface DirectionalStepTransitionProps {
  stepKey: string;
  direction: "forward" | "backward";
  children: React.ReactNode;
  className?: string;
}

/**
 * Direction-aware entrance wrapper for questionnaire answer controls.
 */
export function DirectionalStepTransition({
  stepKey,
  direction,
  children,
  className,
}: DirectionalStepTransitionProps) {
  const prefersReduced = useReducedMotion();
  const offsetX = direction === "backward" ? -14 : 14;

  return (
    <motion.div
      key={stepKey}
      initial={
        prefersReduced ? { opacity: 1, x: 0 } : { opacity: 0, x: offsetX }
      }
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: prefersReduced ? 0 : tsuviraMotion.durations.question,
        ease: tsuviraMotion.easings.entrance,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
