/**
 * Centralised Tsuvira Motion System — Mountain Slate
 *
 * One unified route transition owner (`PageEntrance` in `template.tsx`) with
 * zero blank exit frames (`opacity: 0.88 -> 1`), restrained question slides,
 * and reduced-motion compliance throughout.
 */

export const tsuviraMotion = {
  durations: {
    control: 0.16,
    selection: 0.18,
    content: 0.24,
    question: 0.26,
    routeEnter: 0.2,
    heroReveal: 0.4,
  },
  easings: {
    entrance: [0.22, 1, 0.36, 1] as const,
    interaction: [0.2, 0.7, 0.2, 1] as const,
  },
  variants: {
    route: {
      initial: { opacity: 0.88, y: 2 },
      animate: { opacity: 1, y: 0 },
    },
    editorialReveal: {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
    },
    imageReveal: {
      initial: { opacity: 0.92, scale: 1.01 },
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
