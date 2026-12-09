/**
 * Centralised Tsuvira Design Tokens — Mountain Slate
 *
 * Derived directly from Tsuvira's layered mountain sunrise hero:
 * crisp morning limestone mist, dark forested foreground ink, muted
 * mountain slate blue, and a sparing hint of warm morning sunlight.
 */

export const tsuviraTokens = {
  colors: {
    canvas: "#F2F1EC",
    surface: "#F8F7F3",
    surfaceSecondary: "#E7E9E7",
    text: {
      primary: "#252C32",
      secondary: "#515A61",
      muted: "#6B747C",
      disabled: "#959D9F",
    },
    accent: {
      slate: "#607991", // Signature muted mountain slate blue
      primary: "#51697F", // High-contrast AA slate blue button/interactive fill
      hover: "#3F5468",
      mist: "#A3AFB3",
      soft: "#E7ECEF",
      foreground: "#F8F7F3",
      sunlit: "#C5AE82", // Sparing sunrise horizon highlight
    },
    border: {
      fine: "#D7DAD8",
      strong: "#BFC5C4",
      focus: "#607991",
    },
    state: {
      error: "#9F4D44",
      disabledSurface: "#E5E7E4",
      selectionSurface: "#E7ECEF",
      selectionBorder: "#607991",
    },
  },
  typography: {
    displayFontVar: "--font-tsuvira-display", // Literata
    sansFontVar: "--font-tsuvira-sans", // Work Sans
    scale: {
      heroHeadline: "clamp(2.15rem, 3.8vw, 3.375rem)", // ~34px mobile -> 54px desktop
      sectionHeading: "clamp(1.6rem, 2.5vw, 2.4rem)", // ~26px mobile -> 38px desktop
      subHeading: "clamp(1.25rem, 1.7vw, 1.55rem)",
      body: "0.96875rem", // 15.5px
      supporting: "0.90625rem", // 14.5px
      metadata: "0.78125rem", // 12.5px
    },
  },
  spacing: {
    pageMaxWidth: "74rem",
    editorialMaxWidth: "46rem",
  },
  radii: {
    control: "0.5rem",
    surface: "0.75rem",
    pill: "9999px",
  },
} as const;
