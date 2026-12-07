# TSUVIRA

**YOUR NEXT DESTINATION, DISCOVERED.**

Tsuvira is an AI-powered travel discovery and destination recommendation platform designed to help travellers find destinations aligned with their departure origin, travel dates, available time, per-person budget, travel companions, primary motivation, preferred surroundings, desired experiences, travel rhythm, and non-negotiable constraints.

## Current Development Stage

**Milestone 2 — Quiet Cartography Identity & Verified Destination Intelligence**

Tsuvira combines a bespoke editorial interface (**Limestone, Ink & Atlantic** with `Newsreader` + `Source Sans 3`) and a persistent single-header motion architecture with a deterministic, provenance-backed 24-destination recommendation engine.

## Implemented Features

- **Quiet Cartography Visual Identity (`/`):**
  - Persistent single-instance header (`BrandHeader` mounted inside `AppShell`) eliminating header unmount/remount flicker during navigation back to home.
  - Bespoke vector contour artwork (`OpenAtlasIllustration`) on `#F3F1EA` limestone canvas with exact tagline `YOUR NEXT DESTINATION, DISCOVERED.` and an isolated `START` action leading to `/discover`.
- **Guided Discovery Questionnaire (`/discover`):**
  - Ten finalised questions presented one step at a time with directional transitions (`motion/react` + reduced-motion compliance) and a ten-segment progress indicator with forward-jump protection.
  - Origin validation (`Q01`) resolving departure inputs deterministically to ISO 3166-1 alpha-2 country codes (`src/lib/discovery/origin-resolver.ts`) while asking for clarification on ambiguous or state-only entries rather than guessing from IP/location.
  - Structured selection constraints across travel months vs `Flexible`, duration brackets, multi-currency total budget per person (excluding shopping), up to 2 surroundings, up to 3 experiences, travel rhythm, and optional mutually exclusive `Domestic only` / `International only`, climate, and mobility/environment filters.
- **Verified Starter Catalogue & Source Provenance (`src/data/destinations/`, `src/lib/destinations/`):**
  - 24 curated starter destinations spanning India and major global regions, backed by a registered provenance manifest (WMO World Weather Information Service normals, national met services via Wikipedia WeatherBox, official tourism portals, and Wikipedia/GeoNames geography).
  - Explicit `DataQuality` tracking (`verified`, `indicative`, `unknown`) so missing or unverified fields—such as unverified step-free access or unpriced return airfares—remain explicitly `unknown` rather than fabricated.
- **Deterministic Matching Engine (`src/lib/recommendations/`):**
  - Origin-relative domestic/international checks, monthly climate thresholds evaluated against selected travel months, strict `step-free-low-walking` verification rejecting unknown/limited entries, seasonal crowd filtering, and pluggable `TravelCostProvider` / `RouteFeasibilityProvider` interfaces.
  - Separates indicative daily on-location spending from unpriced origin return transport while ruling out destinations whose verified on-location minimum alone exceeds the budget.
  - Normalised centralised weighting with coverage tracking, deterministic `slug` tie-breaking, honest `< 5` and `0` match handling, and consumer-friendly reasons free of internal formulas or scores.
- **Recommendations & Destination Dossiers (`/recommendations`, `/destinations/[slug]`):**
  - Editorial ranked shortlist paired with a full travel brief review and per-destination pages presenting climatology, practical terrain/accessibility notes, indicative spending context, and referenced external sources.

## Technology Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components)
- **UI Library:** React 19
- **Language:** TypeScript (`strict`)
- **Styling:** Tailwind CSS v4 + centralised tokens in `src/lib/design-tokens.ts`
- **Motion:** `motion` (`motion/react` with `<MotionConfig reducedMotion="user">`)
- **Component Primitives:** shadcn/ui (`base-nova`, `@base-ui/react`, `lucide-react`)
- **Linting & Testing:** ESLint (`eslint-config-next`) and Node built-in test runner (`node:test`)

## Project Structure

```text
public/
  images/
    hero-lofoten.jpg          # Retained CC BY-SA 4.0 Lofoten photograph (unused on `/` editorial hero)
src/
  app/
    layout.tsx                # Root Newsreader + Source Sans 3 fonts and persistent AppShell
    template.tsx              # Coordinated App Router page entrance wrapper
    page.tsx                  # Editorial landing page (`/`)
    discover/page.tsx         # Ten-question guided discovery flow (`/discover`)
    recommendations/page.tsx  # Ranked recommendations & travel brief (`/recommendations`)
    destinations/[slug]/page.tsx # Verified destination guide & source provenance (`/destinations/[slug]`)
  components/
    ui/                       # shadcn/ui primitives
    layout/                   # Persistent BrandHeader, AppShell transition coordinator, TransitionLink
    motion/                   # Unified motion primitives & reduced-motion support
    landing/                  # Editorial hero, OpenAtlasIllustration SVG, isolated START button
    discovery/                # BlurText, ChoiceCards, QuestionShell, ReviewScreen, 10 steps
    recommendations/          # Consumer-facing recommendation shortlist & travel brief
    destinations/             # Destination dossier & graceful fallback for unlisted slugs
  data/
    destinations/             # Curated verified starter dataset & registered source manifest
  lib/
    design-tokens.ts          # Limestone, Ink & Atlantic palette and typographic scale
    motion.ts                 # Centralised durations, easings, and stagger tokens
    discovery/                # Question definitions, origin ISO resolver, config, and validation
    destinations/             # Destination types, quality rules, provenance validation, repository helpers
    recommendations/          # Weights config, cost/route provider boundaries, constraints, scoring, service
tests/
  tsuvira.test.mjs            # Deterministic questionnaire, origin, filtering, scoring & ranking tests
```

## Getting Started

### Prerequisites

- Node.js `20.9.0+`
- npm

### Installation

```bash
npm install
```

### Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification, Linting & Production Build

```bash
npm test
npm run lint
npm run build
npm run start
```

## Provenance & Component Notes

- **Authoritative Sources:** Geographical coordinates, elevations, and monthly climatology figures in `src/data/destinations/` trace directly to WMO World Weather Information Service city normals, cited met-office WeatherBox records, and official civic/tourism portals listed in `src/data/destinations/sources.ts`.
- **Return Transport & Live Availability:** `TravelCostProvider` and transfer counts in `RouteFeasibilityProvider` remain unconfigured (`unknown`) by default until a real fare/route integration is supplied.
- **Landing `START` Button:** [src/components/landing/StartActionButton.tsx](file:///C:/Users/Krishiv/OneDrive/Desktop/TSUVIRA/src/components/landing/StartActionButton.tsx) preserves an isolated boundary where the final custom liquid-gradient component source can be swapped in directly.
