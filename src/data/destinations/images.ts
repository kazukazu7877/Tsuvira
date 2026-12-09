export interface DestinationImageAsset {
  readonly localPath: string;
  readonly width: number;
  readonly height: number;
  readonly license: string;
  readonly artist: string;
  readonly commonsUrl: string;
  readonly alt: string;
}

export const VERIFIED_DESTINATION_IMAGES: Readonly<Record<string, DestinationImageAsset>> = {
  "jaipur": {
    "localPath": "/images/destinations/jaipur.jpg",
    "width": 1280,
    "height": 960,
    "license": "CC BY-SA 4.0",
    "artist": "Chainwit.",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg",
    "alt": "Jaipur photograph (CC BY-SA 4.0)"
  },
  "udaipur": {
    "localPath": "/images/destinations/udaipur.jpg",
    "width": 1280,
    "height": 853,
    "license": "CC BY-SA 2.0",
    "artist": "Geri from Biel/Bienne, Schweiz",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Evening_view,_City_Palace,_Udaipur.jpg",
    "alt": "Udaipur photograph (CC BY-SA 2.0)"
  },
  "leh": {
    "localPath": "/images/destinations/leh.jpg",
    "width": 1280,
    "height": 960,
    "license": "CC BY-SA 3.0",
    "artist": "Anirvan Shukla",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Leh_City_seen_from_Shanti_Stupa.JPG",
    "alt": "Leh photograph (CC BY-SA 3.0)"
  },
  "kochi": {
    "localPath": "/images/destinations/kochi.jpg",
    "width": 1280,
    "height": 853,
    "license": "CC BY-SA 4.0",
    "artist": "Fsquares (The Ibrahims)",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Kochi_Skyline.jpg",
    "alt": "Kochi photograph (CC BY-SA 4.0)"
  },
  "munnar": {
    "localPath": "/images/destinations/munnar.jpg",
    "width": 1280,
    "height": 853,
    "license": "CC BY-SA 4.0",
    "artist": "Kondephy",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Munnar_Overview.jpg",
    "alt": "Munnar photograph (CC BY-SA 4.0)"
  },
  "rishikesh": {
    "localPath": "/images/destinations/rishikesh.jpg",
    "width": 1280,
    "height": 960,
    "license": "CC BY-SA 4.0",
    "artist": "VK1983",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Trayambakeshwar_Temple_VK.jpg",
    "alt": "Rishikesh photograph (CC BY-SA 4.0)"
  },
  "kyoto": {
    "localPath": "/images/destinations/kyoto.jpg",
    "width": 1280,
    "height": 845,
    "license": "CC BY-SA 4.0",
    "artist": "Martin Falbisoner",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Kiyomizu-dera,_Kyoto,_November_2016_-02.jpg",
    "alt": "Kyoto photograph (CC BY-SA 4.0)"
  },
  "chiang-mai": {
    "localPath": "/images/destinations/chiang-mai.jpg",
    "width": 1280,
    "height": 855,
    "license": "CC BY-SA 4.0",
    "artist": "Nawit science",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:0020-%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%AA%E0%B8%B4%E0%B8%87%E0%B8%AB%E0%B9%8C%E0%B8%A7%E0%B8%A3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3.jpg",
    "alt": "Chiang Mai photograph (CC BY-SA 4.0)"
  },
  "luang-prabang": {
    "localPath": "/images/destinations/luang-prabang.jpg",
    "width": 1280,
    "height": 853,
    "license": "CC BY-SA 3.0",
    "artist": "松岡明芳",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Phou_si_Luang_Prabang_Laos_%E3%83%97%E3%83%BC%E3%82%B7%E3%83%BC%E3%81%AE%E4%B8%98_%E3%83%A9%E3%82%AA%E3%82%B9%E3%83%BB%E3%83%AB%E3%82%A2%E3%83%B3%E3%83%97%E3%83%A9%E3%83%90%E3%83%BC%E3%83%B3_DSCF6777.jpg",
    "alt": "Luang Prabang photograph (CC BY-SA 3.0)"
  },
  "singapore": {
    "localPath": "/images/destinations/singapore.jpg",
    "width": 1280,
    "height": 853,
    "license": "CC BY-SA 4.0",
    "artist": "Bijay Chaurasia",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Marina_Bay_Singapore-3499.jpg",
    "alt": "Singapore Marina Bay waterfront photograph (CC BY-SA 4.0)"
  },
  "ubud": {
    "localPath": "/images/destinations/ubud.jpg",
    "width": 1280,
    "height": 853,
    "license": "CC BY 2.0",
    "artist": "Jorge Franganillo",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Ubud_(49818456887).jpg",
    "alt": "Ubud photograph (CC BY 2.0)"
  },
  "muscat": {
    "localPath": "/images/destinations/muscat.jpg",
    "width": 1280,
    "height": 848,
    "license": "CC BY 2.0",
    "artist": "Tristan",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Al_Alam_Palace.jpg",
    "alt": "Muscat photograph (CC BY 2.0)"
  },
  "lisbon": {
    "localPath": "/images/destinations/lisbon.jpg",
    "width": 1280,
    "height": 662,
    "license": "CC BY 2.0",
    "artist": "Deensel",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Lisbon_(36831596786)_(cropped).jpg",
    "alt": "Lisbon photograph (CC BY 2.0)"
  },
  "ljubljana": {
    "localPath": "/images/destinations/ljubljana.jpg",
    "width": 1280,
    "height": 960,
    "license": "CC BY 2.0",
    "artist": "Andrew Milligan Sumo",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Ljubljana_Old_Town,_Slovenia_(Old_Camera)_(33286165680).jpg",
    "alt": "Ljubljana photograph (CC BY 2.0)"
  },
  "bergen": {
    "localPath": "/images/destinations/bergen.jpg",
    "width": 1280,
    "height": 853,
    "license": "CC BY 3.0",
    "artist": "TomasEE",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Bergen_panorama_at_night_-_panoramio_(1).jpg",
    "alt": "Bergen photograph (CC BY 3.0)"
  },
  "dubrovnik": {
    "localPath": "/images/destinations/dubrovnik.jpg",
    "width": 1280,
    "height": 794,
    "license": "CC BY-SA 4.0",
    "artist": "Zysko serhii",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:The_walls_of_the_fortress_and_View_of_the_old_city._panorama.jpg",
    "alt": "Dubrovnik photograph (CC BY-SA 4.0)"
  },
  "edinburgh": {
    "localPath": "/images/destinations/edinburgh.jpg",
    "width": 1280,
    "height": 720,
    "license": "CC BY 2.0",
    "artist": "Andrew Colin",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Skyline_of_Edinburgh.jpg",
    "alt": "Edinburgh photograph (CC BY 2.0)"
  },
  "reykjavik": {
    "localPath": "/images/destinations/reykjavik.jpg",
    "width": 1280,
    "height": 848,
    "license": "CC BY-SA 4.0",
    "artist": "Olga Ernst",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Reykjav%C3%ADk,_view_from_Hallgr%C3%ADmskirkja_(2).jpg",
    "alt": "Reykjavik photograph (CC BY-SA 4.0)"
  },
  "marrakech": {
    "localPath": "/images/destinations/marrakech.jpg",
    "width": 1280,
    "height": 956,
    "license": "CC BY 2.0",
    "artist": "YoTuT from United States",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Marrakech,_Morocco_(5421595453)_(5).jpg",
    "alt": "Marrakech photograph (CC BY 2.0)"
  },
  "cape-town": {
    "localPath": "/images/destinations/cape-town.jpg",
    "width": 1280,
    "height": 740,
    "license": "CC BY-SA 2.0",
    "artist": "Der Berzerker from Washington, DC, USA",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Camps_bay_(53460319478)_(cropped).jpg",
    "alt": "Cape Town photograph (CC BY-SA 2.0)"
  },
  "oaxaca": {
    "localPath": "/images/destinations/oaxaca.jpg",
    "width": 1280,
    "height": 960,
    "license": "CC BY-SA 3.0",
    "artist": "No machine-readable author provided. João Sousa assumed (based on copyright claims).",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:MonteAlbanWest.jpg",
    "alt": "Oaxaca photograph (CC BY-SA 3.0)"
  },
  "cusco": {
    "localPath": "/images/destinations/cusco.jpg",
    "width": 1280,
    "height": 853,
    "license": "CC BY 2.0",
    "artist": "tomscoffin",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Vista_Calle_Suecia.jpg",
    "alt": "Cusco photograph (CC BY 2.0)"
  },
  "vancouver": {
    "localPath": "/images/destinations/vancouver.jpg",
    "width": 1280,
    "height": 768,
    "license": "CC BY 4.0",
    "artist": "Quintin Soloviev",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Skyline_of_Vancouver,_Canada.jpg",
    "alt": "Vancouver photograph (CC BY 4.0)"
  },
  "queenstown": {
    "localPath": "/images/destinations/queenstown.jpg",
    "width": 1280,
    "height": 857,
    "license": "CC0",
    "artist": "Bernard Spragg. NZ from Christchurch, New Zealand",
    "commonsUrl": "https://commons.wikimedia.org/wiki/File:Queenstown_1_(8168013172).jpg",
    "alt": "Queenstown photograph (CC0)"
  }
} as const;

export function getDestinationImageAsset(slug: string): DestinationImageAsset | null {
  return VERIFIED_DESTINATION_IMAGES[slug] ?? null;
}
