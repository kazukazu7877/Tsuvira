/**
 * Centralised Tsuvira Design Tokens — Deep Marine, Atlantic Blue & Warm Paper
 *
 * Evokes coastal cartography, oceanic relief, glacier mist, warm travel paper,
 * and understated sand accents without neon, glows, or generic SaaS templates.
 */

export const tsuviraTokens = {
  colors: {
    canvas: "#F5F3ED", // Warm paper
    surface: "#FAFAF7", // Clean elevated paper surface
    surfacePaleBlue: "#EDF2F4", // Glacier mist / questionnaire soft surface
    glacierMist: "#DCE6EB", // Light mist & divider surfaces
    marineInk: "#1B3040", // Deep marine ink (wordmark, headings, selected cells)
    midnightBlue: "#243C4D", // Pointer hover darkening & dark UI emphasis
    atlanticBlue: "#45677E", // Primary editorial accent, links, progress
    mutedSlate: "#718897", // Quiet annotations & secondary labels
    sandAccent: "#B7A889", // Natural sand detail (sparingly used)
    bodyText: "#27343D", // Comfortable readable prose ink
    state: {
      error: "#9B4138",
      disabledSurface: "#E4E9EC",
      disabledText: "#8C9AA3",
    },
  },
  typography: {
    displayFontVar: "--font-tsuvira-display", // Literata
    sansFontVar: "--font-tsuvira-sans", // Work Sans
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
