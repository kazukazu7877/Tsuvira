"use client";

import { type CSSProperties, useSyncExternalStore } from "react";
import { tsuviraMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  if (typeof window === "undefined" || !window.matchMedia) {
    return () => {};
  }
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
}

interface EditorialRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  distanceY?: number;
  className?: string;
}

/**
 * Staggered editorial opacity + Y-settle reveal using centralised motion tokens.
 * Animation runs via CSS keyframes so initial paint is never interaction-blocked
 * and `prefers-reduced-motion` is respected immediately.
 */
export function EditorialReveal({
  children,
  delayMs = 0,
  distanceY = tsuviraMotion.distances.revealY,
  className,
}: EditorialRevealProps) {
  const style = {
    animationDelay: `${delayMs}ms`,
    "--reveal-y": `${distanceY}px`,
  } as CSSProperties;

  return (
    <div className={cn("tsuvira-editorial-reveal", className)} style={style}>
      {children}
    </div>
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

/**
 * Reusable subtle scale + opacity image reveal for hero and future destination imagery.
 */
export function ImageReveal({
  children,
  delayMs = 0,
  className,
}: ImageRevealProps) {
  return (
    <div
      className={cn("tsuvira-image-settle", className)}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

interface DirectionalStepTransitionProps {
  stepKey: string;
  direction: "forward" | "backward";
  children: React.ReactNode;
  className?: string;
}

/**
 * Direction-aware entrance wrapper for questionnaire steps and review state.
 */
export function DirectionalStepTransition({
  stepKey,
  direction,
  children,
  className,
}: DirectionalStepTransitionProps) {
  return (
    <div
      key={stepKey}
      className={cn(
        direction === "backward"
          ? "tsuvira-step-backward"
          : "tsuvira-step-forward",
        className
      )}
    >
      {children}
    </div>
  );
}

interface RouteTransitionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Consistent brief opacity + 6px vertical settle across App Router navigations.
 */
export function RouteTransition({ children, className }: RouteTransitionProps) {
  return (
    <div className={cn("tsuvira-route-enter flex flex-1 flex-col", className)}>
      {children}
    </div>
  );
}
