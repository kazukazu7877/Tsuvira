# TSUVIRA

**YOUR NEXT DESTINATION, DISCOVERED.**

Tsuvira is an AI-powered travel discovery and destination recommendation platform designed to help travellers find destinations aligned with their departure origin, travel dates, available time, per-person budget, travel companions, primary motivation, preferred surroundings, desired experiences, travel rhythm, and non-negotiable constraints.

## Current Development Stage

**Milestone 3 — Homepage Storytelling, Single-Owner Transitions & Gemini Travel Companion**

Tsuvira pairs a refined **Quiet Cartography** editorial interface (`Limestone`, `Ink` & `Atlantic`, `Newsreader` + `Source Sans 3`) and a persistent single-header navigation system with a deterministic 24-destination recommendation engine and an optional, server-grounded Google Gemini companion (`Ask Tsuvira`).

## Implemented Features

- **Smooth Navigation & Editorial Homepage (`/`):**
  - Persistent single-instance header (`BrandHeader` in `AppShell`) with zero-delay Next.js `<Link prefetch>` navigation and a single route entrance owner (`PageEntrance` in `template.tsx`).
  - Refined typographic hero (`Find somewhere that feels right.`, `YOUR NEXT DESTINATION, DISCOVERED.`, and `OpenAtlasIllustration` SVG) flowing into a three-chapter editorial scroll story (`Start with the journey you have in mind`, `The right destination is about the whole journey`, `Up to five places worth getting to know`) and a closing discovery invitation.
- **Guided Discovery Questionnaire (`/discover`):**
  - Ten finalised questions presented one step at a time with directional transitions, progress segment navigation with forward-jump protection, and ISO origin-country resolution (`Q01`).
- **Verified Starter Catalogue & Deterministic Engine (`src/data/destinations/`, `src/lib/destinations/`, `src/lib/recommendations/`):**
  - 24 curated destinations backed by registered provenance (WMO World Weather Information Service normals, cited met-office WeatherBox records, Wikipedia/GeoNames geography, and official tourism portals).
  - Deterministic hard-constraint filtering and normalised weighting returning up to five ranked destinations without fabricated airfares, connections, or live availability.
- **Server-Side AI Companion (`src/lib/ai/`, `src/app/api/ai/`, `AskTsuviraPanel`):**
  - Built against the Google Gemini Developer API using `@google/genai` (configurable `GEMINI_MODEL`, defaulting to stable `gemini-3.8-flash`) strictly on the server with Zod validation, payload size/rate limits, request timeouts, deterministic fallbacks, and user consent disclosure before sending any context.
  - AI assists exclusively with personalised shortlist explanations (`/api/ai/explain-shortlist`), comparative Q&A (`Ask Tsuvira` via `/api/ai/ask`), and structured preference-adjustment proposals confirmed explicitly by the user (`/api/ai/refine`). It never reorders, adds, or fabricates destinations.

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

Never place `GEMINI_API_KEY` inside a `NEXT_PUBLIC_` variable or commit `.env.local`. Without `GEMINI_API_KEY`, the full deterministic discovery flow, verified shortlist, and destination guides continue working normally while AI panels display a clear setup notice.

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

## Provenance & Component Notes

- **Authoritative Sources:** Geographical coordinates, elevations, and monthly climatology figures in `src/data/destinations/` trace directly to WMO World Weather Information Service city normals, cited met-office WeatherBox records, and official civic/tourism portals listed in `src/data/destinations/sources.ts`.
- **Gemini Usage Terms Note:** Google's Gemini Developer API Free Tier notes that submitted content may be used by Google to improve products, whereas Paid Tier requests are not used for product improvement. Tsuvira strips departure location/origin fields before calling Gemini and requires explicit user opt-in before transmitting preference context.
- **Return Transport & Live Availability:** `TravelCostProvider` and transfer counts in `RouteFeasibilityProvider` remain unconfigured (`unknown`) by default until a live fare/route integration is supplied.
