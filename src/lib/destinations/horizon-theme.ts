import type { DestinationRecord } from "@/lib/destinations/types";

export type HorizonArchetype =
  | "mountain"
  | "coastal"
  | "island"
  | "historic-city"
  | "forest-valley";

export interface HorizonPaletteTheme {
  readonly archetype: HorizonArchetype;
  readonly archetypeLabel: string;
  readonly skyHex: string;
  readonly fogHex: string;
  readonly nearLayerHex: string;
  readonly midLayerHex: string;
  readonly farLayerHex: string;
  readonly sunLightHex: string;
  readonly waterHex: string;
  readonly bloomStrength: number;
}

const ARCHETYPE_BY_SLUG: Readonly<Record<string, HorizonArchetype>> = {
  leh: "mountain",
  munnar: "mountain",
  cusco: "mountain",
  queenstown: "mountain",
  bergen: "mountain",
  kochi: "coastal",
  lisbon: "coastal",
  dubrovnik: "coastal",
  "cape-town": "coastal",
  muscat: "coastal",
  vancouver: "coastal",
  singapore: "island",
  reykjavik: "island",
  jaipur: "historic-city",
  udaipur: "historic-city",
  kyoto: "historic-city",
  "chiang-mai": "historic-city",
  "luang-prabang": "historic-city",
  ljubljana: "historic-city",
  edinburgh: "historic-city",
  marrakech: "historic-city",
  oaxaca: "historic-city",
  rishikesh: "forest-valley",
  ubud: "forest-valley",
};

const ARCHETYPE_THEMES: Readonly<Record<HorizonArchetype, HorizonPaletteTheme>> = {
  mountain: {
    archetype: "mountain",
    archetypeLabel: "Alpine horizon",
    skyHex: "#DCE6EB",
    fogHex: "#C9D8E0",
    nearLayerHex: "#1B3040",
    midLayerHex: "#45677E",
    farLayerHex: "#718897",
    sunLightHex: "#D6C5A2",
    waterHex: "#243C4D",
    bloomStrength: 0.2,
  },
  coastal: {
    archetype: "coastal",
    archetypeLabel: "Maritime headland horizon",
    skyHex: "#DCE6EB",
    fogHex: "#CCDAE2",
    nearLayerHex: "#1B3040",
    midLayerHex: "#45677E",
    farLayerHex: "#718897",
    sunLightHex: "#D6C5A2",
    waterHex: "#243C4D",
    bloomStrength: 0.19,
  },
  island: {
    archetype: "island",
    archetypeLabel: "Island silhouette horizon",
    skyHex: "#DCE6EB",
    fogHex: "#C8D7E0",
    nearLayerHex: "#1B3040",
    midLayerHex: "#45677E",
    farLayerHex: "#7B93A3",
    sunLightHex: "#D4C29C",
    waterHex: "#243C4D",
    bloomStrength: 0.18,
  },
  "historic-city": {
    archetype: "historic-city",
    archetypeLabel: "Architectural skyline horizon",
    skyHex: "#EAE6DC",
    fogHex: "#DCD7CB",
    nearLayerHex: "#243440",
    midLayerHex: "#4D6475",
    farLayerHex: "#82919A",
    sunLightHex: "#CEBD98",
    waterHex: "#45677E",
    bloomStrength: 0.15,
  },
  "forest-valley": {
    archetype: "forest-valley",
    archetypeLabel: "Forested valley horizon",
    skyHex: "#DCE4DF",
    fogHex: "#CBD7D2",
    nearLayerHex: "#1B3040",
    midLayerHex: "#3C595D",
    farLayerHex: "#718897",
    sunLightHex: "#CFC09A",
    waterHex: "#243C4D",
    bloomStrength: 0.18,
  },
};

export function resolveHorizonTheme(
  record: DestinationRecord
): HorizonPaletteTheme {
  const mapped = ARCHETYPE_BY_SLUG[record.identity.slug];
  if (mapped) return ARCHETYPE_THEMES[mapped];

  const surr = new Set(record.character.surroundings);
  if (surr.has("islands")) return ARCHETYPE_THEMES.island;
  if (surr.has("beaches")) return ARCHETYPE_THEMES.coastal;
  if (surr.has("mountains")) return ARCHETYPE_THEMES.mountain;
  if (surr.has("forests-lakes")) return ARCHETYPE_THEMES["forest-valley"];
  return ARCHETYPE_THEMES["historic-city"];
}
