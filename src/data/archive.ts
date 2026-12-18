import { Locale } from "@/data/translations";

export interface ArchiveItem {
  id: string;
  number: string;
  soldOut?: boolean;
  images: string[];
  object: Record<Locale, string>;
  quantity: string;
  condition: Record<Locale, string>;
  price: Record<Locale, string>;
}

export const archivePresentation: Record<Locale, string> = {
  en: "Selected architectural furniture, custom Fresno and Bellota millwork, lighting, and objects from past Dekhora Home projects — curated and ready for their next space.",
  es: "Mobiliario arquitectónico seleccionado, carpintería a medida en Fresno y Bellota, iluminación y objetos de proyectos anteriores de Dekhora Home — curados y listos para su próximo espacio.",
};

export const archiveContact: Record<
  Locale,
  {
    prefix: string;
    email: string;
    suffix: string;
    phone: string;
    noteLine2: string;
  }
> = {
  en: {
    prefix: "For enquiries, please contact us at ",
    email: "info@dekhorahome.co",
    suffix: " or ",
    phone: "+57 300 734 6508",
    noteLine2:
      "All prices are listed in SEK and include VAT. Prices are listed per item.",
  },
  es: {
    prefix: "Para consultas, contáctanos en ",
    email: "info@dekhorahome.co",
    suffix: " o al ",
    phone: "+57 300 734 6508",
    noteLine2:
      "Todos los precios incluyen impuestos. Los precios se indican por unidad.",
  },
};

export const archiveItems: ArchiveItem[] = [
  {
    id: "archive-025",
    number: "025",
    soldOut: false,
    images: [
      "/images/dekhora/barbosa-closet/closet-01.jpg",
      "/images/dekhora/barbosa-closet/closet-02.jpg",
      "/images/dekhora/barbosa-closet/closet-03.jpg",
      "/images/dekhora/barbosa-closet/closet-04.jpg",
      "/images/dekhora/barbosa-closet/closet-05.jpg",
      "/images/dekhora/barbosa-closet/closet-06.jpg",
      "/images/dekhora/barbosa-closet/closet-07.jpg",
      "/images/dekhora/barbosa-closet/closet-08.jpg",
    ],
    object: {
      en: "Floor-to-Ceiling Wardrobe & Closet in European Ash",
      es: "Sistema de closet de piso a techo en Fresno Europeo",
    },
    quantity: "1",
    condition: {
      en: "Mint condition",
      es: "Estado impecable",
    },
    price: {
      en: "16 500 SEK / pc",
      es: "16 500 SEK / ud",
    },
  },
  {
    id: "archive-024",
    number: "024",
    soldOut: true,
    images: [
      "/images/dekhora/project-cocina-06.jpg",
      "/images/dekhora/clean-barbosa-vitrine-wide.jpg",
      "/images/dekhora/swatch-capri.jpg",
    ],
    object: {
      en: "Fluted Fresno & Calacatta Peninsula Module",
      es: "Módulo de península alistonado en Fresno y Calacatta",
    },
    quantity: "1",
    condition: {
      en: "Mint condition",
      es: "Estado impecable",
    },
    price: {
      en: "6 800 SEK / pc",
      es: "6 800 SEK / ud",
    },
  },
  {
    id: "archive-023",
    number: "023",
    soldOut: false,
    images: [
      "/images/dekhora/clean-barbosa-pendants-wide.jpg",
      "/images/dekhora/project-cocina-05.jpg",
    ],
    object: {
      en: "Woven Natural Rattan Pendant Pair",
      es: "Par de lámparas colgantes en ratán natural",
    },
    quantity: "2",
    condition: {
      en: "Very good condition",
      es: "Muy buen estado",
    },
    price: {
      en: "4 200 SEK / pc",
      es: "4 200 SEK / ud",
    },
  },
  {
    id: "archive-022",
    number: "022",
    soldOut: false,
    images: [
      "/images/dekhora/clean-barbosa-vitrine-wide.jpg",
      "/images/dekhora/project-cocina-04.jpg",
    ],
    object: {
      en: "Smoked Glass & Black Aluminum Vitrine",
      es: "Vitrina en vidrio ahumado y aluminio negro",
    },
    quantity: "4",
    condition: {
      en: "Mint condition",
      es: "Estado impecable",
    },
    price: {
      en: "3 400 SEK / pc",
      es: "3 400 SEK / ud",
    },
  },
  {
    id: "archive-021",
    number: "021",
    soldOut: false,
    images: [
      "/images/dekhora/clean-guepsa-wide.jpg",
      "/images/dekhora/clean-guepsa-slab-perspective.jpg",
      "/images/dekhora/swatch-marquina.jpg",
    ],
    object: {
      en: "Nero Marquina & Bellota Waterfall Island",
      es: "Isla en cascada Nero Marquina y Bellota",
    },
    quantity: "1",
    condition: {
      en: "Mint condition",
      es: "Estado impecable",
    },
    price: {
      en: "14 500 SEK / pc",
      es: "14 500 SEK / ud",
    },
  },
  {
    id: "archive-020",
    number: "020",
    soldOut: true,
    images: [
      "/images/dekhora/clean-guepsa-planter-detail.jpg",
      "/images/dekhora/swatch-bellota.jpg",
    ],
    object: {
      en: "Suspended Matte Black Botanical Rack",
      es: "Estructura botánica suspendida en acero negro mate",
    },
    quantity: "6",
    condition: {
      en: "Very good condition",
      es: "Muy buen estado",
    },
    price: {
      en: "2 900 SEK / pc",
      es: "2 900 SEK / ud",
    },
  },
  {
    id: "archive-019",
    number: "019",
    soldOut: false,
    images: [
      "/images/dekhora/clean-tunja-wide.jpg",
      "/images/dekhora/clean-tunja-led-wide.jpg",
      "/images/dekhora/clean-tunja-sink-portrait.jpg",
    ],
    object: {
      en: "Bellota Slatted Partition & Pantry Tower",
      es: "División alistonada y torre de despensa en Bellota",
    },
    quantity: "1",
    condition: {
      en: "Very good condition",
      es: "Muy buen estado",
    },
    price: {
      en: "18 000 SEK / pc",
      es: "18 000 SEK / ud",
    },
  },
  {
    id: "archive-018",
    number: "018",
    soldOut: false,
    images: [
      "/images/dekhora/clean-barbosa-millwork-wide.jpg",
      "/images/dekhora/swatch-fresno.jpg",
    ],
    object: {
      en: "Handleless Fresno Base Drawer Module 90",
      es: "Módulo inferior sin manijas en Fresno 90",
    },
    quantity: "3",
    condition: {
      en: "Mint condition",
      es: "Estado impecable",
    },
    price: {
      en: "2 100 SEK / pc",
      es: "2 100 SEK / ud",
    },
  },
  {
    id: "archive-017",
    number: "017",
    soldOut: false,
    images: [
      "/images/dekhora/swatch-calacatta.jpg",
      "/images/dekhora/clean-barbosa-cooktop-low.jpg",
    ],
    object: {
      en: "Calacatta Gold Sintered Stone Plinth",
      es: "Pedestal en piedra sinterizada Calacatta Gold",
    },
    quantity: "2",
    condition: {
      en: "Mint condition",
      es: "Estado impecable",
    },
    price: {
      en: "5 200 SEK / pc",
      es: "5 200 SEK / ud",
    },
  },
  {
    id: "archive-016",
    number: "016",
    soldOut: true,
    images: [
      "/images/dekhora/clean-guepsa-slab-perspective.jpg",
      "/images/dekhora/clean-tunja-sink-portrait.jpg",
    ],
    object: {
      en: "High-Arc Matte Black Culinary Mixer",
      es: "Grifería monocontrol de arco alto en negro mate",
    },
    quantity: "8",
    condition: {
      en: "Good condition",
      es: "Buen estado",
    },
    price: {
      en: "3 100 SEK / pc",
      es: "3 100 SEK / ud",
    },
  },
  {
    id: "archive-015",
    number: "015",
    soldOut: false,
    images: [
      "/images/dekhora/clean-barbosa-cooktop-low.jpg",
      "/images/dekhora/clean-tunja-led-wide.jpg",
    ],
    object: {
      en: "Architectural Capri Wall Credenza 180",
      es: "Credenza mural arquitectónica en Capri 180",
    },
    quantity: "1",
    condition: {
      en: "Very good condition",
      es: "Muy buen estado",
    },
    price: {
      en: "11 400 SEK / pc",
      es: "11 400 SEK / ud",
    },
  },
  {
    id: "archive-014",
    number: "014",
    soldOut: false,
    images: [
      "/images/dekhora/clean-tunja-sink-portrait.jpg",
      "/images/dekhora/swatch-bellota.jpg",
    ],
    object: {
      en: "Undermount Satin Stainless Culinary Basin",
      es: "Pozuelo submontado en acero inoxidable satinado",
    },
    quantity: "2",
    condition: {
      en: "Mint condition",
      es: "Estado impecable",
    },
    price: {
      en: "1 950 SEK / pc",
      es: "1 950 SEK / ud",
    },
  },
  {
    id: "archive-013",
    number: "013",
    soldOut: false,
    images: [
      "/images/dekhora/clean-barbosa-wide.jpg",
      "/images/dekhora/swatch-fresno.jpg",
    ],
    object: {
      en: "Custom Ribbed Fresno Bar Console",
      es: "Consola de barra alistonada en Fresno a medida",
    },
    quantity: "2",
    condition: {
      en: "Mint condition",
      es: "Estado impecable",
    },
    price: {
      en: "4 800 SEK / pc",
      es: "4 800 SEK / ud",
    },
  },
];
