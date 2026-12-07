/**
 * Centralised Tsuvira Motion Tokens
 *
 * Pure server- and client-safe constants for durations, easing curves,
 * entrance presets, and stagger intervals.
 */
export const tsuviraMotion = {
  durations: {
    instant: 0,
    fast: 180,
    base: 280,
    editorial: 460,
    heroImage: 950,
  },
  easings: {
    editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
    standard: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    exit: "cubic-bezier(0.4, 0, 1, 1)",
  },
  distances: {
    routeY: 6,
    revealY: 12,
    stepX: 16,
    ctaHoverY: -2,
  },
  landingStaggerMs: {
    image: 0,
    wordmark: 90,
    eyebrow: 170,
    tagline: 240,
    copy: 340,
    cta: 430,
    attribution: 520,
  },
  reviewItemStaggerMs: 32,
  blurText: {
    effect: "focus" as const,
    animateBy: "words" as const,
    trigger: "load" as const,
    stepDurationSeconds: 0.25,
    delayMs: 45,
    blurPx: 6,
    distancePx: 0,
    loop: false,
  },
} as const;
