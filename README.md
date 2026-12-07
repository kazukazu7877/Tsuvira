# TSUVIRA

**YOUR NEXT DESTINATION, DISCOVERED!**

Tsuvira is an AI-powered travel discovery and destination recommendation platform designed to help travellers find destinations aligned with their departure origin, travel window, available time, total per-person budget, travel companions, primary motivation, surroundings, desired experiences, travel rhythm, and non-negotiable constraints.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript (`strict`)
- **UI Library:** React 19
- **Styling:** Tailwind CSS v4 + centralised tokens in `src/lib/design-tokens.ts`
- **Component Primitives:** shadcn/ui (`base-nova`, `@base-ui/react`, `lucide-react`)
- **Linting:** ESLint (`eslint-config-next`)

## Project Structure

```text
src/
  app/
    page.tsx                  # Landing page (`/`)
    discover/
      page.tsx                # Ten-question guided discovery flow (`/discover`)
    recommendations/
      page.tsx                # Recommendation service boundary (`/recommendations`)
    destinations/
      [slug]/
        page.tsx              # Reserved destination-detail route (`/destinations/[slug]`)
  components/
    ui/                       # shadcn/ui primitives
    layout/                   # Shared TSUVIRA header/wordmark
    landing/                  # Editorial hero and isolated START action button
    discovery/                # BlurText, ChoiceCards, QuestionShell, ReviewScreen, 10 steps
    recommendations/          # Recommendation service boundary shell
    destinations/             # Horizon destination route foundation
  lib/
    utils.ts                  # Classname utilities
    design-tokens.ts          # Centralised colors, typography, spacing, radii, shadows, motion
    discovery/                # Typed profile, finalised 10 questions, config, and validation
    recommendations/          # Recommendation pipeline interfaces, scoring stubs, and service boundary
```

## Getting Started

### Prerequisites

- Node.js `20.9.0+` (verified with `v24.19.0`)
- npm (verified with `11.17.0`)

### Installation

```bash
npm install
```

### Development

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

## Asset & Component Notes

- **Hero Photography:** `public/images/hero-lofoten.jpg` — *Landscape of Strømsnes at Sundstraumen, Flakstadøya, Lofoten, Norway, 2015 April* by Simo Räsänen ([Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Landscape_of_Str%C3%B8msnes_at_Sundstraumen,_Flakstad%C3%B8ya,_Lofoten,_Norway,_2015_April.jpg)), licensed under **CC BY-SA 4.0**.
- **Landing START Button (`src/components/landing/StartActionButton.tsx`):** Isolated temporary button styled with Tsuvira tokens. The original custom liquid-gradient START button source was not supplied in the workspace and remains pending for the next milestone.
- **Recommendations & Horizon (`/recommendations`, `/destinations/[slug]`):** Structured TypeScript contracts and route boundaries are established without synthetic destinations, fabricated ratings, or invented prices.
