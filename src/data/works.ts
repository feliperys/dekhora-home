import { PROJECTS, ProjectItem, GalleryBlock } from "@/data/projects";

type Localized<T> = { en: T; es: T };

/**
 * A single project ("work") completed inside a city.
 * Any optional field left undefined inherits from the parent city entry in PROJECTS,
 * so a city can start with one work and grow by appending more entries below.
 */
export interface CityWorkInput {
  slug: string;
  title: Localized<string>;
  category: Localized<string>;
  material?: Localized<string>;
  location?: string;
  area?: string;
  year?: string;
  photographer?: string;
  coverImage?: string;
  coverFocus?: string;
  bannerImage?: string;
  bannerFocus?: string;
  presentation?: Localized<string>;
  readMoreParagraphs?: Localized<string[]>;
  galleryRows?: GalleryBlock[][];
}

export interface CityWork {
  slug: string;
  citySlug: string;
  cityTitle: string;
  title: Localized<string>;
  category: Localized<string>;
  material?: Localized<string>;
  location: string;
  area: string;
  year: string;
  photographer: string;
  coverImage: string;
  coverFocus: string;
  bannerImage: string;
  bannerFocus: string;
  presentation: Localized<string>;
  readMoreParagraphs: Localized<string[]>;
  galleryRows: GalleryBlock[][];
}

/** Works per city slug. Add new objects to a city's array to extend its grid. */
export const CITY_WORKS: Record<string, CityWorkInput[]> = {
  barbosa: [
    {
      slug: "cocina-capri-fresno",
      title: { en: "Capri & Fresno Kitchen", es: "Cocina Capri & Fresno" },
      category: { en: "Integral kitchen", es: "Cocina integral" },
    },
    {
      slug: "closet-fresno-europeo",
      title: { en: "European Ash Closet", es: "Closet Fresno Europeo" },
      category: { en: "Closet & wardrobe", es: "Closet" },
      material: { en: "European Ash (Fresno Europeo)", es: "Fresno Europeo" },
      year: "2026",
      area: "",
      coverImage: "/images/dekhora/barbosa-closet/closet-01.jpg",
      coverFocus: "center 45%",
      bannerImage: "/images/dekhora/barbosa-closet/closet-02.jpg",
      bannerFocus: "center 55%",
      presentation: {
        en: "A floor-to-ceiling closet system for a private residence in Barbosa, Santander, fully clad in European Ash. Seamless handleless doors form a calm timber wall that, once opened, reveals a precise interior of hanging rails, adjustable shelving, drawer banks and pull-out shoe trays.",
        es: "Un sistema de closet de piso a techo para una residencia privada en Barbosa, Santander, revestido por completo en Fresno Europeo. Las puertas lisas sin manijas conforman un muro de madera sereno que, al abrirse, revela un interior preciso con barras de colgado, entrepaños ajustables, cajoneras y zapateros extraíbles.",
      },
      readMoreParagraphs: {
        en: [
          "The European Ash grain runs continuously across every door, so the closed volume reads as a single architectural plane rather than a piece of furniture.",
          "Inside, white melamine carcasses brighten the storage while the drawer fronts and shoe trays return to the warm Ash finish. A complementary vanity niche with vertical slatted cladding and open shelving extends the same material language into the bedroom.",
        ],
        es: [
          "La veta del Fresno Europeo corre de forma continua por todas las puertas, de modo que el volumen cerrado se lee como un solo plano arquitectónico y no como un mueble.",
          "En el interior, los cuerpos en melamina blanca iluminan el almacenamiento, mientras los frentes de cajón y los zapateros retoman el acabado cálido en Fresno. Un nicho complementario con alistonado vertical y repisas abiertas extiende el mismo lenguaje material a la habitación.",
        ],
      },
      galleryRows: [
        [
          { type: "image-portrait", columns: 3, src: "/images/dekhora/barbosa-closet/closet-01.jpg", alt: "Closed European Ash closet wall with handleless doors in Barbosa", focus: "center 45%" },
          { type: "image-portrait", columns: 3, src: "/images/dekhora/barbosa-closet/closet-02.jpg", alt: "Open closet revealing hanging rails, shelves and drawer banks", focus: "center 55%" },
        ],
        [
          { type: "image-portrait", columns: 2, src: "/images/dekhora/barbosa-closet/closet-03.jpg", alt: "Slatted European Ash niche with three-drawer base", focus: "center" },
          { type: "image-portrait", columns: 2, src: "/images/dekhora/barbosa-closet/closet-04.jpg", alt: "Vertical slat detail with open corner shelving", focus: "center" },
          { type: "image-portrait", columns: 2, src: "/images/dekhora/barbosa-closet/closet-05.jpg", alt: "Floor-to-ceiling Fresno closet beside the bedroom window", focus: "center" },
        ],
        [
          { type: "image-portrait", columns: 2, src: "/images/dekhora/barbosa-closet/closet-06.jpg", alt: "Closet doors opening onto shelving and shoe trays", focus: "center" },
          { type: "image-portrait", columns: 2, src: "/images/dekhora/barbosa-closet/closet-07.jpg", alt: "Interior module with hanging rail, drawers and pull-out trays", focus: "center 60%" },
          { type: "image-portrait", columns: 2, src: "/images/dekhora/barbosa-closet/closet-08.jpg", alt: "Second closet module in European Ash next to the bathroom", focus: "center 60%" },
        ],
      ],
    },
  ],
  guepsa: [
    {
      slug: "mueble-tv-bellota",
      title: { en: "Bellota & Capri Media Wall", es: "Mueble TV Bellota & Capri" },
      category: { en: "Living room joinery", es: "Mobiliario de sala" },
    },
  ],
  tunja: [
    {
      slug: "cocina-marquina-fresno",
      title: { en: "Marquina & Fresno Kitchen", es: "Cocina Marquina & Fresno" },
      category: { en: "Integral kitchen", es: "Cocina integral" },
    },
  ],
  bogota: [
    {
      slug: "sala-rosales",
      title: { en: "Rosales Slatted Lounge", es: "Sala alistonada Rosales" },
      category: { en: "Living room", es: "Sala" },
    },
  ],
  "villa-de-leyva": [
    {
      slug: "pabellon-piedra-roble",
      title: { en: "Stone & Oak Pavilion", es: "Pabellón Piedra & Roble" },
      category: { en: "Residence", es: "Residencia" },
    },
  ],
};

function resolveWork(city: ProjectItem, input: CityWorkInput): CityWork {
  return {
    slug: input.slug,
    citySlug: city.slug,
    cityTitle: city.cityTitle,
    title: input.title,
    category: input.category,
    material: input.material,
    location: input.location ?? city.location,
    area: input.area ?? city.area,
    year: input.year ?? city.year,
    photographer: input.photographer ?? city.photographer,
    coverImage: input.coverImage ?? city.coverImage,
    coverFocus: input.coverFocus ?? city.coverFocus ?? "center",
    bannerImage: input.bannerImage ?? city.bannerImage,
    bannerFocus: input.bannerFocus ?? city.bannerFocus ?? "center",
    presentation: input.presentation ?? city.presentation,
    readMoreParagraphs: input.readMoreParagraphs ?? city.readMoreParagraphs,
    galleryRows: input.galleryRows ?? city.galleryRows,
  };
}

export function getCityWorks(citySlug: string): CityWork[] {
  const city = PROJECTS.find((p) => p.slug === citySlug);
  if (!city) return [];
  return (CITY_WORKS[citySlug] ?? []).map((w) => resolveWork(city, w));
}

/** All works across every city, in homepage city order. */
export function getAllWorks(): CityWork[] {
  return PROJECTS.flatMap((city) => getCityWorks(city.slug));
}

export function getWork(citySlug: string, workSlug: string): CityWork | undefined {
  return getCityWorks(citySlug).find((w) => w.slug === workSlug);
}

/** Previous / next work across all cities (wraps around). */
export function getAdjacentWorks(citySlug: string, workSlug: string) {
  const all = getAllWorks();
  const idx = all.findIndex((w) => w.citySlug === citySlug && w.slug === workSlug);
  const prev = all[(idx - 1 + all.length) % all.length];
  const next = all[(idx + 1) % all.length];
  return { prev, next };
}

export function workHref(lang: string, work: Pick<CityWork, "citySlug" | "slug">) {
  return `/${lang}/projects/${work.citySlug}/${work.slug}`;
}

