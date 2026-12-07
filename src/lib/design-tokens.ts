/**
 * Centralised Tsuvira Design Tokens — Quiet Cartography
 *
 * Palette: Limestone, Ink & Atlantic.
 * Visual balance target: ~70% neutral limestone canvas & surfaces,
 * ~20% dark printing ink, ~8% Atlantic accent, sparing aged-brass highlight.
 */

export const tsuviraTokens = {
  colors: {
    canvas: "#F3F1EA", // Limestone paper main ground
    surface: "#FAF9F5", // Primary paper surface
    surfaceSecondary: "#E9E7DF", // Secondary weathered limestone
    text: {
      primary: "#252C2D", // Dark printing ink
      secondary: "#5C6463", // Accessible slate-ink secondary copy (~5.4:1 on canvas)
      muted: "#79807C", // Subtle archival metadata
      disabled: "#919692",
    },
    accent: {
      primary: "#45636A", // Weathered Atlantic
      hover: "#344F55", // Deeper Atlantic hover
      soft: "#E4EBE8", // Soft Atlantic tint for selected surfaces
      foreground: "#FAF9F5",
      highlight: "#A58A65", // Aged natural map-detail highlight (used sparingly)
    },
    border: {
      fine: "#D8D7CF",
      strong: "#C1C0B7",
      focus: "#45636A",
    },
    state: {
      error: "#A45248",
      disabledSurface: "#EAE8E0",
      selectionSurface: "#E4EBE8",
      selectionBorder: "#45636A",
    },
  },
  typography: {
    displayFontVar: "--font-tsuvira-display", // Newsreader
    sansFontVar: "--font-tsuvira-sans", // Source Sans 3
    scale: {
      heroDisplay: "clamp(2.85rem, 6.2vw, 5.5rem)", // ~46px mobile -> 88px desktop
      pageHeading: "clamp(2.25rem, 3.6vw, 3.5rem)", // ~36px mobile -> 56px desktop
      sectionHeading: "clamp(1.75rem, 2.4vw, 2.35rem)", // ~28px mobile -> 38px desktop
      subheading: "clamp(1.25rem, 1.6vw, 1.5rem)", // ~20px -> 24px
      bodyLarge: "1.0625rem", // 17px
      body: "1rem", // 16px
      supporting: "0.875rem", // 14px
      metadata: "0.8125rem", // 13px
    },
  },
  spacing: {
    pageMaxWidth: "74rem",
    editorialMaxWidth: "44rem",
  },
  radii: {
    control: "0.5rem",
    surface: "0.625rem",
    pill: "9999px",
  },
} as const;
