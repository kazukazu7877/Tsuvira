/**
 * Centralised Tsuvira Motion System
 *
 * One coherent route entrance owner (`PageEntrance` in `template.tsx`) with
 * calm, immediate opacity + subtle settle. Never layers competing exits,
 * spring bounces, or heavy SVG stroke recalculations during route changes.
 */

export const tsuviraMotion = {
  durations: {
    control: 0.16,
    selection: 0.18,
    content: 0.22,
    question: 0.24,
    routeEnter: 0.21,
    heroReveal: 0.45,
  },
  easings: {
    entrance: [0.22, 1, 0.36, 1] as const,
    interaction: [0.2, 0.7, 0.2, 1] as const,
  },
  variants: {
    route: {
      initial: { opacity: 0, y: 4 },
      animate: { opacity: 1, y: 0 },
    },
    editorialReveal: {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
    },
    imageReveal: {
      initial: { opacity: 0, scale: 1.02 },
      animate: { opacity: 1, scale: 1 },
    },
  },
  reviewItemStagger: 0.025,
  blurText: {
    effect: "focus" as const,
    animateBy: "words" as const,
    trigger: "load" as const,
    stepDurationSeconds: 0.24,
    delayMs: 40,
    blurPx: 5,
    distancePx: 0,
    loop: false,
  },
} as const;
