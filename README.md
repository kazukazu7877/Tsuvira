# TSUVIRA

**YOUR NEXT DESTINATION, DISCOVERED.**

Tsuvira is an AI-powered travel discovery and destination recommendation platform designed to help travellers find destinations aligned with their departure origin, travel dates, available time, per-person budget, travel companions, primary motivation, preferred surroundings, desired experiences, travel rhythm, and non-negotiable constraints.

## Current Development Stage

**ScrollGlobe Earth Experience, Glacier-Blue Consultation & Gemini AI Destination Discovery**

Tsuvira pairs its **Marine Blue & Glacier Mist** travel identity (`#1B3040` deep marine ink, `#243C4D` midnight blue, `#45677E` Atlantic blue, `#DCE6EB` glacier mist, `#EDF2F4` pale blue surface, `#F5F3ED` warm paper, `Literata` + `Work Sans`, clean `TSUVIRA` wordmark alone with zero symbol icon) with:

- **ScrollGlobe Earth Landing Page (`/`):** A custom Three.js rotating 3D Earth sphere using self-hosted NASA Earth Observatory Blue Marble imagery (`public/images/earth-blue-marble.jpg`) coordinated cleanly with editorial travel-journal chapters via `IntersectionObserver` and GPU `requestAnimationFrame` transforms (no stars/neon/cosmic clutter), ending in a right-aligned creator footer.
- **Smooth Single-Owner Route Transitions (`src/components/layout/`):** Persistent `<BrandHeader />` mounted once inside `<AppShell />`, prefetched Next.js `<Link />` transitions, clean scroll-to-top handling, and zero entrance/exit flicker when returning to `/`.
- **Guided Consultation Questionnaire (`/discover`):** All ten finalised questions presented one step at a time with directional motion transitions, segmented navigation, inline validation, and ISO origin-country resolution (`Q01`).
- **Editorial Results (`/recommendations`):** An asymmetrical `#01` lead destination feature and `#02`–`#05` two-column gallery paired with verified local Wikimedia Commons destination photography, natural preference reasoning, practical daily caveats, and optional Gemini explanations (`Ask Tsuvira`).
- **Horizon Destination Exploration (`/destinations/[slug]`):** A scroll-driven Three.js WebGL + GSAP `ScrollTrigger` atmospheric horizon scene tailored per geographical archetype (`mountain`, `coastal`, `island`, `historic-city`, `forest-valley`) with automatic off-screen `IntersectionObserver` pausing, `prefers-reduced-motion` static rendering, complete resource disposal, verified destination photo fallback, and nine structured, profile-aware sections (`A`–`I`).
- **Verified Starter Catalogue & Deterministic Engine (`src/data/destinations/`, `src/lib/destinations/`, `src/lib/recommendations/`):** 24 curated destinations backed by registered provenance (WMO World Weather Information Service normals, cited met-office WeatherBox records, GeoNames/Wikipedia geography, and official tourism portals) scored deterministically without fabricating live airfares or availability.
- **Server-Side AI Companion (`src/lib/ai/`, `src/app/api/ai/`):** Built against the Google Gemini Developer API using `@google/genai` (configurable `GEMINI_MODEL`) strictly on the server with Zod schema validation, request rate limits, timeouts, deterministic fallbacks, and explicit user consent before transmitting preference context.

## Getting Started

### Prerequisites

- Node.js `20.9.0+`
- npm

### Installation & Optional Gemini Setup

```bash
npm install
```

Copy `.env.example` to `.env.local` if enabling optional Gemini AI features:

```bash
GEMINI_API_KEY=your_server_api_key
GEMINI_MODEL=gemini-3.8-flash
```

Never place `GEMINI_API_KEY` inside a `NEXT_PUBLIC_` variable or commit `.env.local`. Without `GEMINI_API_KEY`, the complete discovery journey, deterministic shortlist ranking, verified photography, Horizon WebGL scenes, and destination guides continue functioning normally.

### Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification, Linting & Production Build

```bash
npm test
npm run lint
npx next typegen
npx tsc --noEmit
npm run build
```

## Photography, Horizon & Data Provenance

- **Self-Hosted Earth Globe Map (`public/images/earth-blue-marble.jpg`):** Sourced directly from Wikimedia Commons `File:Land_shallow_topo_2048.jpg` (`1920 × 960` Public Domain imagery by Reto Stöckli / NASA Goddard Space Flight Center / MODIS / USGS).
- **Destination Photography (`public/images/destinations/`):** All 24 local destination images originate from Wikimedia Commons under verified open licences (`CC0`, `Public domain`, `CC BY`, and `CC BY-SA`), with complete artist names, licence strings, and canonical Commons URLs recorded in [src/data/destinations/images.ts](src/data/destinations/images.ts).
- **Authoritative Geographical & Climate Records:** Coordinates, elevations, and 12-month climatology figures trace directly to sources catalogued in [src/data/destinations/sources.ts](src/data/destinations/sources.ts).
- **Return Transport & Live Availability:** `TravelCostProvider` and transfer counts in `RouteFeasibilityProvider` remain intentionally unconfigured (`unknown`) until a live transport integration is connected; return fares are never guessed or invented.
