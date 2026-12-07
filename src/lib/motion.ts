/**
 * Centralised Tsuvira Motion System
 *
 * Restrained, predictable durations and easing curves shared across
 * route navigation, hero cartography, questionnaire steps, and controls.
 * Never uses spring bouncing, elastic overshoot, or competing animations.
 */

export const tsuviraMotion = {
  durations: {
    control: 0.16,
    selection: 0.18,
    content: 0.24,
    question: 0.28,
    routeExit: 0.14,
    routeEnter: 0.26,
    heroReveal: 0.7,
    atlasLine: 0.85,
  },
  easings: {
    entrance: [0.22, 1, 0.36, 1] as const,
    exit: [0.4, 0, 1, 1] as const,
    interaction: [0.2, 0.7, 0.2, 1] as const,
  },
  variants: {
    route: {
      initial: { opacity: 0, y: 6 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -4 },
    },
    editorialReveal: {
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
    },
    imageReveal: {
      initial: { opacity: 0, scale: 1.025 },
      animate: { opacity: 1, scale: 1 },
    },
  },
  landingStagger: {
    atlas: 0.04,
    headline: 0.08,
    copy: 0.18,
    cta: 0.26,
  },
  reviewItemStagger: 0.03,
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
