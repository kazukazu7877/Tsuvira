# TSUVIRA

**YOUR NEXT DESTINATION, DISCOVERED.**

Tsuvira is an evolving travel-discovery and destination recommendation platform designed to help travellers find destinations aligned with their departure origin, travel dates, available time, total per-person budget, travel companions, primary motivation, preferred surroundings, desired experiences, travel rhythm, and non-negotiable constraints.

## Current Development Stage

**V1 Foundation** — Core application setup, editorial landing experience, ten-question guided discovery flow, typed discovery profile handoff, and architectural boundaries for recommendations and destination detail pages.

## Implemented Features (V1 Foundation)

- **Editorial Landing Page (`/`):** TSUVIRA wordmark, official tagline, purposeful supporting copy, verified Lofoten hero imagery, and an isolated temporary `START` action leading to `/discover`.
- **Guided Discovery Questionnaire (`/discover`):** Ten structured questions presented one step at a time with:
  - Ten-segment progress indicator with forward-jump prevention over unanswered required steps.
  - React Bits `BlurText`-inspired word-focus heading transitions respecting `prefers-reduced-motion`.
  - Free-text origin (`Starting point`), mutually exclusive `Flexible` vs. month picks (`Travel window`), single-choice selectors (`Available time`, `Travel companions`, `Primary motivation`, `Travel rhythm`), structured numeric currency + scope explanation (`Budget`), Panel Choice Cards-inspired terrain cards limited to two picks (`Preferred surroundings`), compact multi-select limited to three picks (`Desired experiences`), and optional grouped `Non-negotiables` with mutually exclusive `Domestic only` / `International only` scope.
  - Back navigation preserving answers and a dedicated **Review** screen with per-question editing and the **Discover my destinations** handoff action.
- **Typed Profile & Service Boundaries (`src/lib/discovery/`, `src/lib/recommendations/`):** Strongly typed `DiscoveryProfile` validation and a four-stage recommendation workflow contract (`Apply hard constraints` -> `Calculate preference compatibility` -> `Rank eligible destinations` -> `Return top five destinations`).
- **Route Architecture Foundations:** `/recommendations` service-boundary inspection screen and `/destinations/[slug]` route shell reserved for future destination pages.

## Planned Development Milestones

The following capabilities are **not yet implemented** in V1 and are planned for subsequent milestones:

- **Verified Destination Catalogue & Matching Engine:** Integrating a real, verified destination dataset to execute hard-constraint filtering, compatibility scoring, and top-five destination ranking.
- **Horizon Destination Experience (`/destinations/[slug]`):** Integrating the original Horizon destination-detail layout and editorial content.
- **Original Custom `START` Action:** Swapping the isolated temporary button in `src/components/landing/StartActionButton.tsx` with the final liquid-gradient component source.
- **Live Travel Intelligence:** Connecting real-time destination data and AI-assisted curation once a verified backend integration is configured.

## Technology Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components)
- **UI Library:** React 19
- **Language:** TypeScript (`strict`)
- **Styling:** Tailwind CSS v4 + centralised tokens in `src/lib/design-tokens.ts`
- **Component Primitives:** shadcn/ui (`base-nova`, `@base-ui/react`, `lucide-react`)
- **Linting:** ESLint (`eslint-config-next`)

## Project Structure

```text
public/
  images/
    hero-lofoten.jpg          # Local verified hero photograph
src/
  app/
    template.tsx              # Consistent App Router route transition wrapper
    page.tsx                  # Landing page (`/`)
    discover/
      page.tsx                # Ten-question guided discovery flow (`/discover`)
    recommendations/
      page.tsx                # Customer-facing travel brief & recommendation route (`/recommendations`)
    destinations/
      [slug]/
        page.tsx              # Reserved destination-detail route (`/destinations/[slug]`)
  components/
    ui/                       # shadcn/ui primitives
    layout/                   # Shared TSUVIRA header/wordmark
    motion/                   # Reusable reveal, image settle, route, and directional step primitives
    landing/                  # Editorial hero and isolated START action button
    discovery/                # BlurText, ChoiceCards, QuestionShell, ReviewScreen, 10 steps
    recommendations/          # Customer-facing travel brief summary
    destinations/             # Horizon destination route foundation
  lib/
    utils.ts                  # Classname utilities
    design-tokens.ts          # Centralised colours, typography, spacing, radii, and shadows
    motion.ts                 # Centralised durations, easing curves, stagger, and reduced-motion hooks
    discovery/                # Typed profile, finalised 10 questions, config, and validation
    recommendations/          # Recommendation pipeline interfaces, scoring stubs, and service boundary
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

### Linting & Production Build

```bash
npm run lint
npm run build
npm run start
```

## Image Attribution & Component Notes

- **Hero Photography:** `public/images/hero-lofoten.jpg` — *Landscape of Strømsnes at Sundstraumen, Flakstadøya, Lofoten, Norway, 2015 April* by Simo Räsänen ([Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Landscape_of_Str%C3%B8msnes_at_Sundstraumen,_Flakstad%C3%B8ya,_Lofoten,_Norway,_2015_April.jpg)), licensed under **Creative Commons Attribution-Share Alike 4.0 International (CC BY-SA 4.0)**.
- **Landing `START` Button:** [src/components/landing/StartActionButton.tsx](src/components/landing/StartActionButton.tsx) holds a clean temporary placeholder component pending the original liquid-gradient component source.
- **No Synthetic Data:** `/recommendations` and `/destinations/[slug]` intentionally avoid invented destination lists, fabricated prices, or mock ratings.
