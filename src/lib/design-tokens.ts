/**
 * Centralised Tsuvira Design Tokens
 *
 * Single source of truth for Tsuvira's warm editorial colour palette,
 * deliberate two-font typography system, spacing, radii, shadows, and motion.
 */

export const tsuviraTokens = {
  colors: {
    background: {
      primary: "#F7F4EE", // Archival alabaster
      secondary: "#EFEAE0", // Pale travertine
      surface: "#FCFBF8", // Soft ivory paper
      surfaceMuted: "#F2EDE3",
      heroCanvas: "#0D1310", // Deep obsidian-pine
    },
    text: {
      primary: "#171D1A", // Deep forest charcoal
      secondary: "#4E5751", // Muted olive graphite
      muted: "#6B726B",
      disabled: "#9B9E97",
      onDark: "#F6F2EA",
      onDarkSecondary: "#D6D1C6",
      onDarkMuted: "#B7B2A6",
    },
    accent: {
      pine: "#1F3A32",
      pineHover: "#172C26",
      pineForeground: "#FAF7F2",
      terracotta: "#B85D3B",
      terracottaHover: "#9F4E30",
      terracottaSoft: "#F2E5DE",
      terracottaForeground: "#FAF7F2",
    },
    border: {
      subtle: "#DFD8CA",
      strong: "#C7BEAC",
      input: "#D2CAB9",
      onDark: "rgba(246, 242, 234, 0.22)",
    },
    state: {
      selectionBg: "rgba(31, 58, 50, 0.055)",
      selectionBorder: "#1F3A32",
      disabledBg: "#EAE4D8",
      focusRing: "#1F3A32",
      danger: "#A93B2B",
    },
  },
  typography: {
    displayFontVar: "--font-display",
    sansFontVar: "--font-sans",
    scale: {
      display: "clamp(2.5rem, 5.2vw, 5rem)",
      h1: "clamp(1.85rem, 3.2vw, 2.75rem)",
      h2: "clamp(1.375rem, 2.2vw, 1.875rem)",
      h3: "1.125rem",
      bodyLarge: "1.0625rem",
      body: "0.9375rem",
      supporting: "0.875rem",
      meta: "0.75rem",
    },
  },
  spacing: {
    pageMaxWidth: "74rem",
    editorialMaxWidth: "44rem",
    sectionGap: "2.5rem",
  },
  radii: {
    editorial: "0.5rem",
    control: "0.625rem",
    pill: "9999px",
  },
  shadows: {
    subtle: "0 1px 2px rgba(23, 29, 26, 0.04)",
    surface: "0 14px 36px -24px rgba(23, 29, 26, 0.14)",
    ctaHover: "0 18px 36px -14px rgba(13, 19, 16, 0.45)",
  },
} as const;
