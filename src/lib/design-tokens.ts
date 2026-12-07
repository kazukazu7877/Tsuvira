/**
 * Centralised Tsuvira Design Tokens
 *
 * Keeps palette, typography, spacing, radii, shadows, and motion settings
 * cleanly defined in one location so the visual system can be refined easily
 * as future milestones (Horizon destination pages, matching engine) arrive.
 */

export const tsuviraTokens = {
  colors: {
    canvas: {
      light: "#F7F4EE", // Warm archival alabaster
      card: "#FCFBF8", // Soft ivory surface
      muted: "#ECE7DD", // Warm travertine stone
      heroOverlay: "#0D1411", // Deep pine-obsidian scrim
    },
    ink: {
      primary: "#171D1A", // Deep forest charcoal
      secondary: "#4C554F", // Editorial slate-olive
      muted: "#6B736D",
      onDark: "#F7F4EE",
      onDarkMuted: "#D5D0C5",
    },
    brand: {
      pine: "#1F3A32", // Primary alpine pine
      pineHover: "#182E27",
      terracotta: "#B85D3B", // Warm horizon terracotta
      terracottaSoft: "#F3E4DC",
      sandstone: "#DFD8CA",
      danger: "#B43E2D",
    },
  },
  typography: {
    displayFontVar: "--font-display",
    sansFontVar: "--font-sans",
    monoFontVar: "--font-mono",
    tracking: {
      wordmark: "0.22em",
      eyebrow: "0.16em",
      tightHeading: "-0.02em",
    },
  },
  spacing: {
    pageMaxWidth: "72rem",
    questionnaireMaxWidth: "46rem",
    sectionGap: "2.5rem",
    cardPaddingDesktop: "2.5rem",
    cardPaddingMobile: "1.25rem",
  },
  radii: {
    card: "1.25rem",
    option: "0.875rem",
    pill: "9999px",
    progressSegment: "9999px",
  },
  shadows: {
    editorialCard:
      "0 1px 2px rgba(23, 29, 26, 0.04), 0 18px 48px -24px rgba(23, 29, 26, 0.14)",
    subtleLift:
      "0 6px 20px -10px rgba(23, 29, 26, 0.14)",
  },
  motion: {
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
    transitionFastMs: 180,
    transitionBaseMs: 260,
  },
} as const;
