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
    skyHex: "#DCE1E3",
    fogHex: "#CDD5D9",
    nearLayerHex: "#252C32",
    midLayerHex: "#475B6D",
    farLayerHex: "#7A8D9C",
    sunLightHex: "#DFC9A1",
    waterHex: "#485F71",
    bloomStrength: 0.22,
  },
  coastal: {
    archetype: "coastal",
    archetypeLabel: "Maritime headland horizon",
    skyHex: "#E3E5E3",
    fogHex: "#CFD7DC",
    nearLayerHex: "#28333B",
    midLayerHex: "#4E687B",
    farLayerHex: "#879AA6",
    sunLightHex: "#DEC79C",
    waterHex: "#435C6E",
    bloomStrength: 0.2,
  },
  island: {
    archetype: "island",
    archetypeLabel: "Island silhouette horizon",
    skyHex: "#E2E6E8",
    fogHex: "#CBD4D9",
    nearLayerHex: "#26333D",
    midLayerHex: "#486073",
    farLayerHex: "#7E93A1",
    sunLightHex: "#D9C39A",
    waterHex: "#3C5568",
    bloomStrength: 0.18,
  },
  "historic-city": {
    archetype: "historic-city",
    archetypeLabel: "Architectural skyline horizon",
    skyHex: "#EBE7DC",
    fogHex: "#DDD8CD",
    nearLayerHex: "#2B3035",
    midLayerHex: "#555B61",
    farLayerHex: "#8D8B84",
    sunLightHex: "#D7BF91",
    waterHex: "#5C6870",
    bloomStrength: 0.16,
  },
  "forest-valley": {
    archetype: "forest-valley",
    archetypeLabel: "Forested valley horizon",
    skyHex: "#E4E8E3",
    fogHex: "#CDD5CE",
    nearLayerHex: "#23302B",
    midLayerHex: "#445B51",
    farLayerHex: "#798D82",
    sunLightHex: "#D8C69C",
    waterHex: "#4A615B",
    bloomStrength: 0.19,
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
