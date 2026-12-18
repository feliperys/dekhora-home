import { Locale } from "@/data/translations";

export type ColorToneCategory = "wood-warm" | "wood-dark" | "neutral";
export type ProjectSpaceType = "kitchen" | "closet" | "living";

export interface LinkedColorProject {
  citySlug: string;
  workSlug: string;
  title: Record<Locale, string>;
  cityTitle: string;
  category: Record<Locale, string>;
  spaceType: ProjectSpaceType;
  year: string;
  image: string;
  usageNote: Record<Locale, string>;
}

export interface MaterialBrandInfo {
  name: string;
  collection: Record<Locale, string>;
  url: string;
  distributor?: string;
  distributorUrl?: string;
}

export interface MaterialColorSample {
  id: string;
  code: string;
  name: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  finishType: Record<Locale, string>;
  brand?: MaterialBrandInfo;
  toneCategory: ColorToneCategory;
  hex: string;
  edgeHex: string;
  roughness: number;
  textureImage: string;
  pairings: string[];
  description: Record<Locale, string>;
  projects: LinkedColorProject[];
}

export const TONE_CATEGORY_LABELS: Record<
  ColorToneCategory,
  Record<Locale, string>
> = {
  "wood-warm": {
    en: "Warm Ash Timbers",
    es: "Maderas Claras (Fresno)",
  },
  "wood-dark": {
    en: "Deep Bellota Timbers",
    es: "Maderas Oscuras (Bellota)",
  },
  neutral: {
    en: "Matte Board Solids",
    es: "Melaminas Mate (Capri)",
  },
};

export const SPACE_TYPE_LABELS: Record<
  ProjectSpaceType,
  Record<Locale, string>
> = {
  kitchen: {
    en: "Integral Kitchens",
    es: "Cocinas Integrales",
  },
  closet: {
    en: "Closets & Wardrobes",
    es: "Closets y Vestieres",
  },
  living: {
    en: "Living & Media Walls",
    es: "Salas y Muebles TV",
  },
};

export const MATERIAL_COLOR_ARCHIVE: MaterialColorSample[] = [
  {
    id: "fresno-natural",
    code: "DK-01",
    name: {
      en: "Natural European Ash",
      es: "Fresno Europeo Natural",
    },
    subtitle: {
      en: "Continuous open-pore golden grain",
      es: "Veta continua de poro abierto en tono miel",
    },
    finishType: {
      en: "Open-pore natural timber melamine",
      es: "Tablero melamínico textura poro",
    },
    brand: {
      name: "Pelíkano",
      collection: {
        en: "Synchro Collection · Fresno Europeo",
        es: "Línea Synchro · Diseño Fresno Europeo",
      },
      url: "https://www.pelikano.com/",
      distributor: "Madecentro",
      distributorUrl: "https://madecentro.com/",
    },
    toneCategory: "wood-warm",
    hex: "#DEA773",
    edgeHex: "#BA8C61",
    roughness: 0.78,
    textureImage: "/images/dekhora/brands/swatch-clean-fresno.jpg",
    pairings: ["fresno-alistonado", "capri-arena", "bellota-profunda"],
    description: {
      en: "Our signature golden European Ash brings luminous warmth and calm linearity to kitchens and floor-to-ceiling wardrobes. Finished with natural matte protective oils so the grain remains tactile.",
      es: "Nuestro emblemático Fresno Europeo aporta calidez luminosa y linealidad serena tanto a cocinas integrales como a closets de piso a techo, preservando el relieve táctil de la veta.",
    },
    projects: [
      {
        citySlug: "barbosa",
        workSlug: "closet-fresno-europeo",
        title: {
          en: "European Ash Closet",
          es: "Closet Fresno Europeo",
        },
        cityTitle: "Barbosa",
        category: { en: "Closet & wardrobe", es: "Closet" },
        spaceType: "closet",
        year: "2026",
        image: "/images/dekhora/barbosa-closet/closet-01.jpg",
        usageNote: {
          en: "Applied across full-height handleless wardrobe doors, internal drawer fronts, and pull-out shoe trays.",
          es: "Aplicado de piso a techo en puertas lisas sin manijas, cajoneras interiores y zapateros extraíbles.",
        },
      },
      {
        citySlug: "barbosa",
        workSlug: "cocina-capri-fresno",
        title: {
          en: "Capri & Fresno Kitchen",
          es: "Cocina Capri & Fresno",
        },
        cityTitle: "Barbosa",
        category: { en: "Integral kitchen", es: "Cocina integral" },
        spaceType: "kitchen",
        year: "2026",
        image: "/images/dekhora/clean-barbosa-wide.jpg",
        usageNote: {
          en: "Lower base cabinetry with horizontal finger-pull shadow reveals and illuminated pantry shelf interior.",
          es: "Muebles bajos con goleador continuo sin manijas e interior iluminado en vitrina lateral.",
        },
      },
      {
        citySlug: "tunja",
        workSlug: "cocina-marquina-fresno",
        title: {
          en: "Marquina & Fresno Kitchen",
          es: "Cocina Marquina & Fresno",
        },
        cityTitle: "Tunja",
        category: { en: "Integral kitchen", es: "Cocina integral" },
        spaceType: "kitchen",
        year: "2026",
        image: "/images/dekhora/clean-tunja-wide.jpg",
        usageNote: {
          en: "Balances high-altitude cool Andean light with natural golden lower woodwork.",
          es: "Equilibra la luz andina mediante carpintería cálida en madera Fresno inferior.",
        },
      },
    ],
  },
  {
    id: "fresno-alistonado",
    code: "DK-02",
    name: {
      en: "Fluted European Ash",
      es: "Fresno Alistón Vertical",
    },
    subtitle: {
      en: "Architectural vertical timber louver cladding",
      es: "Revestimiento rítmico alistonado en madera",
    },
    finishType: {
      en: "Milled architectural timber louvers",
      es: "Alistonado arquitectónico de precisión",
    },
    brand: {
      name: "Pelíkano",
      collection: {
        en: "Synchro Collection · Fresno Europeo",
        es: "Línea Synchro · Diseño Fresno Europeo",
      },
      url: "https://www.pelikano.com/",
      distributor: "Madecentro",
      distributorUrl: "https://madecentro.com/",
    },
    toneCategory: "wood-warm",
    hex: "#CFA070",
    edgeHex: "#AA7F54",
    roughness: 0.74,
    textureImage: "/images/dekhora/brands/swatch-clean-fresno-fluted.jpg",
    pairings: ["fresno-natural", "capri-arena", "bellota-alistonada"],
    description: {
      en: "Deep architectural vertical profiles in European Ash milled to cast delicate linear shadows across peninsulas, vanity niches, and bedroom feature walls.",
      es: "Perfiles verticales en madera Fresno fresados milimétricamente para generar sombras rítmicas en penínsulas sociales, nichos de habitación y revestimientos de muro.",
    },
    projects: [
      {
        citySlug: "barbosa",
        workSlug: "closet-fresno-europeo",
        title: {
          en: "European Ash Closet — Vanity Niche",
          es: "Closet Fresno Europeo — Nicho Alistón",
        },
        cityTitle: "Barbosa",
        category: { en: "Closet & wardrobe", es: "Closet" },
        spaceType: "closet",
        year: "2026",
        image: "/images/dekhora/barbosa-closet/closet-03.jpg",
        usageNote: {
          en: "Vertical slatted backdrop framing open floating corner shelving and three-drawer bedroom console.",
          es: "Respaldo vertical alistonado que enmarca repisas flotantes esquineras y cajonera de tres niveles.",
        },
      },
      {
        citySlug: "barbosa",
        workSlug: "cocina-capri-fresno",
        title: {
          en: "Capri & Fresno Social Peninsula",
          es: "Península Social Capri & Fresno",
        },
        cityTitle: "Barbosa",
        category: { en: "Integral kitchen", es: "Cocina integral" },
        spaceType: "kitchen",
        year: "2026",
        image: "/images/dekhora/project-cocina-06.jpg",
        usageNote: {
          en: "Wraps the L-shaped dining peninsula facing the living area for acoustic and tactile richness.",
          es: "Envuelve el frente exterior de la barra en L hacia el comedor con acabado alistonado continuo.",
        },
      },
    ],
  },
  {
    id: "bellota-profunda",
    code: "DK-03",
    name: {
      en: "Deep Bellota Timber",
      es: "Madera Bellota Profunda",
    },
    subtitle: {
      en: "Synchro textured espresso walnut grain",
      es: "Veta oscura sincronizada con nudos naturales",
    },
    finishType: {
      en: "Textured dark oak Synchro melamine",
      es: "Tablero melamínico textura Synchro",
    },
    brand: {
      name: "Pelíkano",
      collection: {
        en: "Wood Collection · Diseño Bellota",
        es: "Colección Maderada · Diseño Bellota",
      },
      url: "https://www.pelikano.com/",
      distributor: "Madecentro",
      distributorUrl: "https://madecentro.com/",
    },
    toneCategory: "wood-dark",
    hex: "#6A5441",
    edgeHex: "#594737",
    roughness: 0.72,
    textureImage: "/images/dekhora/brands/swatch-clean-bellota.jpg",
    pairings: ["bellota-alistonada", "capri-arena", "fresno-natural"],
    description: {
      en: "A rich, grounding espresso-brown wood tone prized for intimate social lounges, media walls, and vertical partitions under warm 2700K indirect lighting.",
      es: "Un tono café expreso profundo y envolvente pensado para salas de estar, centros de entretenimiento y divisiones interiores bajo iluminación cálida de 2700K.",
    },
    projects: [
      {
        citySlug: "guepsa",
        workSlug: "mueble-tv-bellota",
        title: {
          en: "Bellota & Capri Media Wall",
          es: "Mueble TV Bellota & Capri",
        },
        cityTitle: "Güepsa",
        category: { en: "Living room joinery", es: "Mobiliario de sala" },
        spaceType: "living",
        year: "2026",
        image: "/images/dekhora/clean-guepsa-wide.jpg",
        usageNote: {
          en: "Full-height vertical Bellota grain paired with suspended lower cabinetry and perimeter LED glow.",
          es: "Carpintería en Bellota integrada con mueble bajo suspendido e iluminación cálida perimetral.",
        },
      },
      {
        citySlug: "bogota",
        workSlug: "sala-rosales",
        title: {
          en: "Rosales Slatted Lounge",
          es: "Sala alistonada Rosales",
        },
        cityTitle: "Bogotá",
        category: { en: "Living room", es: "Sala" },
        spaceType: "living",
        year: "2025",
        image: "/images/dekhora/ig-DekYkZgsrdr.jpg",
        usageNote: {
          en: "Tempers cool high-altitude savannah daylight in Rosales with deep organic wood contrast.",
          es: "Matiza la luz fría de Bogotá aportando calidez arquitectónica en el sector de Rosales.",
        },
      },
    ],
  },
  {
    id: "bellota-alistonada",
    code: "DK-04",
    name: {
      en: "Fluted Bellota Louvers",
      es: "Bellota Alistón Vertical",
    },
    subtitle: {
      en: "Deep vertical slatted wood cladding",
      es: "Alistonado arquitectónico en tono nogal oscuro",
    },
    finishType: {
      en: "Vertical slatted Synchro timber",
      es: "Alistonado vertical textura madera",
    },
    brand: {
      name: "Pelíkano",
      collection: {
        en: "Wood Collection · Diseño Bellota",
        es: "Colección Maderada · Diseño Bellota",
      },
      url: "https://www.pelikano.com/",
      distributor: "Madecentro",
      distributorUrl: "https://madecentro.com/",
    },
    toneCategory: "wood-dark",
    hex: "#573B28",
    edgeHex: "#493222",
    roughness: 0.76,
    textureImage: "/images/dekhora/brands/swatch-clean-bellota-fluted.jpg",
    pairings: ["bellota-profunda", "capri-arena", "fresno-alistonado"],
    description: {
      en: "Floor-to-ceiling vertical acoustic louvers crafted in dark Bellota timber, adding sculptural rhythm and shadow relief across living rooms and entertainment panels.",
      es: "Alistonado vertical de piso a techo trabajado en madera Bellota oscura, creando ritmo escultórico y profundidad acústica en salas y muros focales.",
    },
    projects: [
      {
        citySlug: "guepsa",
        workSlug: "mueble-tv-bellota",
        title: {
          en: "Bellota & Capri Media Wall",
          es: "Mueble TV Bellota & Capri",
        },
        cityTitle: "Güepsa",
        category: { en: "Living room joinery", es: "Mobiliario de sala" },
        spaceType: "living",
        year: "2026",
        image: "/images/dekhora/clean-guepsa-planter-detail.jpg",
        usageNote: {
          en: "Full-height slatted timber backdrop framing the television console and floating niche.",
          es: "Muro alistonado vertical de piso a techo tras la consola de entretenimiento y nichos abiertos.",
        },
      },
      {
        citySlug: "bogota",
        workSlug: "sala-rosales",
        title: {
          en: "Rosales Slatted Lounge",
          es: "Sala alistonada Rosales",
        },
        cityTitle: "Bogotá",
        category: { en: "Living room", es: "Sala" },
        spaceType: "living",
        year: "2025",
        image: "/images/dekhora/clean-guepsa-wide.jpg",
        usageNote: {
          en: "Acoustic slat bay dividing open social zones while hiding perimeter lighting channels.",
          es: "División vertical alistonada que delimita el salón social integrando luz indirecta.",
        },
      },
    ],
  },
  {
    id: "capri-arena",
    code: "DK-05",
    name: {
      en: "Matte Capri Sand",
      es: "Capri Arena Mate",
    },
    subtitle: {
      en: "Soft greige solid furniture board",
      es: "Tablero unicolor greige para carpintería mate",
    },
    finishType: {
      en: "Ultra-matte anti-fingerprint board",
      es: "Tablero melamínico Mate antibacterial",
    },
    brand: {
      name: "Pelíkano",
      collection: {
        en: "Matte Solid Collection · Color Capri",
        es: "Colección Unicolor Mate · Color Capri",
      },
      url: "https://www.pelikano.com/",
      distributor: "Madecentro",
      distributorUrl: "https://madecentro.com/",
    },
    toneCategory: "neutral",
    hex: "#D7C6B6",
    edgeHex: "#B5A699",
    roughness: 0.85,
    textureImage: "/images/dekhora/brands/swatch-clean-capri.jpg",
    pairings: ["fresno-natural", "bellota-profunda", "fresno-alistonado"],
    description: {
      en: "Warm greige unicolor furniture panel inspired by quiet Scandinavian cabinetry. Diffuses interior light gently and pairs effortlessly with both light Ash and dark Bellota woods.",
      es: "Tablero de carpintería neutro cálido entre arena y piedra suave que difunde la luz sin reflejos bruscos, diseñado para combinarse con Fresno y Bellota.",
    },
    projects: [
      {
        citySlug: "barbosa",
        workSlug: "cocina-capri-fresno",
        title: {
          en: "Capri & Fresno Kitchen",
          es: "Cocina Capri & Fresno",
        },
        cityTitle: "Barbosa",
        category: { en: "Integral kitchen", es: "Cocina integral" },
        spaceType: "kitchen",
        year: "2026",
        image: "/images/dekhora/clean-barbosa-wide.jpg",
        usageNote: {
          en: "Handleless upper wall cabinets contrasting smoothly above natural Fresno base millwork.",
          es: "Gabinetes superiores lisos en Capri mate sin manijas sobre módulos bajos en Fresno.",
        },
      },
      {
        citySlug: "guepsa",
        workSlug: "mueble-tv-bellota",
        title: {
          en: "Bellota & Capri Media Wall",
          es: "Mueble TV Bellota & Capri",
        },
        cityTitle: "Güepsa",
        category: { en: "Living room joinery", es: "Mobiliario de sala" },
        spaceType: "living",
        year: "2026",
        image: "/images/dekhora/clean-guepsa-planter-detail.jpg",
        usageNote: {
          en: "Lower console top and mitered open display boxes contrasting with roasted Bellota timber.",
          es: "Tapa de consola suspendida y nichos abiertos en contraste con madera Bellota.",
        },
      },
    ],
  },
];
