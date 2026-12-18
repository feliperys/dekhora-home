export interface GalleryBlock {
  type: "image-landscape" | "image-portrait";
  columns: 2 | 3 | 4 | 6;
  src: string;
  alt: string;
  focus?: string;
}

export interface ProjectItem {
  slug: string;
  /** City name displayed as the full-screen section title and card heading */
  cityTitle: string;
  /** Full editorial project title for metadata and structured data */
  fullTitle: string;
  /** Reference composition archetype identifier */
  layoutArchetype: string;
  location: string;
  area: string;
  year: string;
  photographer: string;
  bannerImage: string;
  bannerFocus?: string;
  coverImage: string;
  coverFocus?: string;
  isPlaceholder?: boolean;
  presentation: {
    en: string;
    es: string;
  };
  readMoreParagraphs: {
    en: string[];
    es: string[];
  };
  galleryRows: GalleryBlock[][];
  relatedSlugs: string[];
}

export const HERO_BANNER = {
  image: "/images/dekhora/project-cocina-06.jpg",
  secondaryImage: "/images/dekhora/clean-barbosa-wide.jpg",
  focus: "center 48%",
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "barbosa",
    cityTitle: "Barbosa",
    fullTitle: "Barbosa — Capri & Fresno Culinary Residence",
    layoutArchetype: "fellowmind-goteborg (7-row editorial sequence: 4+2, 2+2+2, 6, 2+4, 2+2+2, 6, 4+2)",
    location: "Barbosa, Santander",
    area: "42 m²",
    year: "2026",
    photographer: "Dekhora Home Studio",
    bannerImage: "/images/dekhora/clean-barbosa-wide.jpg",
    bannerFocus: "52% 48%",
    coverImage: "/images/dekhora/project-cocina-06.jpg",
    coverFocus: "center",
    presentation: {
      en: "Designed for a private residence in Barbosa, Santander, this integral kitchen and social bar brings together matte Capri upper cabinetry, warm Fresno timber grain, and Calacatta Gold sintered stone into a calm, architectural culinary space. Shaped around an L-shaped circulation peninsula with vertical fluted Fresno slatted cladding, the kitchen transitions seamlessly into the adjacent living salon.",
      es: "Diseñada para una residencia privada en Barbosa, Santander, esta cocina integral y barra social combina gabinetes superiores en Capri mate, veta cálida de madera Fresno y piedra sinterizada Calacatta Gold en un espacio culinario sereno y arquitectónico. Articulada en torno a una península en L con revestimiento alistonado vertical, la cocina se integra con fluidez al salón social.",
    },
    readMoreParagraphs: {
      en: [
        "When we began the architectural transformation of the Barbosa residence, the primary ambition was to dissolve the boundary between culinary preparation and everyday social gathering. Continuous recessed warm LED profiles trace the underside of the handleless Capri cabinets, illuminating the warm golden veining of the Calacatta sintered stone backsplash.",
        "Every junction is engineered for longevity and tactile clarity: a five-burner tempered glass cooktop, matte black high-arc pull-down tapware, and an illuminated smoked-glass display vitrine anchor the space.",
        "Below the worktop, finger-pull horizontal shadow gaps in natural Fresno timber create a quiet horizontal rhythm that contrasts with the vertical slatted peninsula facing the dining room.",
        "The result is a warm, durable domestic heart that honors Santander’s light while introducing refined contemporary millwork precision.",
      ],
      es: [
        "Al iniciar la intervención arquitectónica en la residencia de Barbosa, el objetivo principal fue disolver el límite entre la preparación gastronómica y el encuentro familiar. Perfiles LED cálidos empotrados recorren los módulos superiores en Capri sin manijas, destacando la veta dorada del salpicadero en piedra sinterizada.",
        "Cada encuentro constructivo responde a la durabilidad y la pureza visual: cubierta de cinco puestos en vidrio templado, grifería negra mate de arco alto y una vitrina iluminada con perfil de aluminio negro.",
        "Bajo el mesón, los goleadores horizontales en madera Fresno generan un ritmo sereno que dialoga con el alistonado vertical de la barra comedor.",
        "El resultado es un corazón doméstico cálido y atemporal que celebra la precisión del mobiliario arquitectónico hecho a medida.",
      ],
    },
    relatedSlugs: ["guepsa", "tunja", "bogota", "villa-de-leyva"],
    // Matches fellowmind-goteborg exact 7-row sequence: [4+2], [2+2+2], [6], [2+4], [2+2+2], [6], [4+2]
    galleryRows: [
      [
        {
          type: "image-landscape",
          columns: 4,
          src: "/images/dekhora/clean-barbosa-wide.jpg",
          alt: "Barbosa kitchen wide architectural view with Calacatta peninsula",
          focus: "center 50%",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/project-cocina-06.jpg",
          alt: "Barbosa kitchen Fresno drawers and pendant lighting",
          focus: "center",
        },
      ],
      [
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/project-cocina-03.jpg",
          alt: "Five-burner cooktop and sintered stone counter in Barbosa",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/project-cocina-05.jpg",
          alt: "Joinery detail between Calacatta sintered stone and warm wood vitrine",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/swatch-fresno.jpg",
          alt: "Natural Fresno timber grain architectural study",
          focus: "center",
        },
      ],
      [
        {
          type: "image-landscape",
          columns: 6,
          src: "/images/dekhora/clean-barbosa-pendants-wide.jpg",
          alt: "Architectural ceiling beam and warm pendant lighting in Barbosa",
          focus: "center 45%",
        },
      ],
      [
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/swatch-calacatta.jpg",
          alt: "Calacatta Gold sintered stone veining close-up",
          focus: "center",
        },
        {
          type: "image-landscape",
          columns: 4,
          src: "/images/dekhora/clean-barbosa-millwork-wide.jpg",
          alt: "Continuous Fresno base cabinetry and shadow-gap finger pulls",
          focus: "center 50%",
        },
      ],
      [
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/project-cocina-05.jpg",
          alt: "Illuminated vitrine joinery and warm LED linear light",
          focus: "left center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/project-cocina-06.jpg",
          alt: "L-shaped peninsula transition to living room",
          focus: "right center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/project-cocina-03.jpg",
          alt: "Matte black high-arc faucet and undermount sink",
          focus: "left top",
        },
      ],
      [
        {
          type: "image-landscape",
          columns: 6,
          src: "/images/dekhora/clean-barbosa-vitrine-wide.jpg",
          alt: "Full-width detail of golden mineral veining and vertical timber slats",
          focus: "center",
        },
      ],
      [
        {
          type: "image-landscape",
          columns: 4,
          src: "/images/dekhora/clean-barbosa-cooktop-low.jpg",
          alt: "Low-angle perspective of mitered sintered stone counter and Fresno doors",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/project-cocina-06.jpg",
          alt: "Barbosa culinary residence evening illumination",
          focus: "center 30%",
        },
      ],
    ],
  },
  {
    slug: "guepsa",
    cityTitle: "Güepsa",
    fullTitle: "Güepsa — Bellota & Capri Architectural Media Wall",
    layoutArchetype: "car-info (6-row editorial sequence: 4+2, 4+2, 2+2+2, 6, 3+3, 2+2+2)",
    location: "Güepsa, Santander",
    area: "36 m²",
    year: "2026",
    photographer: "Dekhora Home Studio",
    bannerImage: "/images/dekhora/clean-guepsa-wide.jpg",
    bannerFocus: "center 50%",
    coverImage: "/images/dekhora/ig-DeiF4MasTwc.jpg",
    coverFocus: "center",
    presentation: {
      en: "In Güepsa, Santander, a 3.05 m × 2.40 m bespoke architectural media wall transforms the main living salon through rhythmic Bellota timber slats, backlit marble-veined slab paneling, and floating Capri credenza volumes. Conceived as a sculptural focal plane rather than conventional cabinetry, the composition balances mineral drama with warm timber craft.",
      es: "En Güepsa, Santander, un centro de entretenimiento arquitectónico a medida de 3.05 m × 2.40 m transforma el salón principal mediante listones rítmicos en madera Bellota, panel marmolizado retroiluminado y volúmenes suspendidos en Capri. Concebido como un plano escultórico, el diseño equilibra carácter mineral y calidez artesanal.",
    },
    readMoreParagraphs: {
      en: [
        "The architectural elevation is structured around an asymmetric equilibrium: on the left, a floor-to-ceiling smoked-glass vitrine in black anodized aluminum rises alongside open floating shelves; on the right, deep-relief Bellota timber louvers wrap from the ceiling plane down to the low credenza.",
        "Indirect perimeter warm LED lighting softens the transition between the high-gloss veined centerpiece and the slatted timber backdrop, creating an inviting evening atmosphere while concealing all wiring and technical infrastructure.",
        "Floating lower modules combine matte Capri tops with Bellota drawer fronts and an open central niche finished in warm timber.",
      ],
      es: [
        "La elevación arquitectónica se estructura a partir de un equilibrio asimétrico: a la izquierda, una torre vitrina de piso a techo en vidrio ahumado y perfilería negra acompaña repisas flotantes; a la derecha, el alistonado profundo en madera Bellota desciende desde el cielo raso hasta el mueble bajo.",
        "La iluminación indirecta cálida perimetral suaviza la transición entre superficies, creando una atmósfera envolvente mientras oculta toda la canalización técnica.",
        "Los módulos inferiores suspendidos combinan sobres en Capri mate con frentes en Bellota y un nicho central abierto.",
      ],
    },
    relatedSlugs: ["tunja", "bogota", "villa-de-leyva", "barbosa"],
    // Matches car-info exact 6-row sequence: [4+2], [4+2], [2+2+2], [6], [3+3], [2+2+2]
    galleryRows: [
      [
        {
          type: "image-landscape",
          columns: 4,
          src: "/images/dekhora/clean-guepsa-wide.jpg",
          alt: "Güepsa architectural media wall full elevation",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/ig-DeiF4MasTwc.jpg",
          alt: "Güepsa media console detail with warm perimeter lighting",
          focus: "center",
        },
      ],
      [
        {
          type: "image-landscape",
          columns: 4,
          src: "/images/dekhora/clean-guepsa-slab-perspective.jpg",
          alt: "Perspective view of veined slab panel and smoked glass vitrine in Güepsa",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/ig-DekYkZgsrdr.jpg",
          alt: "Vertical Bellota timber slat and backlit panel edge in Güepsa",
          focus: "center",
        },
      ],
      [
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/clean-guepsa-planter-detail.jpg",
          alt: "Terracotta vessel and warm LED glow on Bellota console",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/swatch-bellota.jpg",
          alt: "Deep roasted Bellota wood grain texture",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/ig-DeiF4MasTwc.jpg",
          alt: "Organic marble veining and slatted timber header",
          focus: "top center",
        },
      ],
      [
        {
          type: "image-landscape",
          columns: 6,
          src: "/images/dekhora/clean-guepsa-wide.jpg",
          alt: "Wide architectural panorama of the Güepsa living room wall",
          focus: "center 35%",
        },
      ],
      [
        {
          type: "image-landscape",
          columns: 3,
          src: "/images/dekhora/clean-guepsa-slab-perspective.jpg",
          alt: "Left vitrine tower and floating shelves joinery",
          focus: "left center",
        },
        {
          type: "image-landscape",
          columns: 3,
          src: "/images/dekhora/clean-guepsa-planter-detail.jpg",
          alt: "Precision mitered junction between Capri and Bellota",
          focus: "center",
        },
      ],
      [
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/ig-DekYkZgsrdr.jpg",
          alt: "Linear warm LED channel along vertical slats",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/clean-guepsa-planter-detail.jpg",
          alt: "Open timber niche and floating drawer module",
          focus: "bottom center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/swatch-capri.jpg",
          alt: "Matte Capri surface study",
          focus: "center",
        },
      ],
    ],
  },
  {
    slug: "tunja",
    cityTitle: "Tunja",
    fullTitle: "Tunja — Black Marquina Sintered Stone & Fresno Kitchen",
    layoutArchetype: "stretch-care (4-row editorial sequence: 4+2, 2+2+2, 6, 2+2+2)",
    location: "Tunja, Boyacá",
    area: "28 m²",
    year: "2026",
    photographer: "Dekhora Home Studio",
    bannerImage: "/images/dekhora/clean-tunja-wide.jpg",
    bannerFocus: "center 45%",
    coverImage: "/images/dekhora/ig-DexiUGUsawz.jpg",
    coverFocus: "center",
    presentation: {
      en: "Set in the crisp Andean light of Tunja, Boyacá, this kitchen renovation pairs honed Black Marquina sintered stone countertops with natural Fresno base millwork and reflective smoked-anthracite upper cabinetry. Responding to the cool mountain daylight entering from the side casement window, the design anchors the workspace with tactile mineral contrast.",
      es: "Bajo la luz andina de Tunja, Boyacá, esta adecuación de cocina combina mesones en piedra sinterizada negra tipo Marquina con carpintería inferior en Fresno natural y módulos superiores en antracita reflectivo. En diálogo con la luz de montaña del ventanal lateral, el diseño ancla el espacio mediante un sobrio contraste mineral.",
    },
    readMoreParagraphs: {
      en: [
        "A continuous dark sintered stone worktop featuring crisp white mineral veining and an integrated high-back splash lip runs the full length of the wet and cooking zones, offering zero-porosity resistance to heat and daily wear.",
        "Warm linear task lighting recessed beneath the upper cabinets washes across the textured stoneware wall tiles and stainless undermount sink, uniting technical performance with domestic warmth.",
      ],
      es: [
        "Un mesón continuo en piedra sinterizada negra con veta blanca definida y salpicadero integrado recorre toda la zona húmeda y de cocción, garantizando nula porosidad y máxima resistencia térmica.",
        "La iluminación lineal cálida empotrada bajo los muebles superiores baña la textura cerámica del muro y el lavaplatos submontado en acero inoxidable.",
      ],
    },
    relatedSlugs: ["bogota", "villa-de-leyva", "barbosa", "guepsa"],
    // Matches stretch-care exact 4-row sequence: [4+2], [2+2+2], [6], [2+2+2]
    galleryRows: [
      [
        {
          type: "image-landscape",
          columns: 4,
          src: "/images/dekhora/clean-tunja-wide.jpg",
          alt: "Tunja kitchen renovation wide view with anthracite upper cabinets",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/ig-DexiUGUsawz.jpg",
          alt: "Tunja kitchen chrome faucet and Andean daylight perspective",
          focus: "center",
        },
      ],
      [
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/ig-DexiT_QMwQL.jpg",
          alt: "Tunja four-burner gas cooktop and warm task lighting",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/ig-DexiUGis8ju.jpg",
          alt: "Macro detail of white mineral veining in black Marquina sintered stone",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/ig-DexiUCjMEtC.jpg",
          alt: "Tunja black extractor hood and reflective upper cabinetry",
          focus: "center",
        },
      ],
      [
        {
          type: "image-landscape",
          columns: 6,
          src: "/images/dekhora/clean-tunja-led-wide.jpg",
          alt: "Architectural close-up of recessed warm LED linear lighting beneath anthracite cabinet",
          focus: "center",
        },
      ],
      [
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/clean-tunja-sink-portrait.jpg",
          alt: "Undermount stainless sink and honed black sintered stone worktop",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/swatch-marquina.jpg",
          alt: "Black Marquina sintered stone surface study",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/ig-DexiUGUsawz.jpg",
          alt: "Natural light reflection across the Tunja worktop",
          focus: "bottom center",
        },
      ],
    ],
  },
  {
    slug: "bogota",
    cityTitle: "Bogotá",
    fullTitle: "Bogotá — Rosales Timber & Slatted Lounge Architecture",
    layoutArchetype: "fellowmind-malmo (5-row editorial sequence: 2+4, 3+3, 6, 4+2, 2+2+2)",
    location: "Bogotá, Cundinamarca",
    area: "94 m²",
    year: "2025",
    photographer: "Dekhora Home Studio",
    bannerImage: "/images/dekhora/ig-DekYkZgsrdr.jpg",
    bannerFocus: "center 50%",
    coverImage: "/images/dekhora/ig-DekYkZgsrdr.jpg",
    coverFocus: "center",
    presentation: {
      en: "In Bogotá’s Rosales district, bespoke vertical Bellota acoustic timber paneling and backlit stone surfaces bring tactile warmth and architectural rhythm to a high-altitude residence. Crafted in our workshop and installed with millimeter precision, the timber slat partitions frame views across the main salon.",
      es: "En el barrio Rosales de Bogotá, paneles acústicos verticales en madera Bellota y superficies pétreas retroiluminadas aportan calidez táctil y ritmo arquitectónico a una residencia de altura.",
    },
    readMoreParagraphs: {
      en: [
        "Designed to temper the cool Andean light of Bogotá, the interior architecture pairs deep roasted Bellota oak tones with soft alabaster walls and warm 2700K indirect LED grazing.",
        "Concealed storage compartments and integrated media routing keep the living area serene and uncluttered.",
      ],
      es: [
        "Concebida para matizar la luz fría de la sabana de Bogotá, la arquitectura interior equilibra tonos profundos de madera Bellota con muros en alabastro cálido e iluminación indirecta de 2700K.",
        "Compartimentos ocultos y canalización integrada preservan la serenidad visual del salón.",
      ],
    },
    relatedSlugs: ["villa-de-leyva", "barbosa", "guepsa", "tunja"],
    // Unique 5-row composition: [2+4], [3+3], [6], [4+2], [2+2+2]
    galleryRows: [
      [
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/ig-DekYkZgsrdr.jpg",
          alt: "Bogotá vertical timber slat joinery and warm LED line",
          focus: "center",
        },
        {
          type: "image-landscape",
          columns: 4,
          src: "/images/dekhora/clean-guepsa-slab-perspective.jpg",
          alt: "Bogotá salon marble-veined feature plane and vitrine",
          focus: "center",
        },
      ],
      [
        {
          type: "image-portrait",
          columns: 3,
          src: "/images/dekhora/ig-DeiF4MasTwc.jpg",
          alt: "Bogotá custom console and backlit stone panel",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 3,
          src: "/images/dekhora/clean-guepsa-planter-detail.jpg",
          alt: "Warm indirect lighting across Bellota timber credenza",
          focus: "center",
        },
      ],
      [
        {
          type: "image-landscape",
          columns: 6,
          src: "/images/dekhora/clean-guepsa-wide.jpg",
          alt: "Full elevation of the Bogotá acoustic timber and stone wall",
          focus: "center",
        },
      ],
      [
        {
          type: "image-landscape",
          columns: 4,
          src: "/images/dekhora/clean-barbosa-vitrine-wide.jpg",
          alt: "Smoked glass vitrine and warm timber slatted cladding",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/swatch-bellota.jpg",
          alt: "Bellota timber finish sample",
          focus: "center",
        },
      ],
      [
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/ig-DekYkZgsrdr.jpg",
          alt: "Vertical louver rhythm detail",
          focus: "bottom center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/swatch-capri.jpg",
          alt: "Alabaster and Capri neutral tone study",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/ig-DeiF4MasTwc.jpg",
          alt: "Evening ambience in the Bogotá residence",
          focus: "bottom center",
        },
      ],
    ],
  },
  {
    slug: "villa-de-leyva",
    cityTitle: "Villa de Leyva",
    fullTitle: "Villa de Leyva — Monolithic Stone & Warm Oak Pavilion",
    layoutArchetype: "fellowmind-jonkoping (4-row editorial sequence: 3+3, 6, 2+4, 2+2+2)",
    location: "Villa de Leyva, Boyacá",
    area: "110 m²",
    year: "2025",
    photographer: "Dekhora Home Studio",
    bannerImage: "/images/dekhora/ig-DexiT_QMwQL.jpg",
    bannerFocus: "center 58%",
    coverImage: "/images/dekhora/ig-DexiT_QMwQL.jpg",
    coverFocus: "center",
    presentation: {
      en: "A serene country pavilion in Villa de Leyva where earthy stoneware, black Marquina sintered slabs, and warm architectural lighting honor the surrounding Boyacá landscape. Drawing inspiration from the region's terracotta and limestone heritage, the interior contrasts raw mineral textures with sleek matte black metalwork.",
      es: "Un sereno pabellón campestre en Villa de Leyva donde gres terroso, placas de piedra sinterizada negra Marquina e iluminación arquitectónica cálida dialogan con el paisaje de Boyacá.",
    },
    readMoreParagraphs: {
      en: [
        "Low-glare warm linear lighting washes the earthen wall surfaces after dusk, turning the kitchen and dining pavilion into an intimate sanctuary.",
        "Honed black sintered stone counters provide a durable, maintenance-free surface that grounds the airy architectural volume.",
      ],
      es: [
        "La iluminación lineal cálida antideslumbrante baña los muros terrosos al caer la tarde, convirtiendo el pabellón en un refugio íntimo.",
        "Los mesones en piedra sinterizada negra ofrecen una superficie perdurable que ancla la arquitectura interior.",
      ],
    },
    relatedSlugs: ["barbosa", "guepsa", "tunja", "bogota"],
    // Unique 4-row composition: [3+3], [6], [2+4], [2+2+2]
    galleryRows: [
      [
        {
          type: "image-portrait",
          columns: 3,
          src: "/images/dekhora/ig-DexiT_QMwQL.jpg",
          alt: "Villa de Leyva warm stone and black countertop detail",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 3,
          src: "/images/dekhora/ig-DexiUGis8ju.jpg",
          alt: "Villa de Leyva Marquina stone mineral vein detail",
          focus: "center",
        },
      ],
      [
        {
          type: "image-landscape",
          columns: 6,
          src: "/images/dekhora/clean-tunja-wide.jpg",
          alt: "Wide view of Villa de Leyva dark sintered stone and timber pavilion",
          focus: "center",
        },
      ],
      [
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/clean-tunja-sink-portrait.jpg",
          alt: "High-arc tapware and black sintered stone basin",
          focus: "center",
        },
        {
          type: "image-landscape",
          columns: 4,
          src: "/images/dekhora/clean-tunja-led-wide.jpg",
          alt: "Warm grazing light across earthen wall tiles",
          focus: "center",
        },
      ],
      [
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/ig-DexiUCjMEtC.jpg",
          alt: "Anthracite upper volume and integrated extractor",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/swatch-marquina.jpg",
          alt: "Black Marquina mineral study",
          focus: "center",
        },
        {
          type: "image-portrait",
          columns: 2,
          src: "/images/dekhora/ig-DexiUGUsawz.jpg",
          alt: "Daylight across the Villa de Leyva counter",
          focus: "center",
        },
      ],
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectItem;
  next: ProjectItem;
  related: ProjectItem[];
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const current = PROJECTS[index] || PROJECTS[0];
  const prevIndex = (index - 1 + PROJECTS.length) % PROJECTS.length;
  const nextIndex = (index + 1) % PROJECTS.length;

  const related = current.relatedSlugs
    .map((s) => getProjectBySlug(s))
    .filter((p): p is ProjectItem => Boolean(p));

  return {
    prev: PROJECTS[prevIndex],
    next: PROJECTS[nextIndex],
    related,
  };
}
