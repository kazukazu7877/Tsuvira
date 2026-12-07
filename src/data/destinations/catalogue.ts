import type { DestinationRecord, VerifiedDestinationCatalogue } from "@/lib/destinations/types";
import { VERIFIED_DESTINATION_SOURCES } from "@/data/destinations/sources";

export const VERIFIED_DESTINATIONS: readonly DestinationRecord[] = [
  {
    "id": "jaipur",
    "identity": {
      "slug": "jaipur",
      "name": "Jaipur",
      "country": "India",
      "countryIso": "IN",
      "regionLabel": "Rajasthan, India",
      "macroRegion": "south-asia",
      "coordinates": {
        "lat": 26.915,
        "lon": 75.82
      },
      "elevationMeters": {
        "value": 431,
        "quality": "verified",
        "sourceIds": [
          "wiki-jaipur"
        ]
      },
      "localCurrencyCode": "INR",
      "editorialSummary": "Rajasthan's fortified pink-sandstone capital of astronomical observatories, stepwells, palaces, and spice bazaars."
    },
    "character": {
      "motivations": [
        "culture",
        "food",
        "art",
        "romance"
      ],
      "surroundings": [
        "historic-towns",
        "vibrant-cities"
      ],
      "experiences": [
        "architecture",
        "local-food",
        "shopping-markets",
        "art-museums"
      ],
      "idealPaces": [
        "balanced",
        "slow",
        "flexible"
      ],
      "recommendedDurations": [
        "2-3-days",
        "4-6-days",
        "7-10-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends",
        "family-with-children",
        "family-multi-gen",
        "organised-group"
      ],
      "crowdProfile": {
        "level": "busy",
        "peakMonths": [
          "November",
          "December",
          "January",
          "February"
        ],
        "note": "Major palaces and old-city bazaars see heavy winter visitor footfall.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-jaipur",
          "tour-jaipur"
        ]
      },
      "sourceIds": [
        "wiki-jaipur",
        "tour-jaipur"
      ]
    },
    "climate": {
      "stationName": "Jaipur (India Meteorological Department)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 22.4,
          "meanLowC": 8.2,
          "rainfallMm": 7.5,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-jaipur"
          ]
        },
        {
          "month": "February",
          "meanHighC": 25.4,
          "meanLowC": 10.9,
          "rainfallMm": 10.2,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-jaipur"
          ]
        },
        {
          "month": "March",
          "meanHighC": 31.3,
          "meanLowC": 16,
          "rainfallMm": 4.5,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-jaipur"
          ]
        },
        {
          "month": "April",
          "meanHighC": 37,
          "meanLowC": 21.6,
          "rainfallMm": 8.3,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-jaipur"
          ]
        },
        {
          "month": "May",
          "meanHighC": 40.3,
          "meanLowC": 25.7,
          "rainfallMm": 16.7,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-jaipur"
          ]
        },
        {
          "month": "June",
          "meanHighC": 39.5,
          "meanLowC": 27.5,
          "rainfallMm": 54.7,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-jaipur"
          ]
        },
        {
          "month": "July",
          "meanHighC": 34.2,
          "meanLowC": 25.8,
          "rainfallMm": 214,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-jaipur"
          ]
        },
        {
          "month": "August",
          "meanHighC": 32.3,
          "meanLowC": 24.5,
          "rainfallMm": 213.6,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-jaipur"
          ]
        },
        {
          "month": "September",
          "meanHighC": 33.5,
          "meanLowC": 23.2,
          "rainfallMm": 69.4,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-jaipur"
          ]
        },
        {
          "month": "October",
          "meanHighC": 33.5,
          "meanLowC": 19,
          "rainfallMm": 23.3,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-jaipur"
          ]
        },
        {
          "month": "November",
          "meanHighC": 29.1,
          "meanLowC": 13.4,
          "rainfallMm": 4.2,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-jaipur"
          ]
        },
        {
          "month": "December",
          "meanHighC": 24.4,
          "meanLowC": 9.2,
          "rainfallMm": 3,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-jaipur"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Jaipur meteorological station.",
      "sourceIds": [
        "wmo-jaipur"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 45,
      "dailyModerateHighUsd": 105,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "unknown",
        "quality": "unknown",
        "note": "Step-free access across heritage forts and walled-city lanes is mixed and not uniformly verified.",
        "sourceIds": []
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "indicative",
        "note": "The historic grid sits on a flat basin, though uphill fort approaches involve climbs.",
        "sourceIds": [
          "wiki-jaipur"
        ]
      },
      "familyFacilities": {
        "status": "adequate",
        "quality": "indicative",
        "note": "Established family hospitality, parks, and guided transport are widely available.",
        "sourceIds": [
          "wiki-jaipur",
          "tour-jaipur"
        ]
      },
      "infrastructureReliability": {
        "status": "moderate",
        "quality": "indicative",
        "note": "Major airport and rail links, with brisk inner-city traffic during peak hours.",
        "sourceIds": [
          "wiki-jaipur",
          "tour-jaipur"
        ]
      }
    },
    "highlights": [
      "Amber Fort & hillside ramparts",
      "Jantar Mantar observatory & City Palace",
      "Hawa Mahal & walled-city crafts bazaars"
    ],
    "sourceIds": [
      "wiki-jaipur",
      "tour-jaipur",
      "wmo-jaipur",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "udaipur",
    "identity": {
      "slug": "udaipur",
      "name": "Udaipur",
      "country": "India",
      "countryIso": "IN",
      "regionLabel": "Rajasthan, India",
      "macroRegion": "south-asia",
      "coordinates": {
        "lat": 24.58,
        "lon": 73.68
      },
      "elevationMeters": {
        "value": 423,
        "quality": "verified",
        "sourceIds": [
          "wiki-udaipur"
        ]
      },
      "localCurrencyCode": "INR",
      "editorialSummary": "Aravalli lake city of marble ghats, whitewashed havelis, courtyard boat landings, and quieter desert foothills."
    },
    "character": {
      "motivations": [
        "unwind",
        "romance",
        "culture",
        "food"
      ],
      "surroundings": [
        "historic-towns",
        "forests-lakes"
      ],
      "experiences": [
        "architecture",
        "local-food",
        "wellness",
        "water-activities"
      ],
      "idealPaces": [
        "slow",
        "balanced",
        "flexible"
      ],
      "recommendedDurations": [
        "2-3-days",
        "4-6-days",
        "flexible"
      ],
      "companionSuitability": [
        "partner",
        "solo",
        "friends",
        "family-with-children",
        "family-multi-gen"
      ],
      "crowdProfile": {
        "level": "moderate",
        "peakMonths": [
          "November",
          "December",
          "January",
          "February"
        ],
        "note": "Brisk winter evenings around Lake Pichola, quieter across summer and monsoon months.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-udaipur",
          "tour-udaipur"
        ]
      },
      "sourceIds": [
        "wiki-udaipur",
        "tour-udaipur"
      ]
    },
    "climate": {
      "stationName": "Udaipur (India Meteorological Department)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 24.3,
          "meanLowC": 7,
          "rainfallMm": 2.4,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-udaipur"
          ]
        },
        {
          "month": "February",
          "meanHighC": 27,
          "meanLowC": 9.3,
          "rainfallMm": 13.8,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-udaipur"
          ]
        },
        {
          "month": "March",
          "meanHighC": 32.6,
          "meanLowC": 14.6,
          "rainfallMm": 6.2,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-udaipur"
          ]
        },
        {
          "month": "April",
          "meanHighC": 37.3,
          "meanLowC": 20.2,
          "rainfallMm": 5.2,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-udaipur"
          ]
        },
        {
          "month": "May",
          "meanHighC": 39.7,
          "meanLowC": 25,
          "rainfallMm": 16.9,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-udaipur"
          ]
        },
        {
          "month": "June",
          "meanHighC": 37.3,
          "meanLowC": 26.1,
          "rainfallMm": 75.2,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-udaipur"
          ]
        },
        {
          "month": "July",
          "meanHighC": 32,
          "meanLowC": 24.5,
          "rainfallMm": 175.1,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-udaipur"
          ]
        },
        {
          "month": "August",
          "meanHighC": 30.2,
          "meanLowC": 23.2,
          "rainfallMm": 195.3,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-udaipur"
          ]
        },
        {
          "month": "September",
          "meanHighC": 32.3,
          "meanLowC": 21.4,
          "rainfallMm": 89.4,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-udaipur"
          ]
        },
        {
          "month": "October",
          "meanHighC": 33.4,
          "meanLowC": 16.9,
          "rainfallMm": 16.3,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-udaipur"
          ]
        },
        {
          "month": "November",
          "meanHighC": 29.4,
          "meanLowC": 11.8,
          "rainfallMm": 12.8,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-udaipur"
          ]
        },
        {
          "month": "December",
          "meanHighC": 25.5,
          "meanLowC": 7.8,
          "rainfallMm": 2.9,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-udaipur"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Udaipur meteorological station.",
      "sourceIds": [
        "wmo-udaipur"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 50,
      "dailyModerateHighUsd": 115,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "unknown",
        "quality": "unknown",
        "note": "Historic lakeside havelis frequently use narrow staircases and thresholds.",
        "sourceIds": []
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "indicative",
        "note": "Core ghats sit at lake level with mild slopes toward hilltop viewpoints.",
        "sourceIds": [
          "wiki-udaipur"
        ]
      },
      "familyFacilities": {
        "status": "adequate",
        "quality": "indicative",
        "note": "Walkable lakefront precincts and family-oriented heritage stays.",
        "sourceIds": [
          "wiki-udaipur",
          "tour-udaipur"
        ]
      },
      "infrastructureReliability": {
        "status": "moderate",
        "quality": "indicative",
        "note": "Regional airport connections; compact old-town lanes favour autorickshaws over large vehicles.",
        "sourceIds": [
          "wiki-udaipur",
          "tour-udaipur"
        ]
      }
    },
    "highlights": [
      "Lake Pichola shoreline & island palaces",
      "City Palace museum overlooking the water",
      "Monsoon Palace ridge & Old City ghats"
    ],
    "sourceIds": [
      "wiki-udaipur",
      "tour-udaipur",
      "wmo-udaipur",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "leh",
    "identity": {
      "slug": "leh",
      "name": "Leh",
      "country": "India",
      "countryIso": "IN",
      "regionLabel": "Ladakh, India",
      "macroRegion": "south-asia",
      "coordinates": {
        "lat": 34.1529,
        "lon": 77.5773
      },
      "elevationMeters": {
        "value": 3500,
        "quality": "verified",
        "sourceIds": [
          "wiki-leh"
        ]
      },
      "localCurrencyCode": "INR",
      "editorialSummary": "High-altitude Trans-Himalayan town at 3,500 metres, framed by dry valleys, passes, and cliffside Buddhist monasteries."
    },
    "character": {
      "motivations": [
        "adventure",
        "nature",
        "culture",
        "unwind"
      ],
      "surroundings": [
        "mountains",
        "remote-nature",
        "deserts"
      ],
      "experiences": [
        "hiking",
        "scenic-drives",
        "architecture",
        "wildlife"
      ],
      "idealPaces": [
        "active",
        "slow",
        "balanced",
        "flexible"
      ],
      "recommendedDurations": [
        "7-10-days",
        "11-14-days",
        "15-plus-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends"
      ],
      "crowdProfile": {
        "level": "quiet",
        "peakMonths": [
          "June",
          "July",
          "August"
        ],
        "note": "Open valleys remain tranquil outside peak summer highway convoys.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-leh",
          "tour-leh"
        ]
      },
      "sourceIds": [
        "wiki-leh",
        "tour-leh"
      ]
    },
    "climate": {
      "stationName": "Wikipedia WeatherBox citing India Meteorological Department (Leh)",
      "quality": "indicative",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 1.5,
          "meanLowC": -13.1,
          "rainfallMm": 9.5,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-leh"
          ]
        },
        {
          "month": "February",
          "meanHighC": 4.2,
          "meanLowC": -9.2,
          "rainfallMm": 8.1,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-leh"
          ]
        },
        {
          "month": "March",
          "meanHighC": 9.7,
          "meanLowC": -3.7,
          "rainfallMm": 11,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-leh"
          ]
        },
        {
          "month": "April",
          "meanHighC": 15.3,
          "meanLowC": 1.6,
          "rainfallMm": 9.1,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-leh"
          ]
        },
        {
          "month": "May",
          "meanHighC": 20,
          "meanLowC": 6.2,
          "rainfallMm": 9,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-leh"
          ]
        },
        {
          "month": "June",
          "meanHighC": 24.4,
          "meanLowC": 11.3,
          "rainfallMm": 3.5,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-leh"
          ]
        },
        {
          "month": "July",
          "meanHighC": 28.5,
          "meanLowC": 15.9,
          "rainfallMm": 15.2,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-leh"
          ]
        },
        {
          "month": "August",
          "meanHighC": 28.1,
          "meanLowC": 15.1,
          "rainfallMm": 15.4,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-leh"
          ]
        },
        {
          "month": "September",
          "meanHighC": 23.4,
          "meanLowC": 9.2,
          "rainfallMm": 9,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-leh"
          ]
        },
        {
          "month": "October",
          "meanHighC": 16.7,
          "meanLowC": 0.3,
          "rainfallMm": 7.5,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-leh"
          ]
        },
        {
          "month": "November",
          "meanHighC": 10.6,
          "meanLowC": -7.2,
          "rainfallMm": 3.6,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-leh"
          ]
        },
        {
          "month": "December",
          "meanHighC": 4.5,
          "meanLowC": -11.7,
          "rainfallMm": 4.6,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-leh"
          ]
        }
      ],
      "seasonNote": "Wikipedia WeatherBox citing India Meteorological Department (Leh) — recorded monthly highs, lows, and rainfall.",
      "sourceIds": [
        "wiki-leh"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 55,
      "dailyModerateHighUsd": 120,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "limited",
        "quality": "verified",
        "note": "High altitude (3,500 m), stepped monastery approaches, and mountain terrain restrict step-free touring.",
        "sourceIds": [
          "wiki-leh"
        ]
      },
      "steepTerrain": {
        "status": "present",
        "quality": "verified",
        "note": "Located at 3,500 m elevation in steep Himalayan valley terrain requiring acclimatisation.",
        "sourceIds": [
          "wiki-leh"
        ]
      },
      "familyFacilities": {
        "status": "limited",
        "quality": "indicative",
        "note": "High elevation and remote passes require extra medical planning for young children or older travellers.",
        "sourceIds": [
          "wiki-leh",
          "tour-leh"
        ]
      },
      "infrastructureReliability": {
        "status": "limited",
        "quality": "indicative",
        "note": "High mountain roads close with winter snow; flights depend on clear valley weather.",
        "sourceIds": [
          "wiki-leh",
          "tour-leh"
        ]
      }
    },
    "highlights": [
      "Leh Palace & Shanti Stupa above the Indus valley",
      "Acclimatisation drives through Nubra & high passes",
      "Cliffside Tibetan Buddhist gompas (Thiksey, Hemis)"
    ],
    "sourceIds": [
      "wiki-leh",
      "tour-leh",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "kochi",
    "identity": {
      "slug": "kochi",
      "name": "Kochi",
      "country": "India",
      "countryIso": "IN",
      "regionLabel": "Kerala, India",
      "macroRegion": "south-asia",
      "coordinates": {
        "lat": 9.9312,
        "lon": 76.2673
      },
      "elevationMeters": {
        "value": 26.02,
        "quality": "verified",
        "sourceIds": [
          "wiki-kochi"
        ]
      },
      "localCurrencyCode": "INR",
      "editorialSummary": "Maritime spice port linking Fort Kochi's shaded heritage lanes and Malabar cuisine with Kerala's coastal lagoons."
    },
    "character": {
      "motivations": [
        "unwind",
        "culture",
        "food",
        "art"
      ],
      "surroundings": [
        "beaches",
        "historic-towns",
        "forests-lakes"
      ],
      "experiences": [
        "local-food",
        "architecture",
        "water-activities",
        "wellness",
        "art-museums"
      ],
      "idealPaces": [
        "slow",
        "balanced",
        "flexible"
      ],
      "recommendedDurations": [
        "2-3-days",
        "4-6-days",
        "7-10-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends",
        "family-with-children",
        "family-multi-gen",
        "organised-group"
      ],
      "crowdProfile": {
        "level": "moderate",
        "peakMonths": [
          "December",
          "January",
          "February"
        ],
        "note": "Moderate winter cultural season alongside calm backwater harbour ferries.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-kochi",
          "tour-kochi"
        ]
      },
      "sourceIds": [
        "wiki-kochi",
        "tour-kochi"
      ]
    },
    "climate": {
      "stationName": "Kochi (India Meteorological Department)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 33.5,
          "meanLowC": 19.6,
          "rainfallMm": 7,
          "rainDays": 1.8,
          "quality": "verified",
          "sourceIds": [
            "wmo-kochi"
          ]
        },
        {
          "month": "February",
          "meanHighC": 34.1,
          "meanLowC": 19.8,
          "rainfallMm": 0.5,
          "rainDays": 1.5,
          "quality": "verified",
          "sourceIds": [
            "wmo-kochi"
          ]
        },
        {
          "month": "March",
          "meanHighC": 34.5,
          "meanLowC": 23.2,
          "rainfallMm": 18.9,
          "rainDays": 3.3,
          "quality": "verified",
          "sourceIds": [
            "wmo-kochi"
          ]
        },
        {
          "month": "April",
          "meanHighC": 34.2,
          "meanLowC": 24.3,
          "rainfallMm": 83.6,
          "rainDays": 9.9,
          "quality": "verified",
          "sourceIds": [
            "wmo-kochi"
          ]
        },
        {
          "month": "May",
          "meanHighC": 32.2,
          "meanLowC": 23.6,
          "rainfallMm": 580.2,
          "rainDays": 15.8,
          "quality": "verified",
          "sourceIds": [
            "wmo-kochi"
          ]
        },
        {
          "month": "June",
          "meanHighC": 30.6,
          "meanLowC": 23.2,
          "rainfallMm": 646.6,
          "rainDays": 25.7,
          "quality": "verified",
          "sourceIds": [
            "wmo-kochi"
          ]
        },
        {
          "month": "July",
          "meanHighC": 30,
          "meanLowC": 23.1,
          "rainfallMm": 564.8,
          "rainDays": 28.7,
          "quality": "verified",
          "sourceIds": [
            "wmo-kochi"
          ]
        },
        {
          "month": "August",
          "meanHighC": 30.1,
          "meanLowC": 22.8,
          "rainfallMm": 436.8,
          "rainDays": 24.8,
          "quality": "verified",
          "sourceIds": [
            "wmo-kochi"
          ]
        },
        {
          "month": "September",
          "meanHighC": 30.1,
          "meanLowC": 22.8,
          "rainfallMm": 532.4,
          "rainDays": 20.7,
          "quality": "verified",
          "sourceIds": [
            "wmo-kochi"
          ]
        },
        {
          "month": "October",
          "meanHighC": 31.1,
          "meanLowC": 23,
          "rainfallMm": 411.8,
          "rainDays": 18.8,
          "quality": "verified",
          "sourceIds": [
            "wmo-kochi"
          ]
        },
        {
          "month": "November",
          "meanHighC": 32,
          "meanLowC": 22.8,
          "rainfallMm": 404.7,
          "rainDays": 9,
          "quality": "verified",
          "sourceIds": [
            "wmo-kochi"
          ]
        },
        {
          "month": "December",
          "meanHighC": 33.1,
          "meanLowC": 19.9,
          "rainfallMm": 0.6,
          "rainDays": 5.3,
          "quality": "verified",
          "sourceIds": [
            "wmo-kochi"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Kochi meteorological station.",
      "sourceIds": [
        "wmo-kochi"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 45,
      "dailyModerateHighUsd": 100,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "unknown",
        "quality": "unknown",
        "note": "Harbour ferries and older spice-quarter pavements vary in step-free uniformity.",
        "sourceIds": []
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "verified",
        "note": "Low-lying coastal port terrain at sea level.",
        "sourceIds": [
          "wiki-kochi"
        ]
      },
      "familyFacilities": {
        "status": "adequate",
        "quality": "indicative",
        "note": "Easy harbour crossings, leafy Fort Kochi walks, and calm heritage stays.",
        "sourceIds": [
          "wiki-kochi",
          "tour-kochi"
        ]
      },
      "infrastructureReliability": {
        "status": "moderate",
        "quality": "indicative",
        "note": "International airport, urban metro rail, and municipal water metro ferry links.",
        "sourceIds": [
          "wiki-kochi",
          "tour-kochi"
        ]
      }
    },
    "highlights": [
      "Fort Kochi cantilevered fishing nets & lanes",
      "Spice quarter architecture in Mattancherry",
      "Kochi Metro & harbour backwater access"
    ],
    "sourceIds": [
      "wiki-kochi",
      "tour-kochi",
      "wmo-kochi",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "munnar",
    "identity": {
      "slug": "munnar",
      "name": "Munnar",
      "country": "India",
      "countryIso": "IN",
      "regionLabel": "Kerala, India",
      "macroRegion": "south-asia",
      "coordinates": {
        "lat": 10.0892,
        "lon": 77.0597
      },
      "elevationMeters": {
        "value": 1532,
        "quality": "verified",
        "sourceIds": [
          "wiki-munnar"
        ]
      },
      "localCurrencyCode": "INR",
      "editorialSummary": "Mist-washed Western Ghats hill station above 1,500 metres, carpeted in sculpted tea estates and shola forests."
    },
    "character": {
      "motivations": [
        "unwind",
        "nature",
        "romance",
        "adventure"
      ],
      "surroundings": [
        "mountains",
        "forests-lakes"
      ],
      "experiences": [
        "hiking",
        "wildlife",
        "wellness",
        "scenic-drives"
      ],
      "idealPaces": [
        "slow",
        "balanced",
        "active",
        "flexible"
      ],
      "recommendedDurations": [
        "2-3-days",
        "4-6-days",
        "flexible"
      ],
      "companionSuitability": [
        "partner",
        "solo",
        "friends",
        "family-with-children"
      ],
      "crowdProfile": {
        "level": "quiet",
        "peakMonths": [
          "December",
          "January",
          "April"
        ],
        "note": "Misty plantation valleys away from dense metropolitan centres.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-munnar",
          "tour-munnar"
        ]
      },
      "sourceIds": [
        "wiki-munnar",
        "tour-munnar"
      ]
    },
    "climate": {
      "stationName": "Wikipedia WeatherBox climate summary for Munnar Western Ghats hill region",
      "quality": "indicative",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 22.4,
          "meanLowC": 12.9,
          "rainfallMm": 18,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-munnar"
          ]
        },
        {
          "month": "February",
          "meanHighC": 23.7,
          "meanLowC": 13.7,
          "rainfallMm": 29,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-munnar"
          ]
        },
        {
          "month": "March",
          "meanHighC": 25.3,
          "meanLowC": 15.1,
          "rainfallMm": 47,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-munnar"
          ]
        },
        {
          "month": "April",
          "meanHighC": 25.6,
          "meanLowC": 16.5,
          "rainfallMm": 129,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-munnar"
          ]
        },
        {
          "month": "May",
          "meanHighC": 25.6,
          "meanLowC": 17.3,
          "rainfallMm": 189,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-munnar"
          ]
        },
        {
          "month": "June",
          "meanHighC": 23.7,
          "meanLowC": 16.9,
          "rainfallMm": 420,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-munnar"
          ]
        },
        {
          "month": "July",
          "meanHighC": 22.4,
          "meanLowC": 16.3,
          "rainfallMm": 583,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-munnar"
          ]
        },
        {
          "month": "August",
          "meanHighC": 22.8,
          "meanLowC": 16.3,
          "rainfallMm": 364,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-munnar"
          ]
        },
        {
          "month": "September",
          "meanHighC": 23.2,
          "meanLowC": 16,
          "rainfallMm": 210,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-munnar"
          ]
        },
        {
          "month": "October",
          "meanHighC": 22.7,
          "meanLowC": 15.7,
          "rainfallMm": 253,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-munnar"
          ]
        },
        {
          "month": "November",
          "meanHighC": 21.8,
          "meanLowC": 14.8,
          "rainfallMm": 164,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-munnar"
          ]
        },
        {
          "month": "December",
          "meanHighC": 21.9,
          "meanLowC": 13.5,
          "rainfallMm": 64,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-munnar"
          ]
        }
      ],
      "seasonNote": "Wikipedia WeatherBox climate summary for Munnar Western Ghats hill region — recorded monthly highs, lows, and rainfall.",
      "sourceIds": [
        "wiki-munnar"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 45,
      "dailyModerateHighUsd": 100,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "limited",
        "quality": "indicative",
        "note": "Sloped tea-estate roads and forest trails limit step-free mobility.",
        "sourceIds": [
          "wiki-munnar"
        ]
      },
      "steepTerrain": {
        "status": "present",
        "quality": "verified",
        "note": "Situated at ~1,532 m in steep Western Ghats mountain ridges.",
        "sourceIds": [
          "wiki-munnar"
        ]
      },
      "familyFacilities": {
        "status": "adequate",
        "quality": "indicative",
        "note": "Peaceful plantation resorts suited to scenic drives and light estate walks.",
        "sourceIds": [
          "wiki-munnar",
          "tour-munnar"
        ]
      },
      "infrastructureReliability": {
        "status": "moderate",
        "quality": "indicative",
        "note": "Reached via winding mountain roads from Kochi (~3.5–4.5 hours).",
        "sourceIds": [
          "wiki-munnar",
          "tour-munnar"
        ]
      }
    },
    "highlights": [
      "Eravikulam plateau & Nilgiri tahr habitat",
      "Emerald tea-garden ridges at 1,500 m",
      "Cool highland air outside the June–August monsoon"
    ],
    "sourceIds": [
      "wiki-munnar",
      "tour-munnar",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "rishikesh",
    "identity": {
      "slug": "rishikesh",
      "name": "Rishikesh",
      "country": "India",
      "countryIso": "IN",
      "regionLabel": "Uttarakhand, India",
      "macroRegion": "south-asia",
      "coordinates": {
        "lat": 30.1083,
        "lon": 78.2972
      },
      "elevationMeters": {
        "value": 340,
        "quality": "verified",
        "sourceIds": [
          "wiki-rishikesh"
        ]
      },
      "localCurrencyCode": "INR",
      "editorialSummary": "Forested Himalayan foothills where the clear upper Ganga emerges into suspension footbridges, ashrams, and river rapids."
    },
    "character": {
      "motivations": [
        "unwind",
        "adventure",
        "nature",
        "culture"
      ],
      "surroundings": [
        "mountains",
        "forests-lakes"
      ],
      "experiences": [
        "wellness",
        "water-activities",
        "hiking",
        "local-food"
      ],
      "idealPaces": [
        "slow",
        "active",
        "balanced",
        "flexible"
      ],
      "recommendedDurations": [
        "2-3-days",
        "4-6-days",
        "7-10-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "friends",
        "partner",
        "organised-group"
      ],
      "crowdProfile": {
        "level": "moderate",
        "peakMonths": [
          "February",
          "March",
          "April",
          "October",
          "November"
        ],
        "note": "Lively riverfront ghats with quieter forested retreats upstream.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-rishikesh",
          "tour-rishikesh"
        ]
      },
      "sourceIds": [
        "wiki-rishikesh",
        "tour-rishikesh"
      ]
    },
    "climate": {
      "stationName": "Dehradun (nearest WMO foothill station)",
      "quality": "indicative",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 19.3,
          "meanLowC": 6,
          "rainfallMm": 55,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wmo-rishikesh"
          ]
        },
        {
          "month": "February",
          "meanHighC": 21.5,
          "meanLowC": 7.8,
          "rainfallMm": 58.8,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wmo-rishikesh"
          ]
        },
        {
          "month": "March",
          "meanHighC": 26.4,
          "meanLowC": 12,
          "rainfallMm": 49,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wmo-rishikesh"
          ]
        },
        {
          "month": "April",
          "meanHighC": 32.1,
          "meanLowC": 16.7,
          "rainfallMm": 22.5,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wmo-rishikesh"
          ]
        },
        {
          "month": "May",
          "meanHighC": 35.6,
          "meanLowC": 20.7,
          "rainfallMm": 41.7,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wmo-rishikesh"
          ]
        },
        {
          "month": "June",
          "meanHighC": 34.8,
          "meanLowC": 23,
          "rainfallMm": 201.8,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wmo-rishikesh"
          ]
        },
        {
          "month": "July",
          "meanHighC": 30.5,
          "meanLowC": 22.8,
          "rainfallMm": 672.6,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wmo-rishikesh"
          ]
        },
        {
          "month": "August",
          "meanHighC": 29.4,
          "meanLowC": 22.4,
          "rainfallMm": 728.2,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wmo-rishikesh"
          ]
        },
        {
          "month": "September",
          "meanHighC": 29.7,
          "meanLowC": 20.8,
          "rainfallMm": 296.5,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wmo-rishikesh"
          ]
        },
        {
          "month": "October",
          "meanHighC": 28.5,
          "meanLowC": 15.7,
          "rainfallMm": 49.8,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wmo-rishikesh"
          ]
        },
        {
          "month": "November",
          "meanHighC": 25,
          "meanLowC": 10.4,
          "rainfallMm": 8.6,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wmo-rishikesh"
          ]
        },
        {
          "month": "December",
          "meanHighC": 21.1,
          "meanLowC": 6.8,
          "rainfallMm": 24.4,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wmo-rishikesh"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Dehradun meteorological station.",
      "sourceIds": [
        "wmo-rishikesh"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 35,
      "dailyModerateHighUsd": 85,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "unknown",
        "quality": "unknown",
        "note": "River ghats and pedestrian suspension bridges feature frequent flights of steps.",
        "sourceIds": []
      },
      "steepTerrain": {
        "status": "present",
        "quality": "indicative",
        "note": "Foothill slopes and stepped riverbanks sit along the Ganga gorge.",
        "sourceIds": [
          "wiki-rishikesh"
        ]
      },
      "familyFacilities": {
        "status": "adequate",
        "quality": "indicative",
        "note": "River retreats and daytime excursions; rapids suit older children and adults.",
        "sourceIds": [
          "wiki-rishikesh",
          "tour-rishikesh"
        ]
      },
      "infrastructureReliability": {
        "status": "moderate",
        "quality": "indicative",
        "note": "Served via Dehradun (Jolly Grant) airport and mountain road corridors.",
        "sourceIds": [
          "wiki-rishikesh",
          "tour-rishikesh"
        ]
      }
    },
    "highlights": [
      "Upper Ganga ghats & evening river ceremonies",
      "Foothill forest trails & yoga retreats",
      "White-water stretches between Shivpuri and Laxman Jhula"
    ],
    "sourceIds": [
      "wiki-rishikesh",
      "tour-rishikesh",
      "wmo-rishikesh",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "kyoto",
    "identity": {
      "slug": "kyoto",
      "name": "Kyoto",
      "country": "Japan",
      "countryIso": "JP",
      "regionLabel": "Kansai, Japan",
      "macroRegion": "east-southeast-asia",
      "coordinates": {
        "lat": 35.0116,
        "lon": 135.7681
      },
      "elevationMeters": {
        "value": null,
        "quality": "unknown",
        "sourceIds": []
      },
      "localCurrencyCode": "JPY",
      "editorialSummary": "Japan's former imperial capital of moss-gardened Zen temples, machiya timber lanes, tea houses, and seasonal kaiseki dining."
    },
    "character": {
      "motivations": [
        "culture",
        "food",
        "art",
        "unwind",
        "romance"
      ],
      "surroundings": [
        "historic-towns",
        "forests-lakes",
        "mountains"
      ],
      "experiences": [
        "architecture",
        "local-food",
        "art-museums",
        "shopping-markets",
        "wellness"
      ],
      "idealPaces": [
        "balanced",
        "slow",
        "flexible"
      ],
      "recommendedDurations": [
        "4-6-days",
        "7-10-days",
        "11-14-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends",
        "family-with-children",
        "family-multi-gen",
        "organised-group"
      ],
      "crowdProfile": {
        "level": "peak-seasonal-busy",
        "peakMonths": [
          "March",
          "April",
          "October",
          "November"
        ],
        "note": "Landmark districts grow very busy during spring blossoms and autumn foliage.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-kyoto",
          "tour-kyoto",
          "unesco-kyoto"
        ]
      },
      "sourceIds": [
        "wiki-kyoto",
        "tour-kyoto",
        "unesco-kyoto"
      ]
    },
    "climate": {
      "stationName": "Wikipedia WeatherBox citing Japan Meteorological Agency (Kyoto normals)",
      "quality": "indicative",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 9.1,
          "meanLowC": 1.5,
          "rainfallMm": 53.3,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-kyoto"
          ]
        },
        {
          "month": "February",
          "meanHighC": 10,
          "meanLowC": 1.6,
          "rainfallMm": 65.1,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-kyoto"
          ]
        },
        {
          "month": "March",
          "meanHighC": 14.1,
          "meanLowC": 4.3,
          "rainfallMm": 106.2,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-kyoto"
          ]
        },
        {
          "month": "April",
          "meanHighC": 20.1,
          "meanLowC": 9.2,
          "rainfallMm": 117,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-kyoto"
          ]
        },
        {
          "month": "May",
          "meanHighC": 25.1,
          "meanLowC": 14.5,
          "rainfallMm": 151.4,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-kyoto"
          ]
        },
        {
          "month": "June",
          "meanHighC": 28.1,
          "meanLowC": 19.2,
          "rainfallMm": 199.7,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-kyoto"
          ]
        },
        {
          "month": "July",
          "meanHighC": 32,
          "meanLowC": 23.6,
          "rainfallMm": 223.6,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-kyoto"
          ]
        },
        {
          "month": "August",
          "meanHighC": 33.7,
          "meanLowC": 24.7,
          "rainfallMm": 153.8,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-kyoto"
          ]
        },
        {
          "month": "September",
          "meanHighC": 29.2,
          "meanLowC": 20.7,
          "rainfallMm": 178.5,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-kyoto"
          ]
        },
        {
          "month": "October",
          "meanHighC": 23.4,
          "meanLowC": 14.4,
          "rainfallMm": 143.2,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-kyoto"
          ]
        },
        {
          "month": "November",
          "meanHighC": 17.3,
          "meanLowC": 8.4,
          "rainfallMm": 73.9,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-kyoto"
          ]
        },
        {
          "month": "December",
          "meanHighC": 11.6,
          "meanLowC": 3.5,
          "rainfallMm": 57.3,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-kyoto"
          ]
        }
      ],
      "seasonNote": "Wikipedia WeatherBox citing Japan Meteorological Agency (Kyoto normals) — recorded monthly highs, lows, and rainfall.",
      "sourceIds": [
        "wiki-kyoto"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 130,
      "dailyModerateHighUsd": 220,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "unknown",
        "quality": "unknown",
        "note": "Major rail stations are step-free, though many hillside temples involve stone staircases.",
        "sourceIds": []
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "indicative",
        "note": "Central valley grid is flat; sloped climbs occur mainly along eastern hillside shrines.",
        "sourceIds": [
          "wiki-kyoto"
        ]
      },
      "familyFacilities": {
        "status": "strong",
        "quality": "indicative",
        "note": "Safe pedestrian zones, clean civic transit, and well-signed cultural sights.",
        "sourceIds": [
          "wiki-kyoto",
          "tour-kyoto",
          "unesco-kyoto"
        ]
      },
      "infrastructureReliability": {
        "status": "high",
        "quality": "verified",
        "note": "Punctual regional rail, subway lines, and municipal visitor infrastructure.",
        "sourceIds": [
          "wiki-kyoto",
          "tour-kyoto",
          "unesco-kyoto"
        ]
      }
    },
    "highlights": [
      "UNESCO timber temples & rock gardens",
      "Nishiki food market & preserved Gion alleys",
      "Forested Arashiyama & Higashiyama edges"
    ],
    "sourceIds": [
      "wiki-kyoto",
      "tour-kyoto",
      "unesco-kyoto",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "chiang-mai",
    "identity": {
      "slug": "chiang-mai",
      "name": "Chiang Mai",
      "country": "Thailand",
      "countryIso": "TH",
      "regionLabel": "Northern Thailand",
      "macroRegion": "east-southeast-asia",
      "coordinates": {
        "lat": 18.7953,
        "lon": 98.9986
      },
      "elevationMeters": {
        "value": 304,
        "quality": "verified",
        "sourceIds": [
          "wiki-chiang-mai"
        ]
      },
      "localCurrencyCode": "THB",
      "editorialSummary": "Moated Lanna heritage city backed by misty forest peaks, craft night markets, and northern Thai culinary traditions."
    },
    "character": {
      "motivations": [
        "food",
        "culture",
        "unwind",
        "nature"
      ],
      "surroundings": [
        "historic-towns",
        "mountains",
        "forests-lakes"
      ],
      "experiences": [
        "local-food",
        "shopping-markets",
        "wellness",
        "hiking",
        "architecture"
      ],
      "idealPaces": [
        "slow",
        "balanced",
        "flexible"
      ],
      "recommendedDurations": [
        "4-6-days",
        "7-10-days",
        "11-14-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends",
        "family-with-children"
      ],
      "crowdProfile": {
        "level": "moderate",
        "peakMonths": [
          "November",
          "December",
          "January",
          "February"
        ],
        "note": "Welcoming old-city pace with lively weekend walking markets.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-chiang-mai"
        ]
      },
      "sourceIds": [
        "wiki-chiang-mai"
      ]
    },
    "climate": {
      "stationName": "Chiang Mai (Thai Meteorological Department)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 29.4,
          "meanLowC": 14.2,
          "rainfallMm": 7.7,
          "rainDays": 0.7,
          "quality": "verified",
          "sourceIds": [
            "wmo-chiang-mai"
          ]
        },
        {
          "month": "February",
          "meanHighC": 32.2,
          "meanLowC": 15.6,
          "rainfallMm": 9.2,
          "rainDays": 1,
          "quality": "verified",
          "sourceIds": [
            "wmo-chiang-mai"
          ]
        },
        {
          "month": "March",
          "meanHighC": 34.9,
          "meanLowC": 19,
          "rainfallMm": 19.2,
          "rainDays": 2.2,
          "quality": "verified",
          "sourceIds": [
            "wmo-chiang-mai"
          ]
        },
        {
          "month": "April",
          "meanHighC": 36.1,
          "meanLowC": 22.4,
          "rainfallMm": 54.1,
          "rainDays": 6.4,
          "quality": "verified",
          "sourceIds": [
            "wmo-chiang-mai"
          ]
        },
        {
          "month": "May",
          "meanHighC": 34,
          "meanLowC": 23.7,
          "rainfallMm": 153,
          "rainDays": 14.6,
          "quality": "verified",
          "sourceIds": [
            "wmo-chiang-mai"
          ]
        },
        {
          "month": "June",
          "meanHighC": 32.6,
          "meanLowC": 23.9,
          "rainfallMm": 117.3,
          "rainDays": 16,
          "quality": "verified",
          "sourceIds": [
            "wmo-chiang-mai"
          ]
        },
        {
          "month": "July",
          "meanHighC": 31.8,
          "meanLowC": 23.8,
          "rainfallMm": 153.2,
          "rainDays": 18.4,
          "quality": "verified",
          "sourceIds": [
            "wmo-chiang-mai"
          ]
        },
        {
          "month": "August",
          "meanHighC": 31.3,
          "meanLowC": 23.6,
          "rainfallMm": 224.6,
          "rainDays": 20.6,
          "quality": "verified",
          "sourceIds": [
            "wmo-chiang-mai"
          ]
        },
        {
          "month": "September",
          "meanHighC": 31.5,
          "meanLowC": 23.1,
          "rainfallMm": 200.2,
          "rainDays": 17.2,
          "quality": "verified",
          "sourceIds": [
            "wmo-chiang-mai"
          ]
        },
        {
          "month": "October",
          "meanHighC": 31.3,
          "meanLowC": 22.1,
          "rainfallMm": 118.1,
          "rainDays": 11.6,
          "quality": "verified",
          "sourceIds": [
            "wmo-chiang-mai"
          ]
        },
        {
          "month": "November",
          "meanHighC": 29.8,
          "meanLowC": 19.2,
          "rainfallMm": 51.3,
          "rainDays": 5.1,
          "quality": "verified",
          "sourceIds": [
            "wmo-chiang-mai"
          ]
        },
        {
          "month": "December",
          "meanHighC": 28.3,
          "meanLowC": 15.3,
          "rainfallMm": 18.3,
          "rainDays": 1.6,
          "quality": "verified",
          "sourceIds": [
            "wmo-chiang-mai"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Chiang Mai meteorological station.",
      "sourceIds": [
        "wmo-chiang-mai"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 45,
      "dailyModerateHighUsd": 95,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "unknown",
        "quality": "unknown",
        "note": "Old-city pavements vary in kerb height; temple complexes may include steps.",
        "sourceIds": []
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "indicative",
        "note": "Walled city plain sits flat at ~304 m, with mountain excursions optional nearby.",
        "sourceIds": [
          "wiki-chiang-mai"
        ]
      },
      "familyFacilities": {
        "status": "adequate",
        "quality": "indicative",
        "note": "Spacious guesthouses, parks, and relaxed neighbourhood dining.",
        "sourceIds": [
          "wiki-chiang-mai"
        ]
      },
      "infrastructureReliability": {
        "status": "moderate",
        "quality": "indicative",
        "note": "Direct international airport and abundant ride-hailing within city limits.",
        "sourceIds": [
          "wiki-chiang-mai"
        ]
      }
    },
    "highlights": [
      "Moat-ringed old-town Lanna temples",
      "Northern Thai markets & cooking workshops",
      "Doi Suthep & forest hill trails nearby"
    ],
    "sourceIds": [
      "wiki-chiang-mai",
      "wmo-chiang-mai",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "luang-prabang",
    "identity": {
      "slug": "luang-prabang",
      "name": "Luang Prabang",
      "country": "Laos",
      "countryIso": "LA",
      "regionLabel": "Northern Laos",
      "macroRegion": "east-southeast-asia",
      "coordinates": {
        "lat": 19.89,
        "lon": 102.1347
      },
      "elevationMeters": {
        "value": 305,
        "quality": "verified",
        "sourceIds": [
          "wiki-luang-prabang"
        ]
      },
      "localCurrencyCode": "LAK",
      "editorialSummary": "Quiet peninsula town at the confluence of the Mekong and Nam Khan rivers, framed by limestone hills and wooden temples."
    },
    "character": {
      "motivations": [
        "unwind",
        "culture",
        "romance",
        "nature"
      ],
      "surroundings": [
        "historic-towns",
        "forests-lakes",
        "mountains"
      ],
      "experiences": [
        "architecture",
        "local-food",
        "wellness",
        "water-activities"
      ],
      "idealPaces": [
        "slow",
        "flexible"
      ],
      "recommendedDurations": [
        "2-3-days",
        "4-6-days",
        "7-10-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends"
      ],
      "crowdProfile": {
        "level": "quiet",
        "peakMonths": [
          "November",
          "December",
          "January"
        ],
        "note": "Low-rise historic peninsula stays unhurried and pedestrian-calm.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-luang-prabang",
          "tour-luang"
        ]
      },
      "sourceIds": [
        "wiki-luang-prabang",
        "tour-luang"
      ]
    },
    "climate": {
      "stationName": "Luangphrabang (Department of Meteorology and Hydrology (DMH), Lao PDR)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 27.7,
          "meanLowC": 14.2,
          "rainfallMm": 13.5,
          "rainDays": 1,
          "quality": "verified",
          "sourceIds": [
            "wmo-luang-prabang"
          ]
        },
        {
          "month": "February",
          "meanHighC": 30.9,
          "meanLowC": 15.1,
          "rainfallMm": 16.1,
          "rainDays": 3,
          "quality": "verified",
          "sourceIds": [
            "wmo-luang-prabang"
          ]
        },
        {
          "month": "March",
          "meanHighC": 33.5,
          "meanLowC": 17.9,
          "rainfallMm": 33.7,
          "rainDays": 4,
          "quality": "verified",
          "sourceIds": [
            "wmo-luang-prabang"
          ]
        },
        {
          "month": "April",
          "meanHighC": 34.6,
          "meanLowC": 21.3,
          "rainfallMm": 94.1,
          "rainDays": 9,
          "quality": "verified",
          "sourceIds": [
            "wmo-luang-prabang"
          ]
        },
        {
          "month": "May",
          "meanHighC": 33.8,
          "meanLowC": 23.4,
          "rainfallMm": 149.2,
          "rainDays": 15,
          "quality": "verified",
          "sourceIds": [
            "wmo-luang-prabang"
          ]
        },
        {
          "month": "June",
          "meanHighC": 32.5,
          "meanLowC": 24.3,
          "rainfallMm": 177.3,
          "rainDays": 15,
          "quality": "verified",
          "sourceIds": [
            "wmo-luang-prabang"
          ]
        },
        {
          "month": "July",
          "meanHighC": 31.6,
          "meanLowC": 24,
          "rainfallMm": 223.8,
          "rainDays": 19,
          "quality": "verified",
          "sourceIds": [
            "wmo-luang-prabang"
          ]
        },
        {
          "month": "August",
          "meanHighC": 31.4,
          "meanLowC": 23.6,
          "rainfallMm": 226.5,
          "rainDays": 20,
          "quality": "verified",
          "sourceIds": [
            "wmo-luang-prabang"
          ]
        },
        {
          "month": "September",
          "meanHighC": 31.7,
          "meanLowC": 22.9,
          "rainfallMm": 165.8,
          "rainDays": 14,
          "quality": "verified",
          "sourceIds": [
            "wmo-luang-prabang"
          ]
        },
        {
          "month": "October",
          "meanHighC": 30.9,
          "meanLowC": 21,
          "rainfallMm": 107,
          "rainDays": 9,
          "quality": "verified",
          "sourceIds": [
            "wmo-luang-prabang"
          ]
        },
        {
          "month": "November",
          "meanHighC": 28.8,
          "meanLowC": 17.9,
          "rainfallMm": 28.2,
          "rainDays": 4,
          "quality": "verified",
          "sourceIds": [
            "wmo-luang-prabang"
          ]
        },
        {
          "month": "December",
          "meanHighC": 26.5,
          "meanLowC": 14.4,
          "rainfallMm": 13,
          "rainDays": 1,
          "quality": "verified",
          "sourceIds": [
            "wmo-luang-prabang"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Luangphrabang meteorological station.",
      "sourceIds": [
        "wmo-luang-prabang"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 45,
      "dailyModerateHighUsd": 95,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "unknown",
        "quality": "unknown",
        "note": "Riverbanks, small wooden steps, and older town pavements are not uniformly step-free.",
        "sourceIds": []
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "indicative",
        "note": "Historic peninsula streets are level aside from optional Mount Phousi climbs.",
        "sourceIds": [
          "wiki-luang-prabang"
        ]
      },
      "familyFacilities": {
        "status": "adequate",
        "quality": "indicative",
        "note": "Calm riverside streets and short excursions suited to unhurried trips.",
        "sourceIds": [
          "wiki-luang-prabang",
          "tour-luang"
        ]
      },
      "infrastructureReliability": {
        "status": "moderate",
        "quality": "indicative",
        "note": "Connected by regional flights and rail; medical facilities are basic outside town.",
        "sourceIds": [
          "wiki-luang-prabang",
          "tour-luang"
        ]
      }
    },
    "highlights": [
      "Mekong & Nam Khan confluence walkways",
      "Gilded timber monasteries & heritage shophouses",
      "Kuang Si forest waterfalls outside town"
    ],
    "sourceIds": [
      "wiki-luang-prabang",
      "tour-luang",
      "wmo-luang-prabang",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "singapore",
    "identity": {
      "slug": "singapore",
      "name": "Singapore",
      "country": "Singapore",
      "countryIso": "SG",
      "regionLabel": "Singapore",
      "macroRegion": "east-southeast-asia",
      "coordinates": {
        "lat": 1.2833,
        "lon": 103.8333
      },
      "elevationMeters": {
        "value": null,
        "quality": "unknown",
        "sourceIds": []
      },
      "localCurrencyCode": "SGD",
      "editorialSummary": "Garden island city-state pairing hawker culinary heritage and waterfront architecture with barrier-free urban transit."
    },
    "character": {
      "motivations": [
        "food",
        "art",
        "culture",
        "unwind"
      ],
      "surroundings": [
        "vibrant-cities",
        "islands",
        "beaches"
      ],
      "experiences": [
        "local-food",
        "architecture",
        "art-museums",
        "shopping-markets"
      ],
      "idealPaces": [
        "balanced",
        "fast-paced",
        "slow",
        "flexible"
      ],
      "recommendedDurations": [
        "2-3-days",
        "4-6-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends",
        "family-with-children",
        "family-multi-gen",
        "organised-group"
      ],
      "crowdProfile": {
        "level": "busy",
        "peakMonths": [
          "July",
          "August",
          "December"
        ],
        "note": "Dense metropolitan waterfront districts and lively central hawker markets.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-singapore",
          "tour-sg"
        ]
      },
      "sourceIds": [
        "wiki-singapore",
        "tour-sg"
      ]
    },
    "climate": {
      "stationName": "Singapore (Meteorological Service Singapore)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 30.6,
          "meanLowC": 24.3,
          "rainfallMm": 221.6,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-singapore"
          ]
        },
        {
          "month": "February",
          "meanHighC": 31.5,
          "meanLowC": 24.6,
          "rainfallMm": 105.1,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-singapore"
          ]
        },
        {
          "month": "March",
          "meanHighC": 32.2,
          "meanLowC": 24.9,
          "rainfallMm": 151.7,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-singapore"
          ]
        },
        {
          "month": "April",
          "meanHighC": 32.4,
          "meanLowC": 25.3,
          "rainfallMm": 164.3,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-singapore"
          ]
        },
        {
          "month": "May",
          "meanHighC": 32.3,
          "meanLowC": 25.7,
          "rainfallMm": 164.3,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-singapore"
          ]
        },
        {
          "month": "June",
          "meanHighC": 31.9,
          "meanLowC": 25.7,
          "rainfallMm": 135.3,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-singapore"
          ]
        },
        {
          "month": "July",
          "meanHighC": 31.4,
          "meanLowC": 25.4,
          "rainfallMm": 146.6,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-singapore"
          ]
        },
        {
          "month": "August",
          "meanHighC": 31.4,
          "meanLowC": 25.3,
          "rainfallMm": 146.9,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-singapore"
          ]
        },
        {
          "month": "September",
          "meanHighC": 31.6,
          "meanLowC": 25.2,
          "rainfallMm": 124.9,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-singapore"
          ]
        },
        {
          "month": "October",
          "meanHighC": 31.8,
          "meanLowC": 25,
          "rainfallMm": 168.3,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-singapore"
          ]
        },
        {
          "month": "November",
          "meanHighC": 31.2,
          "meanLowC": 24.6,
          "rainfallMm": 252.3,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-singapore"
          ]
        },
        {
          "month": "December",
          "meanHighC": 30.5,
          "meanLowC": 24.3,
          "rainfallMm": 331.9,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-singapore"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Singapore meteorological station.",
      "sourceIds": [
        "wmo-singapore"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 165,
      "dailyModerateHighUsd": 275,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "strong",
        "quality": "verified",
        "note": "MRT stations, buses, and civic waterfront precincts maintain step-free barrier-free access.",
        "sourceIds": [
          "acc-sg"
        ]
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "indicative",
        "note": "Largely level urban topography across central neighbourhoods.",
        "sourceIds": [
          "wiki-singapore"
        ]
      },
      "familyFacilities": {
        "status": "strong",
        "quality": "verified",
        "note": "Extensive pedestrian infrastructure, parks, museums, and multi-generational transport ease.",
        "sourceIds": [
          "wiki-singapore",
          "tour-sg"
        ]
      },
      "infrastructureReliability": {
        "status": "high",
        "quality": "verified",
        "note": "Major global air hub with dependable English signage and metro coverage.",
        "sourceIds": [
          "wiki-singapore",
          "tour-sg"
        ]
      }
    },
    "highlights": [
      "Hawker culinary districts & Peranakan shophouses",
      "Marina Bay conservatory gardens & museum quarter",
      "Barrier-free metro connecting coastal parks and islands"
    ],
    "sourceIds": [
      "wiki-singapore",
      "tour-sg",
      "wmo-singapore",
      "acc-sg",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "ubud",
    "identity": {
      "slug": "ubud",
      "name": "Ubud",
      "country": "Indonesia",
      "countryIso": "ID",
      "regionLabel": "Bali, Indonesia",
      "macroRegion": "east-southeast-asia",
      "coordinates": {
        "lat": -8.5098,
        "lon": 115.2654
      },
      "elevationMeters": {
        "value": 210,
        "quality": "indicative",
        "sourceIds": [
          "openmeteo-geo-ubud"
        ]
      },
      "localCurrencyCode": "IDR",
      "editorialSummary": "Upland Balinese cultural enclave amidst stepped river gorges, lush palm forests, craft workshops, and restorative retreats."
    },
    "character": {
      "motivations": [
        "unwind",
        "nature",
        "romance",
        "culture",
        "food"
      ],
      "surroundings": [
        "forests-lakes",
        "remote-nature"
      ],
      "experiences": [
        "wellness",
        "local-food",
        "art-museums",
        "hiking"
      ],
      "idealPaces": [
        "slow",
        "balanced",
        "flexible"
      ],
      "recommendedDurations": [
        "4-6-days",
        "7-10-days",
        "11-14-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends",
        "family-with-children"
      ],
      "crowdProfile": {
        "level": "busy",
        "peakMonths": [
          "July",
          "August",
          "December"
        ],
        "note": "Central arteries see heavy daytime scooter and road congestion.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-ubud",
          "tour-ubud"
        ]
      },
      "sourceIds": [
        "wiki-ubud",
        "tour-ubud"
      ]
    },
    "climate": {
      "stationName": "Wikipedia WeatherBox citing regional Ubud/Gianyar normals",
      "quality": "indicative",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 29.7,
          "meanLowC": 21.7,
          "rainfallMm": 325,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-ubud"
          ]
        },
        {
          "month": "February",
          "meanHighC": 29.9,
          "meanLowC": 21.7,
          "rainfallMm": 292,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-ubud"
          ]
        },
        {
          "month": "March",
          "meanHighC": 29.9,
          "meanLowC": 21.4,
          "rainfallMm": 215,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-ubud"
          ]
        },
        {
          "month": "April",
          "meanHighC": 30.5,
          "meanLowC": 21,
          "rainfallMm": 108,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-ubud"
          ]
        },
        {
          "month": "May",
          "meanHighC": 30.2,
          "meanLowC": 20.7,
          "rainfallMm": 124,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-ubud"
          ]
        },
        {
          "month": "June",
          "meanHighC": 29.5,
          "meanLowC": 19.9,
          "rainfallMm": 129,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-ubud"
          ]
        },
        {
          "month": "July",
          "meanHighC": 28.8,
          "meanLowC": 19.7,
          "rainfallMm": 175,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-ubud"
          ]
        },
        {
          "month": "August",
          "meanHighC": 29,
          "meanLowC": 19.8,
          "rainfallMm": 90,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-ubud"
          ]
        },
        {
          "month": "September",
          "meanHighC": 29.7,
          "meanLowC": 20.3,
          "rainfallMm": 123,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-ubud"
          ]
        },
        {
          "month": "October",
          "meanHighC": 30.4,
          "meanLowC": 20.9,
          "rainfallMm": 170,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-ubud"
          ]
        },
        {
          "month": "November",
          "meanHighC": 30.5,
          "meanLowC": 21.4,
          "rainfallMm": 201,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-ubud"
          ]
        },
        {
          "month": "December",
          "meanHighC": 30.1,
          "meanLowC": 21.6,
          "rainfallMm": 292,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-ubud"
          ]
        }
      ],
      "seasonNote": "Wikipedia WeatherBox citing regional Ubud/Gianyar normals — recorded monthly highs, lows, and rainfall.",
      "sourceIds": [
        "wiki-ubud"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 55,
      "dailyModerateHighUsd": 125,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "limited",
        "quality": "indicative",
        "note": "Ravine pathways, temple steps, and narrow uneven sidewalks limit step-free routes.",
        "sourceIds": [
          "wiki-ubud"
        ]
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "indicative",
        "note": "Set at ~210 m along gentle valleys with stepped river gorges at the edges.",
        "sourceIds": [
          "openmeteo-geo-ubud"
        ]
      },
      "familyFacilities": {
        "status": "adequate",
        "quality": "indicative",
        "note": "Private villas, craft classes, and daytime nature walks suit older children.",
        "sourceIds": [
          "wiki-ubud",
          "tour-ubud"
        ]
      },
      "infrastructureReliability": {
        "status": "moderate",
        "quality": "indicative",
        "note": "Reached by car from Denpasar airport (~90+ minutes depending on traffic).",
        "sourceIds": [
          "wiki-ubud",
          "tour-ubud"
        ]
      }
    },
    "highlights": [
      "Campuhan ridge walks & river gorge sanctuaries",
      "Balinese artisan galleries & dance performances",
      "Plant-rich local cafés and wellness spaces"
    ],
    "sourceIds": [
      "wiki-ubud",
      "tour-ubud",
      "openmeteo-geo-ubud",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "muscat",
    "identity": {
      "slug": "muscat",
      "name": "Muscat",
      "country": "Oman",
      "countryIso": "OM",
      "regionLabel": "Muscat Governorate, Oman",
      "macroRegion": "middle-east",
      "coordinates": {
        "lat": 23.5889,
        "lon": 58.4083
      },
      "elevationMeters": {
        "value": null,
        "quality": "unknown",
        "sourceIds": []
      },
      "localCurrencyCode": "OMR",
      "editorialSummary": "Low-slung white harbour city wedged between volcanic Hajar mountains, Arabian Sea coves, and desert dunes beyond."
    },
    "character": {
      "motivations": [
        "unwind",
        "culture",
        "nature",
        "adventure"
      ],
      "surroundings": [
        "deserts",
        "beaches",
        "mountains"
      ],
      "experiences": [
        "scenic-drives",
        "water-activities",
        "architecture",
        "local-food"
      ],
      "idealPaces": [
        "slow",
        "balanced",
        "flexible"
      ],
      "recommendedDurations": [
        "4-6-days",
        "7-10-days",
        "flexible"
      ],
      "companionSuitability": [
        "partner",
        "solo",
        "friends",
        "family-with-children",
        "family-multi-gen"
      ],
      "crowdProfile": {
        "level": "quiet",
        "peakMonths": [
          "November",
          "December",
          "January",
          "February"
        ],
        "note": "Spacious corniche promenades and unhurried wadi canyons.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-muscat",
          "tour-muscat"
        ]
      },
      "sourceIds": [
        "wiki-muscat",
        "tour-muscat"
      ]
    },
    "climate": {
      "stationName": "Muscat (Seeb) (Directorate General of Meteorology - Civil Aviation Authority)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 25.1,
          "meanLowC": 16.7,
          "rainfallMm": 13.2,
          "rainDays": 3.2,
          "quality": "verified",
          "sourceIds": [
            "wmo-muscat"
          ]
        },
        {
          "month": "February",
          "meanHighC": 26.4,
          "meanLowC": 17.8,
          "rainfallMm": 14,
          "rainDays": 2.7,
          "quality": "verified",
          "sourceIds": [
            "wmo-muscat"
          ]
        },
        {
          "month": "March",
          "meanHighC": 29.5,
          "meanLowC": 20.3,
          "rainfallMm": 16.4,
          "rainDays": 1.9,
          "quality": "verified",
          "sourceIds": [
            "wmo-muscat"
          ]
        },
        {
          "month": "April",
          "meanHighC": 34.7,
          "meanLowC": 24.2,
          "rainfallMm": 11.3,
          "rainDays": 1.4,
          "quality": "verified",
          "sourceIds": [
            "wmo-muscat"
          ]
        },
        {
          "month": "May",
          "meanHighC": 39.6,
          "meanLowC": 28.7,
          "rainfallMm": 0,
          "rainDays": 0.1,
          "quality": "verified",
          "sourceIds": [
            "wmo-muscat"
          ]
        },
        {
          "month": "June",
          "meanHighC": 40,
          "meanLowC": 30.3,
          "rainfallMm": 10.9,
          "rainDays": 0.1,
          "quality": "verified",
          "sourceIds": [
            "wmo-muscat"
          ]
        },
        {
          "month": "July",
          "meanHighC": 38,
          "meanLowC": 30.1,
          "rainfallMm": 3.4,
          "rainDays": 0.3,
          "quality": "verified",
          "sourceIds": [
            "wmo-muscat"
          ]
        },
        {
          "month": "August",
          "meanHighC": 35.6,
          "meanLowC": 28.2,
          "rainfallMm": 1.6,
          "rainDays": 0.6,
          "quality": "verified",
          "sourceIds": [
            "wmo-muscat"
          ]
        },
        {
          "month": "September",
          "meanHighC": 35.6,
          "meanLowC": 26.8,
          "rainfallMm": 0,
          "rainDays": 0,
          "quality": "verified",
          "sourceIds": [
            "wmo-muscat"
          ]
        },
        {
          "month": "October",
          "meanHighC": 34.6,
          "meanLowC": 24.2,
          "rainfallMm": 0.8,
          "rainDays": 0.2,
          "quality": "verified",
          "sourceIds": [
            "wmo-muscat"
          ]
        },
        {
          "month": "November",
          "meanHighC": 30.3,
          "meanLowC": 20.8,
          "rainfallMm": 1.6,
          "rainDays": 0.7,
          "quality": "verified",
          "sourceIds": [
            "wmo-muscat"
          ]
        },
        {
          "month": "December",
          "meanHighC": 26.8,
          "meanLowC": 18.3,
          "rainfallMm": 16.5,
          "rainDays": 1.4,
          "quality": "verified",
          "sourceIds": [
            "wmo-muscat"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Muscat (Seeb) meteorological station.",
      "sourceIds": [
        "wmo-muscat"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 135,
      "dailyModerateHighUsd": 230,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "unknown",
        "quality": "unknown",
        "note": "Modern cultural landmarks provide lifts, while rocky wadis and old forts vary.",
        "sourceIds": []
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "indicative",
        "note": "Coastal boulevards are flat; surrounding mountains are explored mainly by vehicle.",
        "sourceIds": [
          "wiki-muscat"
        ]
      },
      "familyFacilities": {
        "status": "adequate",
        "quality": "indicative",
        "note": "Calm beaches, clean roads, and welcoming resorts.",
        "sourceIds": [
          "wiki-muscat",
          "tour-muscat"
        ]
      },
      "infrastructureReliability": {
        "status": "high",
        "quality": "indicative",
        "note": "Modern international airport and smooth coastal highways.",
        "sourceIds": [
          "wiki-muscat",
          "tour-muscat"
        ]
      }
    },
    "highlights": [
      "Sultan Qaboos Grand Mosque & Muttrah harbourfront",
      "Wadi canyon pools & turtle beaches along the coast",
      "Winter sunshine between sea and desert cliffs"
    ],
    "sourceIds": [
      "wiki-muscat",
      "tour-muscat",
      "wmo-muscat",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "lisbon",
    "identity": {
      "slug": "lisbon",
      "name": "Lisbon",
      "country": "Portugal",
      "countryIso": "PT",
      "regionLabel": "Lisbon Region, Portugal",
      "macroRegion": "europe",
      "coordinates": {
        "lat": 38.7253,
        "lon": -9.15
      },
      "elevationMeters": {
        "value": 2,
        "quality": "verified",
        "sourceIds": [
          "wiki-lisbon"
        ]
      },
      "localCurrencyCode": "EUR",
      "editorialSummary": "Sunlit Atlantic capital draped across seven steep limestone hills, tiled facades, miradouros, and seafood tascas."
    },
    "character": {
      "motivations": [
        "food",
        "culture",
        "art",
        "romance",
        "unwind"
      ],
      "surroundings": [
        "historic-towns",
        "vibrant-cities",
        "beaches"
      ],
      "experiences": [
        "local-food",
        "architecture",
        "art-museums",
        "festivals-nightlife",
        "shopping-markets"
      ],
      "idealPaces": [
        "balanced",
        "slow",
        "fast-paced",
        "flexible"
      ],
      "recommendedDurations": [
        "4-6-days",
        "7-10-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends",
        "family-with-children"
      ],
      "crowdProfile": {
        "level": "busy",
        "peakMonths": [
          "June",
          "July",
          "August",
          "September"
        ],
        "note": "Tram corridors and old Alfama/Baixa hills draw dense summer crowds.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-lisbon",
          "tour-lisbon"
        ]
      },
      "sourceIds": [
        "wiki-lisbon",
        "tour-lisbon"
      ]
    },
    "climate": {
      "stationName": "Lisboa (Instituto Português do Mar e da Atmosfera)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 14.5,
          "meanLowC": 8.2,
          "rainfallMm": 109.6,
          "rainDays": 15,
          "quality": "verified",
          "sourceIds": [
            "wmo-lisbon"
          ]
        },
        {
          "month": "February",
          "meanHighC": 15.6,
          "meanLowC": 9,
          "rainfallMm": 110.8,
          "rainDays": 15,
          "quality": "verified",
          "sourceIds": [
            "wmo-lisbon"
          ]
        },
        {
          "month": "March",
          "meanHighC": 17.6,
          "meanLowC": 9.9,
          "rainfallMm": 68.9,
          "rainDays": 13,
          "quality": "verified",
          "sourceIds": [
            "wmo-lisbon"
          ]
        },
        {
          "month": "April",
          "meanHighC": 19.1,
          "meanLowC": 11.1,
          "rainfallMm": 64,
          "rainDays": 12,
          "quality": "verified",
          "sourceIds": [
            "wmo-lisbon"
          ]
        },
        {
          "month": "May",
          "meanHighC": 21.7,
          "meanLowC": 13,
          "rainfallMm": 38.6,
          "rainDays": 8,
          "quality": "verified",
          "sourceIds": [
            "wmo-lisbon"
          ]
        },
        {
          "month": "June",
          "meanHighC": 24.8,
          "meanLowC": 15.6,
          "rainfallMm": 21.2,
          "rainDays": 5,
          "quality": "verified",
          "sourceIds": [
            "wmo-lisbon"
          ]
        },
        {
          "month": "July",
          "meanHighC": 27.4,
          "meanLowC": 17.4,
          "rainfallMm": 4.8,
          "rainDays": 2,
          "quality": "verified",
          "sourceIds": [
            "wmo-lisbon"
          ]
        },
        {
          "month": "August",
          "meanHighC": 27.9,
          "meanLowC": 17.7,
          "rainfallMm": 5.7,
          "rainDays": 2,
          "quality": "verified",
          "sourceIds": [
            "wmo-lisbon"
          ]
        },
        {
          "month": "September",
          "meanHighC": 26.4,
          "meanLowC": 17,
          "rainfallMm": 25.7,
          "rainDays": 6,
          "quality": "verified",
          "sourceIds": [
            "wmo-lisbon"
          ]
        },
        {
          "month": "October",
          "meanHighC": 22.4,
          "meanLowC": 14.6,
          "rainfallMm": 80.3,
          "rainDays": 11,
          "quality": "verified",
          "sourceIds": [
            "wmo-lisbon"
          ]
        },
        {
          "month": "November",
          "meanHighC": 17.8,
          "meanLowC": 11.2,
          "rainfallMm": 113.5,
          "rainDays": 14,
          "quality": "verified",
          "sourceIds": [
            "wmo-lisbon"
          ]
        },
        {
          "month": "December",
          "meanHighC": 14.8,
          "meanLowC": 8.9,
          "rainfallMm": 107.6,
          "rainDays": 14,
          "quality": "verified",
          "sourceIds": [
            "wmo-lisbon"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Lisboa meteorological station.",
      "sourceIds": [
        "wmo-lisbon"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 130,
      "dailyModerateHighUsd": 210,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "limited",
        "quality": "indicative",
        "note": "Steep hills, narrow vintage trams, and patterned cobblestone inclines challenge step-free travel.",
        "sourceIds": [
          "wiki-lisbon"
        ]
      },
      "steepTerrain": {
        "status": "present",
        "quality": "indicative",
        "note": "Historic districts climb sharply across seven terraced hills above the Tagus.",
        "sourceIds": [
          "wiki-lisbon"
        ]
      },
      "familyFacilities": {
        "status": "adequate",
        "quality": "indicative",
        "note": "Waterfront museums and Atlantic rail trips offset steeper old quarters.",
        "sourceIds": [
          "wiki-lisbon",
          "tour-lisbon"
        ]
      },
      "infrastructureReliability": {
        "status": "high",
        "quality": "indicative",
        "note": "Metro, suburban coastal trains, and direct European rail connections.",
        "sourceIds": [
          "wiki-lisbon",
          "tour-lisbon"
        ]
      }
    },
    "highlights": [
      "Tiled Alfama alleyways & hilltop viewpoints",
      "Atlantic Belém waterfront & Sintra coast",
      "Late sunlight over riverside food halls"
    ],
    "sourceIds": [
      "wiki-lisbon",
      "tour-lisbon",
      "wmo-lisbon",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "ljubljana",
    "identity": {
      "slug": "ljubljana",
      "name": "Ljubljana",
      "country": "Slovenia",
      "countryIso": "SI",
      "regionLabel": "Central Slovenia",
      "macroRegion": "europe",
      "coordinates": {
        "lat": 46.0514,
        "lon": 14.5061
      },
      "elevationMeters": {
        "value": 295,
        "quality": "verified",
        "sourceIds": [
          "wiki-ljubljana"
        ]
      },
      "localCurrencyCode": "EUR",
      "editorialSummary": "Green, car-free riverside European capital offering calm café culture and rapid access to alpine lakes and Karst valleys."
    },
    "character": {
      "motivations": [
        "unwind",
        "nature",
        "culture",
        "food"
      ],
      "surroundings": [
        "historic-towns",
        "forests-lakes",
        "mountains"
      ],
      "experiences": [
        "architecture",
        "local-food",
        "scenic-drives",
        "hiking"
      ],
      "idealPaces": [
        "slow",
        "balanced",
        "flexible"
      ],
      "recommendedDurations": [
        "2-3-days",
        "4-6-days",
        "7-10-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends",
        "family-with-children",
        "family-multi-gen"
      ],
      "crowdProfile": {
        "level": "quiet",
        "peakMonths": [
          "July",
          "August"
        ],
        "note": "Compact pedestrian centre stays remarkably relaxed compared to larger capitals.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-ljubljana",
          "tour-ljubljana"
        ]
      },
      "sourceIds": [
        "wiki-ljubljana",
        "tour-ljubljana"
      ]
    },
    "climate": {
      "stationName": "Ljubljana (Slovenian Environment Agency)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 3,
          "meanLowC": -2.7,
          "rainfallMm": 71,
          "rainDays": 12,
          "quality": "verified",
          "sourceIds": [
            "wmo-ljubljana"
          ]
        },
        {
          "month": "February",
          "meanHighC": 6.2,
          "meanLowC": -1.9,
          "rainfallMm": 71,
          "rainDays": 10,
          "quality": "verified",
          "sourceIds": [
            "wmo-ljubljana"
          ]
        },
        {
          "month": "March",
          "meanHighC": 11.2,
          "meanLowC": 1.4,
          "rainfallMm": 87,
          "rainDays": 12,
          "quality": "verified",
          "sourceIds": [
            "wmo-ljubljana"
          ]
        },
        {
          "month": "April",
          "meanHighC": 15.4,
          "meanLowC": 4.9,
          "rainfallMm": 103,
          "rainDays": 14,
          "quality": "verified",
          "sourceIds": [
            "wmo-ljubljana"
          ]
        },
        {
          "month": "May",
          "meanHighC": 20.8,
          "meanLowC": 9.4,
          "rainfallMm": 113,
          "rainDays": 15,
          "quality": "verified",
          "sourceIds": [
            "wmo-ljubljana"
          ]
        },
        {
          "month": "June",
          "meanHighC": 23.9,
          "meanLowC": 12.7,
          "rainfallMm": 154,
          "rainDays": 16,
          "quality": "verified",
          "sourceIds": [
            "wmo-ljubljana"
          ]
        },
        {
          "month": "July",
          "meanHighC": 26.5,
          "meanLowC": 14.6,
          "rainfallMm": 117,
          "rainDays": 13,
          "quality": "verified",
          "sourceIds": [
            "wmo-ljubljana"
          ]
        },
        {
          "month": "August",
          "meanHighC": 26.1,
          "meanLowC": 14.4,
          "rainfallMm": 134,
          "rainDays": 12,
          "quality": "verified",
          "sourceIds": [
            "wmo-ljubljana"
          ]
        },
        {
          "month": "September",
          "meanHighC": 21.5,
          "meanLowC": 11,
          "rainfallMm": 131,
          "rainDays": 12,
          "quality": "verified",
          "sourceIds": [
            "wmo-ljubljana"
          ]
        },
        {
          "month": "October",
          "meanHighC": 15.3,
          "meanLowC": 6.7,
          "rainfallMm": 147,
          "rainDays": 13,
          "quality": "verified",
          "sourceIds": [
            "wmo-ljubljana"
          ]
        },
        {
          "month": "November",
          "meanHighC": 7.9,
          "meanLowC": 1.7,
          "rainfallMm": 137,
          "rainDays": 14,
          "quality": "verified",
          "sourceIds": [
            "wmo-ljubljana"
          ]
        },
        {
          "month": "December",
          "meanHighC": 3.4,
          "meanLowC": -1.7,
          "rainfallMm": 103,
          "rainDays": 13,
          "quality": "verified",
          "sourceIds": [
            "wmo-ljubljana"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Ljubljana meteorological station.",
      "sourceIds": [
        "wmo-ljubljana"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 115,
      "dailyModerateHighUsd": 185,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "strong",
        "quality": "verified",
        "note": "Car-free paved riverside centre, funicular castle access, and published accessible routes.",
        "sourceIds": [
          "acc-ljubljana"
        ]
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "verified",
        "note": "River basin centre sits evenly along flat embankments.",
        "sourceIds": [
          "wiki-ljubljana"
        ]
      },
      "familyFacilities": {
        "status": "strong",
        "quality": "verified",
        "note": "Pedestrian-priority old town, leafy Tivoli Park, and effortless day trips.",
        "sourceIds": [
          "wiki-ljubljana",
          "tour-ljubljana"
        ]
      },
      "infrastructureReliability": {
        "status": "high",
        "quality": "verified",
        "note": "Clean municipal transit, bike paths, and nearby alpine road/rail links.",
        "sourceIds": [
          "wiki-ljubljana",
          "tour-ljubljana"
        ]
      }
    },
    "highlights": [
      "Car-free Ljubljanica riverfront & Plečnik bridges",
      "Day gateway to Lake Bled & Julian Alps",
      "Published step-free historic town routing"
    ],
    "sourceIds": [
      "wiki-ljubljana",
      "tour-ljubljana",
      "wmo-ljubljana",
      "acc-ljubljana",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "bergen",
    "identity": {
      "slug": "bergen",
      "name": "Bergen",
      "country": "Norway",
      "countryIso": "NO",
      "regionLabel": "Vestland, Norway",
      "macroRegion": "europe",
      "coordinates": {
        "lat": 60.3894,
        "lon": 5.33
      },
      "elevationMeters": {
        "value": null,
        "quality": "unknown",
        "sourceIds": []
      },
      "localCurrencyCode": "NOK",
      "editorialSummary": "Timber Hanseatic harbour nestled beneath seven fjord peaks, serving as coastal gateway to Norway's western waters."
    },
    "character": {
      "motivations": [
        "nature",
        "adventure",
        "unwind",
        "culture"
      ],
      "surroundings": [
        "mountains",
        "forests-lakes",
        "historic-towns"
      ],
      "experiences": [
        "hiking",
        "water-activities",
        "scenic-drives",
        "architecture"
      ],
      "idealPaces": [
        "balanced",
        "active",
        "slow",
        "flexible"
      ],
      "recommendedDurations": [
        "4-6-days",
        "7-10-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends",
        "family-with-children"
      ],
      "crowdProfile": {
        "level": "moderate",
        "peakMonths": [
          "June",
          "July",
          "August"
        ],
        "note": "Maritime harbour gets lively around summer ships while mountain trails disperse.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-bergen",
          "tour-bergen"
        ]
      },
      "sourceIds": [
        "wiki-bergen",
        "tour-bergen"
      ]
    },
    "climate": {
      "stationName": "Bergen (Norwegian Meteorological Institute)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 3.6,
          "meanLowC": -0.4,
          "rainfallMm": 190,
          "rainDays": 21,
          "quality": "verified",
          "sourceIds": [
            "wmo-bergen"
          ]
        },
        {
          "month": "February",
          "meanHighC": 4,
          "meanLowC": -0.5,
          "rainfallMm": 152,
          "rainDays": 17,
          "quality": "verified",
          "sourceIds": [
            "wmo-bergen"
          ]
        },
        {
          "month": "March",
          "meanHighC": 5.9,
          "meanLowC": 0.9,
          "rainfallMm": 170,
          "rainDays": 19,
          "quality": "verified",
          "sourceIds": [
            "wmo-bergen"
          ]
        },
        {
          "month": "April",
          "meanHighC": 9.1,
          "meanLowC": 3,
          "rainfallMm": 114,
          "rainDays": 17,
          "quality": "verified",
          "sourceIds": [
            "wmo-bergen"
          ]
        },
        {
          "month": "May",
          "meanHighC": 14,
          "meanLowC": 7.2,
          "rainfallMm": 106,
          "rainDays": 17,
          "quality": "verified",
          "sourceIds": [
            "wmo-bergen"
          ]
        },
        {
          "month": "June",
          "meanHighC": 16.8,
          "meanLowC": 10.2,
          "rainfallMm": 132,
          "rainDays": 16,
          "quality": "verified",
          "sourceIds": [
            "wmo-bergen"
          ]
        },
        {
          "month": "July",
          "meanHighC": 17.6,
          "meanLowC": 11.5,
          "rainfallMm": 148,
          "rainDays": 18,
          "quality": "verified",
          "sourceIds": [
            "wmo-bergen"
          ]
        },
        {
          "month": "August",
          "meanHighC": 17.4,
          "meanLowC": 11.6,
          "rainfallMm": 190,
          "rainDays": 19,
          "quality": "verified",
          "sourceIds": [
            "wmo-bergen"
          ]
        },
        {
          "month": "September",
          "meanHighC": 14.2,
          "meanLowC": 9.1,
          "rainfallMm": 283,
          "rainDays": 23,
          "quality": "verified",
          "sourceIds": [
            "wmo-bergen"
          ]
        },
        {
          "month": "October",
          "meanHighC": 11.2,
          "meanLowC": 6.6,
          "rainfallMm": 271,
          "rainDays": 24,
          "quality": "verified",
          "sourceIds": [
            "wmo-bergen"
          ]
        },
        {
          "month": "November",
          "meanHighC": 6.9,
          "meanLowC": 2.8,
          "rainfallMm": 259,
          "rainDays": 22,
          "quality": "verified",
          "sourceIds": [
            "wmo-bergen"
          ]
        },
        {
          "month": "December",
          "meanHighC": 4.7,
          "meanLowC": 0.6,
          "rainfallMm": 235,
          "rainDays": 22,
          "quality": "verified",
          "sourceIds": [
            "wmo-bergen"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Bergen meteorological station.",
      "sourceIds": [
        "wmo-bergen"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 190,
      "dailyModerateHighUsd": 310,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "unknown",
        "quality": "unknown",
        "note": "Funicular assists hilltop views, while historic timber lanes and fjord hikes vary.",
        "sourceIds": []
      },
      "steepTerrain": {
        "status": "present",
        "quality": "indicative",
        "note": "Residential streets and signature hikes climb rapidly up seven surrounding mountains.",
        "sourceIds": [
          "wiki-bergen"
        ]
      },
      "familyFacilities": {
        "status": "strong",
        "quality": "indicative",
        "note": "Well-maintained ferries, scenic mountain railway, and waterfront aquarium.",
        "sourceIds": [
          "wiki-bergen",
          "tour-bergen"
        ]
      },
      "infrastructureReliability": {
        "status": "high",
        "quality": "verified",
        "note": "Light rail, electric fjord ferries, and the Bergensbanen rail line.",
        "sourceIds": [
          "wiki-bergen",
          "tour-bergen"
        ]
      }
    },
    "highlights": [
      "Bryggen timber wharf & Hanseatic quarter",
      "Express fjord cruises into Sognefjord & Hardangerfjord",
      "Fløibanen ridge walks overlooking the North Sea"
    ],
    "sourceIds": [
      "wiki-bergen",
      "tour-bergen",
      "wmo-bergen",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "dubrovnik",
    "identity": {
      "slug": "dubrovnik",
      "name": "Dubrovnik",
      "country": "Croatia",
      "countryIso": "HR",
      "regionLabel": "Dalmatia, Croatia",
      "macroRegion": "europe",
      "coordinates": {
        "lat": 42.6403,
        "lon": 18.1083
      },
      "elevationMeters": {
        "value": 3,
        "quality": "verified",
        "sourceIds": [
          "wiki-dubrovnik"
        ]
      },
      "localCurrencyCode": "EUR",
      "editorialSummary": "Adriatic limestone fortress jutting into deep turquoise water, ringed by medieval sea walls and cypress islands."
    },
    "character": {
      "motivations": [
        "culture",
        "romance",
        "unwind",
        "food"
      ],
      "surroundings": [
        "historic-towns",
        "beaches",
        "islands"
      ],
      "experiences": [
        "architecture",
        "water-activities",
        "local-food",
        "scenic-drives"
      ],
      "idealPaces": [
        "balanced",
        "slow",
        "flexible"
      ],
      "recommendedDurations": [
        "2-3-days",
        "4-6-days",
        "7-10-days",
        "flexible"
      ],
      "companionSuitability": [
        "partner",
        "friends",
        "solo"
      ],
      "crowdProfile": {
        "level": "peak-seasonal-busy",
        "peakMonths": [
          "June",
          "July",
          "August",
          "September"
        ],
        "note": "Walled Old Town narrows become heavily congested during June–September.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-dubrovnik",
          "tour-dubrovnik"
        ]
      },
      "sourceIds": [
        "wiki-dubrovnik",
        "tour-dubrovnik"
      ]
    },
    "climate": {
      "stationName": "Dubrovnik (Croatian Meteorological and Hydrological Service)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 12.2,
          "meanLowC": 6.5,
          "rainfallMm": 95.2,
          "rainDays": 11.2,
          "quality": "verified",
          "sourceIds": [
            "wmo-dubrovnik"
          ]
        },
        {
          "month": "February",
          "meanHighC": 12.3,
          "meanLowC": 6.4,
          "rainfallMm": 89.2,
          "rainDays": 10.9,
          "quality": "verified",
          "sourceIds": [
            "wmo-dubrovnik"
          ]
        },
        {
          "month": "March",
          "meanHighC": 14.4,
          "meanLowC": 8.5,
          "rainfallMm": 97.7,
          "rainDays": 11.6,
          "quality": "verified",
          "sourceIds": [
            "wmo-dubrovnik"
          ]
        },
        {
          "month": "April",
          "meanHighC": 16.9,
          "meanLowC": 10.9,
          "rainfallMm": 90.9,
          "rainDays": 11.2,
          "quality": "verified",
          "sourceIds": [
            "wmo-dubrovnik"
          ]
        },
        {
          "month": "May",
          "meanHighC": 21.3,
          "meanLowC": 15.2,
          "rainfallMm": 76.1,
          "rainDays": 9.5,
          "quality": "verified",
          "sourceIds": [
            "wmo-dubrovnik"
          ]
        },
        {
          "month": "June",
          "meanHighC": 25.2,
          "meanLowC": 18.8,
          "rainfallMm": 48.6,
          "rainDays": 6.7,
          "quality": "verified",
          "sourceIds": [
            "wmo-dubrovnik"
          ]
        },
        {
          "month": "July",
          "meanHighC": 28.3,
          "meanLowC": 21.5,
          "rainfallMm": 24.1,
          "rainDays": 4.4,
          "quality": "verified",
          "sourceIds": [
            "wmo-dubrovnik"
          ]
        },
        {
          "month": "August",
          "meanHighC": 28.7,
          "meanLowC": 21.7,
          "rainfallMm": 59,
          "rainDays": 4.5,
          "quality": "verified",
          "sourceIds": [
            "wmo-dubrovnik"
          ]
        },
        {
          "month": "September",
          "meanHighC": 25.4,
          "meanLowC": 18.7,
          "rainfallMm": 78.7,
          "rainDays": 6.4,
          "quality": "verified",
          "sourceIds": [
            "wmo-dubrovnik"
          ]
        },
        {
          "month": "October",
          "meanHighC": 21.4,
          "meanLowC": 15.2,
          "rainfallMm": 109.9,
          "rainDays": 10.3,
          "quality": "verified",
          "sourceIds": [
            "wmo-dubrovnik"
          ]
        },
        {
          "month": "November",
          "meanHighC": 16.6,
          "meanLowC": 10.8,
          "rainfallMm": 141.9,
          "rainDays": 11.3,
          "quality": "verified",
          "sourceIds": [
            "wmo-dubrovnik"
          ]
        },
        {
          "month": "December",
          "meanHighC": 13.3,
          "meanLowC": 7.8,
          "rainfallMm": 125.3,
          "rainDays": 12.5,
          "quality": "verified",
          "sourceIds": [
            "wmo-dubrovnik"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Dubrovnik meteorological station.",
      "sourceIds": [
        "wmo-dubrovnik"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 145,
      "dailyModerateHighUsd": 235,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "limited",
        "quality": "indicative",
        "note": "Side streets off Stradun and the signature city walls consist almost entirely of steep stone stairs.",
        "sourceIds": [
          "wiki-dubrovnik"
        ]
      },
      "steepTerrain": {
        "status": "present",
        "quality": "indicative",
        "note": "Dramatic coastal limestone cliffs and stepped medieval alleyways.",
        "sourceIds": [
          "wiki-dubrovnik"
        ]
      },
      "familyFacilities": {
        "status": "adequate",
        "quality": "indicative",
        "note": "Calm Elafiti island boat trips balance the narrow Old Town.",
        "sourceIds": [
          "wiki-dubrovnik",
          "tour-dubrovnik"
        ]
      },
      "infrastructureReliability": {
        "status": "high",
        "quality": "indicative",
        "note": "International airport and coastal ferries linking Adriatic islands.",
        "sourceIds": [
          "wiki-dubrovnik",
          "tour-dubrovnik"
        ]
      }
    },
    "highlights": [
      "Sunlit limestone Stradun & sea-wall walk",
      "Lokrum & Elafiti pine-fringed island boats",
      "Pelješac coastal drives & Dalmatian seafood"
    ],
    "sourceIds": [
      "wiki-dubrovnik",
      "tour-dubrovnik",
      "wmo-dubrovnik",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "edinburgh",
    "identity": {
      "slug": "edinburgh",
      "name": "Edinburgh",
      "country": "United Kingdom",
      "countryIso": "GB",
      "regionLabel": "Scotland, United Kingdom",
      "macroRegion": "europe",
      "coordinates": {
        "lat": 55.9533,
        "lon": -3.1892
      },
      "elevationMeters": {
        "value": null,
        "quality": "unknown",
        "sourceIds": []
      },
      "localCurrencyCode": "GBP",
      "editorialSummary": "Dramatic volcanic-crag capital uniting medieval stone wynds, Georgian crescents, bookshops, and Highland gateways."
    },
    "character": {
      "motivations": [
        "culture",
        "art",
        "food",
        "unwind"
      ],
      "surroundings": [
        "historic-towns",
        "vibrant-cities"
      ],
      "experiences": [
        "architecture",
        "art-museums",
        "festivals-nightlife",
        "local-food",
        "shopping-markets"
      ],
      "idealPaces": [
        "balanced",
        "fast-paced",
        "slow",
        "flexible"
      ],
      "recommendedDurations": [
        "2-3-days",
        "4-6-days",
        "7-10-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends",
        "family-with-children",
        "family-multi-gen",
        "organised-group"
      ],
      "crowdProfile": {
        "level": "peak-seasonal-busy",
        "peakMonths": [
          "August",
          "December"
        ],
        "note": "August arts festivals and Hogmanay winter celebrations bring peak crowds.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-edinburgh",
          "tour-edi"
        ]
      },
      "sourceIds": [
        "wiki-edinburgh",
        "tour-edi"
      ]
    },
    "climate": {
      "stationName": "Edinburgh (Met Office)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 7,
          "meanLowC": 1.4,
          "rainfallMm": 67.5,
          "rainDays": 12.5,
          "quality": "verified",
          "sourceIds": [
            "wmo-edinburgh"
          ]
        },
        {
          "month": "February",
          "meanHighC": 7.5,
          "meanLowC": 1.5,
          "rainfallMm": 47,
          "rainDays": 9.4,
          "quality": "verified",
          "sourceIds": [
            "wmo-edinburgh"
          ]
        },
        {
          "month": "March",
          "meanHighC": 9.5,
          "meanLowC": 2.8,
          "rainfallMm": 51.7,
          "rainDays": 9.9,
          "quality": "verified",
          "sourceIds": [
            "wmo-edinburgh"
          ]
        },
        {
          "month": "April",
          "meanHighC": 11.8,
          "meanLowC": 4.3,
          "rainfallMm": 40.5,
          "rainDays": 8.8,
          "quality": "verified",
          "sourceIds": [
            "wmo-edinburgh"
          ]
        },
        {
          "month": "May",
          "meanHighC": 14.7,
          "meanLowC": 6.8,
          "rainfallMm": 48.9,
          "rainDays": 9.6,
          "quality": "verified",
          "sourceIds": [
            "wmo-edinburgh"
          ]
        },
        {
          "month": "June",
          "meanHighC": 17.2,
          "meanLowC": 9.7,
          "rainfallMm": 61.3,
          "rainDays": 9.6,
          "quality": "verified",
          "sourceIds": [
            "wmo-edinburgh"
          ]
        },
        {
          "month": "July",
          "meanHighC": 19.1,
          "meanLowC": 11.5,
          "rainfallMm": 65,
          "rainDays": 9.5,
          "quality": "verified",
          "sourceIds": [
            "wmo-edinburgh"
          ]
        },
        {
          "month": "August",
          "meanHighC": 18.9,
          "meanLowC": 11.4,
          "rainfallMm": 60.2,
          "rainDays": 9.7,
          "quality": "verified",
          "sourceIds": [
            "wmo-edinburgh"
          ]
        },
        {
          "month": "September",
          "meanHighC": 16.5,
          "meanLowC": 9.4,
          "rainfallMm": 63.7,
          "rainDays": 10.2,
          "quality": "verified",
          "sourceIds": [
            "wmo-edinburgh"
          ]
        },
        {
          "month": "October",
          "meanHighC": 13.1,
          "meanLowC": 6.5,
          "rainfallMm": 75.6,
          "rainDays": 12.4,
          "quality": "verified",
          "sourceIds": [
            "wmo-edinburgh"
          ]
        },
        {
          "month": "November",
          "meanHighC": 9.6,
          "meanLowC": 3.7,
          "rainfallMm": 62.1,
          "rainDays": 11.2,
          "quality": "verified",
          "sourceIds": [
            "wmo-edinburgh"
          ]
        },
        {
          "month": "December",
          "meanHighC": 7,
          "meanLowC": 1.3,
          "rainfallMm": 60.8,
          "rainDays": 11.4,
          "quality": "verified",
          "sourceIds": [
            "wmo-edinburgh"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Edinburgh meteorological station.",
      "sourceIds": [
        "wmo-edinburgh"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 155,
      "dailyModerateHighUsd": 250,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "limited",
        "quality": "indicative",
        "note": "New Town trams and buses are accessible, but the Old Town relies on steep closes and cobbles.",
        "sourceIds": [
          "acc-edi"
        ]
      },
      "steepTerrain": {
        "status": "present",
        "quality": "indicative",
        "note": "Built across Castle Rock ridges, valleys, and steep hillside closes.",
        "sourceIds": [
          "wiki-edinburgh"
        ]
      },
      "familyFacilities": {
        "status": "strong",
        "quality": "indicative",
        "note": "Free national museums, botanic gardens, and walk-friendly New Town blocks.",
        "sourceIds": [
          "wiki-edinburgh",
          "tour-edi"
        ]
      },
      "infrastructureReliability": {
        "status": "high",
        "quality": "verified",
        "note": "Direct tram from airport to city centre plus main-line rail links across Britain.",
        "sourceIds": [
          "wiki-edinburgh",
          "tour-edi"
        ]
      }
    },
    "highlights": [
      "Edinburgh Castle ridge & stepped Old Town wynds",
      "Neoclassical New Town galleries & bookshops",
      "Arthur's Seat highland views above the Firth"
    ],
    "sourceIds": [
      "wiki-edinburgh",
      "tour-edi",
      "wmo-edinburgh",
      "acc-edi",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "reykjavik",
    "identity": {
      "slug": "reykjavik",
      "name": "Reykjavik",
      "country": "Iceland",
      "countryIso": "IS",
      "regionLabel": "Capital Region, Iceland",
      "macroRegion": "europe",
      "coordinates": {
        "lat": 64.13,
        "lon": -21.9
      },
      "elevationMeters": {
        "value": null,
        "quality": "unknown",
        "sourceIds": []
      },
      "localCurrencyCode": "ISK",
      "editorialSummary": "Northernmost Atlantic coastal capital balancing brightly roofed Nordic streets with volcanic lava fields and hot springs."
    },
    "character": {
      "motivations": [
        "nature",
        "adventure",
        "unwind"
      ],
      "surroundings": [
        "remote-nature",
        "islands",
        "mountains"
      ],
      "experiences": [
        "scenic-drives",
        "wildlife",
        "hiking",
        "wellness"
      ],
      "idealPaces": [
        "active",
        "balanced",
        "flexible"
      ],
      "recommendedDurations": [
        "4-6-days",
        "7-10-days",
        "11-14-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends",
        "family-with-children"
      ],
      "crowdProfile": {
        "level": "moderate",
        "peakMonths": [
          "June",
          "July",
          "August"
        ],
        "note": "Easy town strolling with brisk summer demand across Golden Circle sights.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-reykjavik",
          "tour-is"
        ]
      },
      "sourceIds": [
        "wiki-reykjavik",
        "tour-is"
      ]
    },
    "climate": {
      "stationName": "Reykjavik (Icelandic Meteorological Office)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 1.9,
          "meanLowC": -3,
          "rainfallMm": 75.6,
          "rainDays": 13.3,
          "quality": "verified",
          "sourceIds": [
            "wmo-reykjavik"
          ]
        },
        {
          "month": "February",
          "meanHighC": 2.8,
          "meanLowC": -2.1,
          "rainfallMm": 71.8,
          "rainDays": 12.5,
          "quality": "verified",
          "sourceIds": [
            "wmo-reykjavik"
          ]
        },
        {
          "month": "March",
          "meanHighC": 3.2,
          "meanLowC": -2,
          "rainfallMm": 81.8,
          "rainDays": 14.4,
          "quality": "verified",
          "sourceIds": [
            "wmo-reykjavik"
          ]
        },
        {
          "month": "April",
          "meanHighC": 5.7,
          "meanLowC": 0.4,
          "rainfallMm": 58.3,
          "rainDays": 12.2,
          "quality": "verified",
          "sourceIds": [
            "wmo-reykjavik"
          ]
        },
        {
          "month": "May",
          "meanHighC": 9.4,
          "meanLowC": 3.6,
          "rainfallMm": 43.8,
          "rainDays": 9.8,
          "quality": "verified",
          "sourceIds": [
            "wmo-reykjavik"
          ]
        },
        {
          "month": "June",
          "meanHighC": 11.7,
          "meanLowC": 6.7,
          "rainfallMm": 50,
          "rainDays": 10.7,
          "quality": "verified",
          "sourceIds": [
            "wmo-reykjavik"
          ]
        },
        {
          "month": "July",
          "meanHighC": 13.3,
          "meanLowC": 8.3,
          "rainfallMm": 51.8,
          "rainDays": 10,
          "quality": "verified",
          "sourceIds": [
            "wmo-reykjavik"
          ]
        },
        {
          "month": "August",
          "meanHighC": 13,
          "meanLowC": 7.9,
          "rainfallMm": 61.8,
          "rainDays": 11.7,
          "quality": "verified",
          "sourceIds": [
            "wmo-reykjavik"
          ]
        },
        {
          "month": "September",
          "meanHighC": 10.1,
          "meanLowC": 5,
          "rainfallMm": 66.5,
          "rainDays": 12.4,
          "quality": "verified",
          "sourceIds": [
            "wmo-reykjavik"
          ]
        },
        {
          "month": "October",
          "meanHighC": 6.8,
          "meanLowC": 2.2,
          "rainfallMm": 85.6,
          "rainDays": 14.5,
          "quality": "verified",
          "sourceIds": [
            "wmo-reykjavik"
          ]
        },
        {
          "month": "November",
          "meanHighC": 3.4,
          "meanLowC": -1.3,
          "rainfallMm": 72.5,
          "rainDays": 12.5,
          "quality": "verified",
          "sourceIds": [
            "wmo-reykjavik"
          ]
        },
        {
          "month": "December",
          "meanHighC": 2.2,
          "meanLowC": -2.8,
          "rainfallMm": 78.7,
          "rainDays": 13.9,
          "quality": "verified",
          "sourceIds": [
            "wmo-reykjavik"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Reykjavik meteorological station.",
      "sourceIds": [
        "wmo-reykjavik"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 210,
      "dailyModerateHighUsd": 340,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "unknown",
        "quality": "unknown",
        "note": "Downtown sidewalks are manageable, while volcanic waterfalls and trails vary.",
        "sourceIds": []
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "indicative",
        "note": "Town centre slopes gently to the harbour; wilderness excursions involve rugged ground.",
        "sourceIds": [
          "wiki-reykjavik"
        ]
      },
      "familyFacilities": {
        "status": "strong",
        "quality": "indicative",
        "note": "Clean geothermal pools, whale watching, and safe daylight infrastructure.",
        "sourceIds": [
          "wiki-reykjavik",
          "tour-is"
        ]
      },
      "infrastructureReliability": {
        "status": "high",
        "quality": "verified",
        "note": "Reliable Keflavik airport connections and well-maintained Ring Road signage.",
        "sourceIds": [
          "wiki-reykjavik",
          "tour-is"
        ]
      }
    },
    "highlights": [
      "Geothermal seafront lagoons & sub-arctic light",
      "Volcanic Reykjanes & South Coast waterfall drives",
      "Small-harbour whale excursions & Nordic kitchens"
    ],
    "sourceIds": [
      "wiki-reykjavik",
      "tour-is",
      "wmo-reykjavik",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "marrakech",
    "identity": {
      "slug": "marrakech",
      "name": "Marrakech",
      "country": "Morocco",
      "countryIso": "MA",
      "regionLabel": "Marrakesh-Safi, Morocco",
      "macroRegion": "africa",
      "coordinates": {
        "lat": 31.63,
        "lon": -8.0089
      },
      "elevationMeters": {
        "value": 466,
        "quality": "verified",
        "sourceIds": [
          "wiki-marrakech"
        ]
      },
      "localCurrencyCode": "MAD",
      "editorialSummary": "Ochre earthen medina of shaded courtyard riads, bustling spice souks, olive groves, and snow-dusted Atlas views."
    },
    "character": {
      "motivations": [
        "culture",
        "food",
        "art",
        "romance"
      ],
      "surroundings": [
        "historic-towns",
        "deserts",
        "vibrant-cities"
      ],
      "experiences": [
        "architecture",
        "local-food",
        "shopping-markets",
        "wellness"
      ],
      "idealPaces": [
        "balanced",
        "slow",
        "flexible"
      ],
      "recommendedDurations": [
        "4-6-days",
        "7-10-days",
        "flexible"
      ],
      "companionSuitability": [
        "partner",
        "friends",
        "solo",
        "organised-group"
      ],
      "crowdProfile": {
        "level": "busy",
        "peakMonths": [
          "March",
          "April",
          "October",
          "November"
        ],
        "note": "Dense pedestrian and moped traffic inside narrow walled-city souks.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-marrakech",
          "tour-ma"
        ]
      },
      "sourceIds": [
        "wiki-marrakech",
        "tour-ma"
      ]
    },
    "climate": {
      "stationName": "Marrakech (Direction de la Météorologie Nationale)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 19.1,
          "meanLowC": 5.9,
          "rainfallMm": 25,
          "rainDays": 5,
          "quality": "verified",
          "sourceIds": [
            "wmo-marrakech"
          ]
        },
        {
          "month": "February",
          "meanHighC": 20.7,
          "meanLowC": 7.6,
          "rainfallMm": 25.7,
          "rainDays": 6,
          "quality": "verified",
          "sourceIds": [
            "wmo-marrakech"
          ]
        },
        {
          "month": "March",
          "meanHighC": 23.6,
          "meanLowC": 10.3,
          "rainfallMm": 35.3,
          "rainDays": 6,
          "quality": "verified",
          "sourceIds": [
            "wmo-marrakech"
          ]
        },
        {
          "month": "April",
          "meanHighC": 25.7,
          "meanLowC": 12.4,
          "rainfallMm": 26.3,
          "rainDays": 5,
          "quality": "verified",
          "sourceIds": [
            "wmo-marrakech"
          ]
        },
        {
          "month": "May",
          "meanHighC": 29.4,
          "meanLowC": 15.2,
          "rainfallMm": 10.3,
          "rainDays": 3,
          "quality": "verified",
          "sourceIds": [
            "wmo-marrakech"
          ]
        },
        {
          "month": "June",
          "meanHighC": 33.6,
          "meanLowC": 17.9,
          "rainfallMm": 3.1,
          "rainDays": 2,
          "quality": "verified",
          "sourceIds": [
            "wmo-marrakech"
          ]
        },
        {
          "month": "July",
          "meanHighC": 37.7,
          "meanLowC": 20.6,
          "rainfallMm": 2.2,
          "rainDays": 2,
          "quality": "verified",
          "sourceIds": [
            "wmo-marrakech"
          ]
        },
        {
          "month": "August",
          "meanHighC": 37.4,
          "meanLowC": 21.1,
          "rainfallMm": 4.7,
          "rainDays": 2,
          "quality": "verified",
          "sourceIds": [
            "wmo-marrakech"
          ]
        },
        {
          "month": "September",
          "meanHighC": 32.5,
          "meanLowC": 18.6,
          "rainfallMm": 15.2,
          "rainDays": 3,
          "quality": "verified",
          "sourceIds": [
            "wmo-marrakech"
          ]
        },
        {
          "month": "October",
          "meanHighC": 28.5,
          "meanLowC": 15.7,
          "rainfallMm": 19.1,
          "rainDays": 4,
          "quality": "verified",
          "sourceIds": [
            "wmo-marrakech"
          ]
        },
        {
          "month": "November",
          "meanHighC": 23.1,
          "meanLowC": 10.7,
          "rainfallMm": 29.8,
          "rainDays": 5,
          "quality": "verified",
          "sourceIds": [
            "wmo-marrakech"
          ]
        },
        {
          "month": "December",
          "meanHighC": 20.2,
          "meanLowC": 7.3,
          "rainfallMm": 24.2,
          "rainDays": 6,
          "quality": "verified",
          "sourceIds": [
            "wmo-marrakech"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Marrakech meteorological station.",
      "sourceIds": [
        "wmo-marrakech"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 75,
      "dailyModerateHighUsd": 155,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "limited",
        "quality": "indicative",
        "note": "Narrow uneven alleys, stepped riad thresholds, and bustling souks limit step-free access.",
        "sourceIds": [
          "wiki-marrakech"
        ]
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "verified",
        "note": "Plain sitting at ~466 m beneath the distant High Atlas peaks.",
        "sourceIds": [
          "wiki-marrakech"
        ]
      },
      "familyFacilities": {
        "status": "adequate",
        "quality": "indicative",
        "note": "Gardens and courtyard stays welcome families; souk navigation takes attentiveness.",
        "sourceIds": [
          "wiki-marrakech",
          "tour-ma"
        ]
      },
      "infrastructureReliability": {
        "status": "moderate",
        "quality": "indicative",
        "note": "Modern Menara airport and rail terminal outside historic medina walls.",
        "sourceIds": [
          "wiki-marrakech",
          "tour-ma"
        ]
      }
    },
    "highlights": [
      "Botanical gardens & quiet interior courtyard riads",
      "Historic Ben Youssef stonework & spice alleys",
      "High Atlas valley foothills within day reach"
    ],
    "sourceIds": [
      "wiki-marrakech",
      "tour-ma",
      "wmo-marrakech",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "cape-town",
    "identity": {
      "slug": "cape-town",
      "name": "Cape Town",
      "country": "South Africa",
      "countryIso": "ZA",
      "regionLabel": "Western Cape, South Africa",
      "macroRegion": "africa",
      "coordinates": {
        "lat": -33.9253,
        "lon": 18.4239
      },
      "elevationMeters": {
        "value": null,
        "quality": "unknown",
        "sourceIds": []
      },
      "localCurrencyCode": "ZAR",
      "editorialSummary": "Table Mountain sandstone cliffs plunging between two oceans, Cape vineyards, penguin coves, and diverse food scenes."
    },
    "character": {
      "motivations": [
        "nature",
        "food",
        "adventure",
        "unwind",
        "romance"
      ],
      "surroundings": [
        "mountains",
        "beaches",
        "vibrant-cities"
      ],
      "experiences": [
        "scenic-drives",
        "local-food",
        "hiking",
        "wildlife",
        "water-activities"
      ],
      "idealPaces": [
        "balanced",
        "active",
        "flexible"
      ],
      "recommendedDurations": [
        "7-10-days",
        "11-14-days",
        "flexible"
      ],
      "companionSuitability": [
        "partner",
        "friends",
        "solo",
        "family-with-children"
      ],
      "crowdProfile": {
        "level": "moderate",
        "peakMonths": [
          "December",
          "January",
          "February"
        ],
        "note": "Sunny Southern Hemisphere summer brings bustling beaches alongside spacious peninsula drives.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-cape-town",
          "tour-za"
        ]
      },
      "sourceIds": [
        "wiki-cape-town",
        "tour-za"
      ]
    },
    "climate": {
      "stationName": "Cape Town (South African Weather Service)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 26.1,
          "meanLowC": 15.7,
          "rainfallMm": 15,
          "rainDays": 5.5,
          "quality": "verified",
          "sourceIds": [
            "wmo-cape-town"
          ]
        },
        {
          "month": "February",
          "meanHighC": 26.5,
          "meanLowC": 15.6,
          "rainfallMm": 17,
          "rainDays": 4.6,
          "quality": "verified",
          "sourceIds": [
            "wmo-cape-town"
          ]
        },
        {
          "month": "March",
          "meanHighC": 25.4,
          "meanLowC": 14.2,
          "rainfallMm": 20,
          "rainDays": 4.8,
          "quality": "verified",
          "sourceIds": [
            "wmo-cape-town"
          ]
        },
        {
          "month": "April",
          "meanHighC": 23,
          "meanLowC": 11.9,
          "rainfallMm": 41,
          "rainDays": 8.3,
          "quality": "verified",
          "sourceIds": [
            "wmo-cape-town"
          ]
        },
        {
          "month": "May",
          "meanHighC": 20.3,
          "meanLowC": 9.4,
          "rainfallMm": 69,
          "rainDays": 11.4,
          "quality": "verified",
          "sourceIds": [
            "wmo-cape-town"
          ]
        },
        {
          "month": "June",
          "meanHighC": 18.1,
          "meanLowC": 7.8,
          "rainfallMm": 93,
          "rainDays": 13.3,
          "quality": "verified",
          "sourceIds": [
            "wmo-cape-town"
          ]
        },
        {
          "month": "July",
          "meanHighC": 17.5,
          "meanLowC": 7,
          "rainfallMm": 82,
          "rainDays": 11.8,
          "quality": "verified",
          "sourceIds": [
            "wmo-cape-town"
          ]
        },
        {
          "month": "August",
          "meanHighC": 17.8,
          "meanLowC": 7.5,
          "rainfallMm": 77,
          "rainDays": 13.7,
          "quality": "verified",
          "sourceIds": [
            "wmo-cape-town"
          ]
        },
        {
          "month": "September",
          "meanHighC": 19.2,
          "meanLowC": 8.7,
          "rainfallMm": 40,
          "rainDays": 10.4,
          "quality": "verified",
          "sourceIds": [
            "wmo-cape-town"
          ]
        },
        {
          "month": "October",
          "meanHighC": 21.3,
          "meanLowC": 10.6,
          "rainfallMm": 30,
          "rainDays": 8.7,
          "quality": "verified",
          "sourceIds": [
            "wmo-cape-town"
          ]
        },
        {
          "month": "November",
          "meanHighC": 23.5,
          "meanLowC": 13.2,
          "rainfallMm": 14,
          "rainDays": 4.9,
          "quality": "verified",
          "sourceIds": [
            "wmo-cape-town"
          ]
        },
        {
          "month": "December",
          "meanHighC": 24.9,
          "meanLowC": 14.9,
          "rainfallMm": 17,
          "rainDays": 6.2,
          "quality": "verified",
          "sourceIds": [
            "wmo-cape-town"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Cape Town meteorological station.",
      "sourceIds": [
        "wmo-cape-town"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 95,
      "dailyModerateHighUsd": 175,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "unknown",
        "quality": "unknown",
        "note": "Waterfront promenades and cableway are accessible, though coastal boulders and hikes vary.",
        "sourceIds": []
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "indicative",
        "note": "Central bowl and seafront are flat; dramatic mountain trails remain optional.",
        "sourceIds": [
          "wiki-cape-town"
        ]
      },
      "familyFacilities": {
        "status": "adequate",
        "quality": "indicative",
        "note": "Kirstenbosch botanical lawns, aquarium, and wildlife coves appeal across ages.",
        "sourceIds": [
          "wiki-cape-town",
          "tour-za"
        ]
      },
      "infrastructureReliability": {
        "status": "moderate",
        "quality": "indicative",
        "note": "International airport and coastal drives; car rental or guided transit works best.",
        "sourceIds": [
          "wiki-cape-town",
          "tour-za"
        ]
      }
    },
    "highlights": [
      "Chapman's Peak peninsula coastal drive",
      "Table Mountain plateau & Kirstenbosch gardens",
      "Southern summer sunshine from November to March"
    ],
    "sourceIds": [
      "wiki-cape-town",
      "tour-za",
      "wmo-cape-town",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "oaxaca",
    "identity": {
      "slug": "oaxaca",
      "name": "Oaxaca",
      "country": "Mexico",
      "countryIso": "MX",
      "regionLabel": "Oaxaca, Mexico",
      "macroRegion": "americas",
      "coordinates": {
        "lat": 17.0606,
        "lon": -96.7253
      },
      "elevationMeters": {
        "value": 1555,
        "quality": "verified",
        "sourceIds": [
          "wiki-oaxaca"
        ]
      },
      "localCurrencyCode": "MXN",
      "editorialSummary": "Highland colonial valley celebrated for Zapotec heritage, indigenous textiles, mezcal craft, and deeply complex regional markets."
    },
    "character": {
      "motivations": [
        "food",
        "culture",
        "art",
        "unwind"
      ],
      "surroundings": [
        "historic-towns",
        "mountains"
      ],
      "experiences": [
        "local-food",
        "shopping-markets",
        "art-museums",
        "architecture",
        "festivals-nightlife"
      ],
      "idealPaces": [
        "slow",
        "balanced",
        "flexible"
      ],
      "recommendedDurations": [
        "4-6-days",
        "7-10-days",
        "11-14-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends",
        "family-with-children"
      ],
      "crowdProfile": {
        "level": "moderate",
        "peakMonths": [
          "July",
          "October",
          "November",
          "December"
        ],
        "note": "Pedestrianised stone squares fill up around July & autumn cultural festivals.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-oaxaca",
          "tour-mx"
        ]
      },
      "sourceIds": [
        "wiki-oaxaca",
        "tour-mx"
      ]
    },
    "climate": {
      "stationName": "Wikipedia WeatherBox citing Servicio Meteorológico Nacional (Oaxaca)",
      "quality": "indicative",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 28.9,
          "meanLowC": 10.3,
          "rainfallMm": 2.4,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-oaxaca"
          ]
        },
        {
          "month": "February",
          "meanHighC": 31.1,
          "meanLowC": 11.6,
          "rainfallMm": 4.6,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-oaxaca"
          ]
        },
        {
          "month": "March",
          "meanHighC": 33.3,
          "meanLowC": 13.6,
          "rainfallMm": 17.6,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-oaxaca"
          ]
        },
        {
          "month": "April",
          "meanHighC": 34.9,
          "meanLowC": 15.8,
          "rainfallMm": 47.3,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-oaxaca"
          ]
        },
        {
          "month": "May",
          "meanHighC": 33.8,
          "meanLowC": 16.7,
          "rainfallMm": 97.9,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-oaxaca"
          ]
        },
        {
          "month": "June",
          "meanHighC": 30.9,
          "meanLowC": 16.7,
          "rainfallMm": 188.3,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-oaxaca"
          ]
        },
        {
          "month": "July",
          "meanHighC": 30.1,
          "meanLowC": 15.9,
          "rainfallMm": 118.6,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-oaxaca"
          ]
        },
        {
          "month": "August",
          "meanHighC": 30,
          "meanLowC": 15.9,
          "rainfallMm": 131.8,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-oaxaca"
          ]
        },
        {
          "month": "September",
          "meanHighC": 29.1,
          "meanLowC": 16.1,
          "rainfallMm": 163.6,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-oaxaca"
          ]
        },
        {
          "month": "October",
          "meanHighC": 29.3,
          "meanLowC": 14.5,
          "rainfallMm": 63.1,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-oaxaca"
          ]
        },
        {
          "month": "November",
          "meanHighC": 29,
          "meanLowC": 12.3,
          "rainfallMm": 9.1,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-oaxaca"
          ]
        },
        {
          "month": "December",
          "meanHighC": 28.9,
          "meanLowC": 11,
          "rainfallMm": 9,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-oaxaca"
          ]
        }
      ],
      "seasonNote": "Wikipedia WeatherBox citing Servicio Meteorológico Nacional (Oaxaca) — recorded monthly highs, lows, and rainfall.",
      "sourceIds": [
        "wiki-oaxaca"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 85,
      "dailyModerateHighUsd": 160,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "unknown",
        "quality": "unknown",
        "note": "Historic cobbled centres and stepped courtyard pavements vary in step-free uniformity.",
        "sourceIds": []
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "verified",
        "note": "Set on a broad 1,555 m highland valley grid.",
        "sourceIds": [
          "wiki-oaxaca"
        ]
      },
      "familyFacilities": {
        "status": "adequate",
        "quality": "indicative",
        "note": "Pedestrian squares, craft villages, and outdoor food halls.",
        "sourceIds": [
          "wiki-oaxaca",
          "tour-mx"
        ]
      },
      "infrastructureReliability": {
        "status": "moderate",
        "quality": "indicative",
        "note": "Regional airport with domestic hub connections and central walkable grid.",
        "sourceIds": [
          "wiki-oaxaca",
          "tour-mx"
        ]
      }
    },
    "highlights": [
      "Monte Albán hilltop ruins overlooking the valley",
      "Regional markets for mole, tlayudas, and weaving",
      "Artisan workshops across Sierra valleys"
    ],
    "sourceIds": [
      "wiki-oaxaca",
      "tour-mx",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "cusco",
    "identity": {
      "slug": "cusco",
      "name": "Cusco",
      "country": "Peru",
      "countryIso": "PE",
      "regionLabel": "Andes, Peru",
      "macroRegion": "americas",
      "coordinates": {
        "lat": -13.5169,
        "lon": -71.9786
      },
      "elevationMeters": {
        "value": 3399,
        "quality": "verified",
        "sourceIds": [
          "wiki-cusco"
        ]
      },
      "localCurrencyCode": "PEN",
      "editorialSummary": "Former Inca capital at 3,399 metres, built with mortarless polygonal stonework leading into the Sacred Valley."
    },
    "character": {
      "motivations": [
        "culture",
        "adventure",
        "nature"
      ],
      "surroundings": [
        "mountains",
        "historic-towns",
        "remote-nature"
      ],
      "experiences": [
        "architecture",
        "hiking",
        "scenic-drives",
        "local-food"
      ],
      "idealPaces": [
        "active",
        "balanced",
        "slow",
        "flexible"
      ],
      "recommendedDurations": [
        "7-10-days",
        "11-14-days",
        "15-plus-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends",
        "organised-group"
      ],
      "crowdProfile": {
        "level": "peak-seasonal-busy",
        "peakMonths": [
          "June",
          "July",
          "August"
        ],
        "note": "Dry Andean winter sees high concentration on Sacred Valley trains and trails.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-cusco",
          "tour-cusco"
        ]
      },
      "sourceIds": [
        "wiki-cusco",
        "tour-cusco"
      ]
    },
    "climate": {
      "stationName": "Cuzco (Servicio Nacional de Meteorología e Hidrología del Perú)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 18.9,
          "meanLowC": 6.6,
          "rainfallMm": 145.3,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-cusco"
          ]
        },
        {
          "month": "February",
          "meanHighC": 18.8,
          "meanLowC": 6.5,
          "rainfallMm": 133.7,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-cusco"
          ]
        },
        {
          "month": "March",
          "meanHighC": 19.1,
          "meanLowC": 6.2,
          "rainfallMm": 107,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-cusco"
          ]
        },
        {
          "month": "April",
          "meanHighC": 19.7,
          "meanLowC": 4.9,
          "rainfallMm": 43.2,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-cusco"
          ]
        },
        {
          "month": "May",
          "meanHighC": 19.8,
          "meanLowC": 2.5,
          "rainfallMm": 8.7,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-cusco"
          ]
        },
        {
          "month": "June",
          "meanHighC": 19.5,
          "meanLowC": 0.3,
          "rainfallMm": 1.5,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-cusco"
          ]
        },
        {
          "month": "July",
          "meanHighC": 19.1,
          "meanLowC": 0.1,
          "rainfallMm": 4,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-cusco"
          ]
        },
        {
          "month": "August",
          "meanHighC": 19.8,
          "meanLowC": 1.6,
          "rainfallMm": 8.6,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-cusco"
          ]
        },
        {
          "month": "September",
          "meanHighC": 19.8,
          "meanLowC": 3.9,
          "rainfallMm": 21.8,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-cusco"
          ]
        },
        {
          "month": "October",
          "meanHighC": 20.9,
          "meanLowC": 5.5,
          "rainfallMm": 39.4,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-cusco"
          ]
        },
        {
          "month": "November",
          "meanHighC": 20.7,
          "meanLowC": 6.1,
          "rainfallMm": 71.9,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-cusco"
          ]
        },
        {
          "month": "December",
          "meanHighC": 19.4,
          "meanLowC": 6.4,
          "rainfallMm": 122.7,
          "rainDays": null,
          "quality": "verified",
          "sourceIds": [
            "wmo-cusco"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Cuzco meteorological station.",
      "sourceIds": [
        "wmo-cusco"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 90,
      "dailyModerateHighUsd": 170,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "limited",
        "quality": "verified",
        "note": "Steep Incan stone staircases, narrow cobbles, and 3,399 m altitude preclude easy step-free travel.",
        "sourceIds": [
          "wiki-cusco"
        ]
      },
      "steepTerrain": {
        "status": "present",
        "quality": "verified",
        "note": "High Andean valley at 3,399 m elevation with steep cobbled San Blas quarters.",
        "sourceIds": [
          "wiki-cusco"
        ]
      },
      "familyFacilities": {
        "status": "limited",
        "quality": "indicative",
        "note": "3,400 m elevation demands gentle altitude adjustment and cautious pacing with children.",
        "sourceIds": [
          "wiki-cusco",
          "tour-cusco"
        ]
      },
      "infrastructureReliability": {
        "status": "moderate",
        "quality": "indicative",
        "note": "Mountain weather affects flights; scenic rail connects to Aguas Calientes.",
        "sourceIds": [
          "wiki-cusco",
          "tour-cusco"
        ]
      }
    },
    "highlights": [
      "Polygonal Inca foundations beneath colonial arches",
      "Dry-season trekking & Sacred Valley agriculture",
      "Andean high-altitude markets and stonework"
    ],
    "sourceIds": [
      "wiki-cusco",
      "tour-cusco",
      "wmo-cusco",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "vancouver",
    "identity": {
      "slug": "vancouver",
      "name": "Vancouver",
      "country": "Canada",
      "countryIso": "CA",
      "regionLabel": "British Columbia, Canada",
      "macroRegion": "americas",
      "coordinates": {
        "lat": 49.2608,
        "lon": -123.1139
      },
      "elevationMeters": {
        "value": null,
        "quality": "unknown",
        "sourceIds": []
      },
      "localCurrencyCode": "CAD",
      "editorialSummary": "Pacific harbour city framed by coastal evergreens and North Shore peaks, linked by flat seawalls and step-free SkyTrain."
    },
    "character": {
      "motivations": [
        "nature",
        "food",
        "unwind",
        "art"
      ],
      "surroundings": [
        "vibrant-cities",
        "mountains",
        "forests-lakes"
      ],
      "experiences": [
        "local-food",
        "scenic-drives",
        "hiking",
        "water-activities",
        "art-museums"
      ],
      "idealPaces": [
        "balanced",
        "slow",
        "active",
        "flexible"
      ],
      "recommendedDurations": [
        "4-6-days",
        "7-10-days",
        "11-14-days",
        "flexible"
      ],
      "companionSuitability": [
        "solo",
        "partner",
        "friends",
        "family-with-children",
        "family-multi-gen",
        "organised-group"
      ],
      "crowdProfile": {
        "level": "moderate",
        "peakMonths": [
          "July",
          "August"
        ],
        "note": "Spacious parks and seafront paths absorb sunny summer demand smoothly.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-vancouver",
          "tour-yvr"
        ]
      },
      "sourceIds": [
        "wiki-vancouver",
        "tour-yvr"
      ]
    },
    "climate": {
      "stationName": "Vancouver, British Columbia (Meteorological Service of Canada)",
      "quality": "verified",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 6.1,
          "meanLowC": 0.5,
          "rainfallMm": 153.6,
          "rainDays": 18.5,
          "quality": "verified",
          "sourceIds": [
            "wmo-vancouver"
          ]
        },
        {
          "month": "February",
          "meanHighC": 8,
          "meanLowC": 1.5,
          "rainfallMm": 123.1,
          "rainDays": 16.3,
          "quality": "verified",
          "sourceIds": [
            "wmo-vancouver"
          ]
        },
        {
          "month": "March",
          "meanHighC": 10.1,
          "meanLowC": 3.1,
          "rainfallMm": 114.3,
          "rainDays": 17,
          "quality": "verified",
          "sourceIds": [
            "wmo-vancouver"
          ]
        },
        {
          "month": "April",
          "meanHighC": 13.1,
          "meanLowC": 5.3,
          "rainfallMm": 84,
          "rainDays": 13.9,
          "quality": "verified",
          "sourceIds": [
            "wmo-vancouver"
          ]
        },
        {
          "month": "May",
          "meanHighC": 16.5,
          "meanLowC": 8.4,
          "rainfallMm": 67.9,
          "rainDays": 13,
          "quality": "verified",
          "sourceIds": [
            "wmo-vancouver"
          ]
        },
        {
          "month": "June",
          "meanHighC": 19.2,
          "meanLowC": 11.2,
          "rainfallMm": 54.8,
          "rainDays": 11.2,
          "quality": "verified",
          "sourceIds": [
            "wmo-vancouver"
          ]
        },
        {
          "month": "July",
          "meanHighC": 21.7,
          "meanLowC": 13.2,
          "rainfallMm": 39.6,
          "rainDays": 6.9,
          "quality": "verified",
          "sourceIds": [
            "wmo-vancouver"
          ]
        },
        {
          "month": "August",
          "meanHighC": 21.9,
          "meanLowC": 13.4,
          "rainfallMm": 39.1,
          "rainDays": 6.8,
          "quality": "verified",
          "sourceIds": [
            "wmo-vancouver"
          ]
        },
        {
          "month": "September",
          "meanHighC": 18.7,
          "meanLowC": 10.5,
          "rainfallMm": 53.5,
          "rainDays": 8.6,
          "quality": "verified",
          "sourceIds": [
            "wmo-vancouver"
          ]
        },
        {
          "month": "October",
          "meanHighC": 13.5,
          "meanLowC": 6.6,
          "rainfallMm": 112.6,
          "rainDays": 14.3,
          "quality": "verified",
          "sourceIds": [
            "wmo-vancouver"
          ]
        },
        {
          "month": "November",
          "meanHighC": 9,
          "meanLowC": 3.1,
          "rainfallMm": 181,
          "rainDays": 19.7,
          "quality": "verified",
          "sourceIds": [
            "wmo-vancouver"
          ]
        },
        {
          "month": "December",
          "meanHighC": 6.2,
          "meanLowC": 0.8,
          "rainfallMm": 175.7,
          "rainDays": 19.8,
          "quality": "verified",
          "sourceIds": [
            "wmo-vancouver"
          ]
        }
      ],
      "seasonNote": "Official climatological monthly normals from Vancouver, British Columbia meteorological station.",
      "sourceIds": [
        "wmo-vancouver"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 170,
      "dailyModerateHighUsd": 275,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "strong",
        "quality": "verified",
        "note": "SkyTrain, SeaBus, city buses, and the Stanley Park Seawall maintain published step-free access.",
        "sourceIds": [
          "acc-yvr"
        ]
      },
      "steepTerrain": {
        "status": "minimal",
        "quality": "indicative",
        "note": "Downtown peninsula and waterfront seawall paths are predominantly level.",
        "sourceIds": [
          "wiki-vancouver"
        ]
      },
      "familyFacilities": {
        "status": "strong",
        "quality": "verified",
        "note": "Aquarium, forested parks, ferry crossings, and multi-gen transit ease.",
        "sourceIds": [
          "wiki-vancouver",
          "tour-yvr"
        ]
      },
      "infrastructureReliability": {
        "status": "high",
        "quality": "verified",
        "note": "Automated rapid rail from YVR airport directly into central neighbourhoods.",
        "sourceIds": [
          "wiki-vancouver",
          "tour-yvr"
        ]
      }
    },
    "highlights": [
      "Paved Stanley Park Seawall & coastal cedars",
      "Step-free SkyTrain & Granville Island market",
      "Dry, mild Pacific Northwest summers (June–September)"
    ],
    "sourceIds": [
      "wiki-vancouver",
      "tour-yvr",
      "wmo-vancouver",
      "acc-yvr",
      "cost-benchmark-note"
    ]
  },
  {
    "id": "queenstown",
    "identity": {
      "slug": "queenstown",
      "name": "Queenstown",
      "country": "New Zealand",
      "countryIso": "NZ",
      "regionLabel": "Otago, New Zealand",
      "macroRegion": "oceania",
      "coordinates": {
        "lat": -45.0311,
        "lon": 168.6625
      },
      "elevationMeters": {
        "value": 330,
        "quality": "verified",
        "sourceIds": [
          "wiki-queenstown"
        ]
      },
      "localCurrencyCode": "NZD",
      "editorialSummary": "Glacial-lake alpine resort town beneath The Remarkables range, built around Southern Alps hikes and scenic passes."
    },
    "character": {
      "motivations": [
        "adventure",
        "nature",
        "unwind",
        "romance"
      ],
      "surroundings": [
        "mountains",
        "forests-lakes",
        "remote-nature"
      ],
      "experiences": [
        "hiking",
        "scenic-drives",
        "water-activities",
        "wellness"
      ],
      "idealPaces": [
        "active",
        "balanced",
        "flexible"
      ],
      "recommendedDurations": [
        "4-6-days",
        "7-10-days",
        "11-14-days",
        "flexible"
      ],
      "companionSuitability": [
        "partner",
        "friends",
        "solo",
        "family-with-children"
      ],
      "crowdProfile": {
        "level": "moderate",
        "peakMonths": [
          "December",
          "January",
          "July",
          "August"
        ],
        "note": "Compact lakeside town busy in both summer outdoors season and winter ski weeks.",
        "quality": "indicative",
        "sourceIds": [
          "wiki-queenstown",
          "tour-zqn"
        ]
      },
      "sourceIds": [
        "wiki-queenstown",
        "tour-zqn"
      ]
    },
    "climate": {
      "stationName": "Wikipedia WeatherBox citing NIWA 1991–2020 normals (Queenstown Airport)",
      "quality": "indicative",
      "monthly": [
        {
          "month": "January",
          "meanHighC": 22,
          "meanLowC": 9.9,
          "rainfallMm": 71.6,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-queenstown"
          ]
        },
        {
          "month": "February",
          "meanHighC": 21.8,
          "meanLowC": 9.5,
          "rainfallMm": 51,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-queenstown"
          ]
        },
        {
          "month": "March",
          "meanHighC": 19.1,
          "meanLowC": 7.3,
          "rainfallMm": 49.3,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-queenstown"
          ]
        },
        {
          "month": "April",
          "meanHighC": 15.2,
          "meanLowC": 4.5,
          "rainfallMm": 57.5,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-queenstown"
          ]
        },
        {
          "month": "May",
          "meanHighC": 11.9,
          "meanLowC": 2.3,
          "rainfallMm": 75.1,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-queenstown"
          ]
        },
        {
          "month": "June",
          "meanHighC": 8.6,
          "meanLowC": -0.4,
          "rainfallMm": 62.2,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-queenstown"
          ]
        },
        {
          "month": "July",
          "meanHighC": 8.2,
          "meanLowC": -1.4,
          "rainfallMm": 55.8,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-queenstown"
          ]
        },
        {
          "month": "August",
          "meanHighC": 10.2,
          "meanLowC": 0.2,
          "rainfallMm": 52.8,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-queenstown"
          ]
        },
        {
          "month": "September",
          "meanHighC": 13,
          "meanLowC": 2.4,
          "rainfallMm": 62.3,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-queenstown"
          ]
        },
        {
          "month": "October",
          "meanHighC": 15.4,
          "meanLowC": 4.4,
          "rainfallMm": 62.4,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-queenstown"
          ]
        },
        {
          "month": "November",
          "meanHighC": 17.5,
          "meanLowC": 6.2,
          "rainfallMm": 60.7,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-queenstown"
          ]
        },
        {
          "month": "December",
          "meanHighC": 20.2,
          "meanLowC": 8.5,
          "rainfallMm": 60.3,
          "rainDays": null,
          "quality": "indicative",
          "sourceIds": [
            "wiki-queenstown"
          ]
        }
      ],
      "seasonNote": "Wikipedia WeatherBox citing NIWA 1991–2020 normals (Queenstown Airport) — recorded monthly highs, lows, and rainfall.",
      "sourceIds": [
        "wiki-queenstown"
      ]
    },
    "cost": {
      "dailyModerateLowUsd": 160,
      "dailyModerateHighUsd": 265,
      "quality": "indicative",
      "basis": "Indicative moderate per-person daily on-location budget (planning band; excludes flights or rail from departure city).",
      "includes": [
        "Mid-range accommodation share",
        "Daily local dining",
        "Standard local transit & sights"
      ],
      "excludes": [
        "Return transport from your departure point",
        "Personal shopping",
        "Visa & travel insurance fees"
      ],
      "sourceIds": [
        "cost-benchmark-note"
      ]
    },
    "environment": {
      "stepFreeAccessibility": {
        "status": "unknown",
        "quality": "unknown",
        "note": "Flat lakeside promenade is short; excursion activities and hillsides involve uneven grades.",
        "sourceIds": []
      },
      "steepTerrain": {
        "status": "present",
        "quality": "indicative",
        "note": "Steep Southern Alps slopes enclose Lake Wakatipu basin.",
        "sourceIds": [
          "wiki-queenstown"
        ]
      },
      "familyFacilities": {
        "status": "strong",
        "quality": "indicative",
        "note": "Lakefront steamers, gondola views, and family-oriented alpine activities.",
        "sourceIds": [
          "wiki-queenstown",
          "tour-zqn"
        ]
      },
      "infrastructureReliability": {
        "status": "high",
        "quality": "indicative",
        "note": "Domestic/trans-Tasman mountain airport with clean highway routes toward Fiordland.",
        "sourceIds": [
          "wiki-queenstown",
          "tour-zqn"
        ]
      }
    },
    "highlights": [
      "Glacial Lake Wakatipu & Remarkables alpine ridgeline",
      "Road journeys toward Glenorchy & Milford Sound",
      "Southern Hemisphere summer (Dec–Feb) & snow winter (Jun–Aug)"
    ],
    "sourceIds": [
      "wiki-queenstown",
      "tour-zqn",
      "cost-benchmark-note"
    ]
  }
];

export const STARTER_DESTINATION_CATALOGUE: VerifiedDestinationCatalogue = {
  destinations: VERIFIED_DESTINATIONS,
  sources: VERIFIED_DESTINATION_SOURCES,
};
