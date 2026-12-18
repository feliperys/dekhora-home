import { Locale } from "@/data/translations";

export interface TeamMember {
  name: string;
  role: Record<Locale, string>;
  image: string;
}

export interface ProcessStep {
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  image: string;
}

export interface OfficeData {
  sectionTitles: Record<
    Locale,
    {
      presentation: string;
      team: string;
      services: string;
      process: string;
      contact: string;
    }
  >;
  presentationHeadline: Record<Locale, string>;
  bannerImage: string;
  presentationParagraphs: Record<Locale, string[]>;
  team: TeamMember[];
  services: Record<Locale, string[]>;
  process: ProcessStep[];
}

export const officeData: OfficeData = {
  sectionTitles: {
    en: {
      presentation: "Presentation",
      team: "Team",
      services: "Services",
      process: "Process",
      contact: "Contact",
    },
    es: {
      presentation: "Presentación",
      team: "Equipo",
      services: "Servicios",
      process: "Proceso",
      contact: "Contacto",
    },
  },
  presentationHeadline: {
    en: "We create environments where people, culture and architectural craft align.",
    es: "Creamos entornos donde las personas, la cultura y el oficio arquitectónico se alinean.",
  },
  bannerImage: "/images/dekhora/clean-barbosa-wide.jpg",
  presentationParagraphs: {
    en: [
      "Interior architecture is more than what meets the eye. It is the feeling you get when you step into a room, how architecture supports everyday rituals, and how a space can reflect both identity and direction. At Dekhora Home, we work closely with our clients across Colombia to create environments that feel warm, functional, and enduring.",
      "With roots in Santander and Boyacá and projects spanning Barbosa, Güepsa, Tunja, Bogotá, and Villa de Leyva, we combine Scandinavian spatial restraint with noble local materials — solid Fresno, Bellota timber, Calacatta sintered stone, and bespoke metalwork. Our team guides the entire journey from concept to in-house millwork fabrication and final installation.",
    ],
    es: [
      "La arquitectura de interiores va más allá de lo que se ve a primera vista. Es la sensación al entrar en un espacio, cómo la arquitectura acompaña los rituales cotidianos y cómo un lugar refleja identidad y propósito. En Dekhora Home trabajamos en estrecha colaboración con nuestros clientes en toda Colombia para crear entornos cálidos, funcionales y duraderos.",
      "Con raíces en Santander y Boyacá y proyectos en Barbosa, Güepsa, Tunja, Bogotá y Villa de Leyva, unimos la sobriedad espacial escandinava con materiales nobles — madera Fresno, Bellota, piedra sinterizada Calacatta y carpintería metálica a medida.",
    ],
  },
  team: [
    {
      name: "Andrés Díaz",
      role: {
        en: "Creative Director & Partner",
        es: "Director Creativo y Socio",
      },
      image: "/images/dekhora/project-cocina-06.jpg",
    },
    {
      name: "Camila Vargas",
      role: {
        en: "Managing Director & Partner",
        es: "Directora General y Socia",
      },
      image: "/images/dekhora/clean-barbosa-vitrine-wide.jpg",
    },
    {
      name: "Mateo Castellanos",
      role: {
        en: "Interior Architect",
        es: "Arquitecto de Interiores",
      },
      image: "/images/dekhora/clean-guepsa-wide.jpg",
    },
    {
      name: "Valentina Rojas",
      role: {
        en: "Brand & Millwork Manager",
        es: "Directora de Marca y Mobiliario",
      },
      image: "/images/dekhora/clean-tunja-wide.jpg",
    },
  ],
  services: {
    en: [
      "Interior Architecture",
      "Project Management",
      "Project Coordination",
      "Commercial Projects",
      "Private Projects",
      "Surface Planning",
      "Spatial Design",
      "Architectural Millwork",
      "Lighting",
      "Budgeting",
      "Reuse",
      "Final Styling",
      "Furniture Assembly",
      "Deliveries",
    ],
    es: [
      "Arquitectura de Interiores",
      "Dirección de Proyectos",
      "Coordinación de Obra",
      "Proyectos Comerciales",
      "Proyectos Residenciales",
      "Planificación Espacial",
      "Diseño Interior",
      "Mobiliario Arquitectónico",
      "Iluminación",
      "Presupuestación",
      "Circularidad",
      "Estilismo Final",
      "Ensamble en Sitio",
      "Entregas Llave en Mano",
    ],
  },
  process: [
    {
      title: {
        en: "Vision & Foundation",
        es: "Visión y Fundamento",
      },
      description: {
        en: "Every collaboration begins with a conversation. Together, we define the project’s vision, spatial goals, and overall direction, establishing a foundation that reflects your lifestyle, values, and architectural context.",
        es: "Cada colaboración comienza con una conversación. Juntos definimos la visión del proyecto, los objetivos espaciales y la dirección general.",
      },
      image: "/images/dekhora/project-cocina-06.jpg",
    },
    {
      title: {
        en: "Concept Development",
        es: "Desarrollo de Concepto",
      },
      description: {
        en: "Insights from the first stage evolve into a complete interior concept. Colors, timber grains, sintered stone slabs, and spatial compositions are combined into a cohesive design language that captures the desired atmosphere.",
        es: "Las ideas iniciales evolucionan hacia un concepto integral donde maderas, piedras sinterizadas e iluminación conforman un lenguaje cohesivo.",
      },
      image: "/images/dekhora/clean-barbosa-vitrine-wide.jpg",
    },
    {
      title: {
        en: "Budget & Proposal",
        es: "Presupuesto y Propuesta",
      },
      description: {
        en: "A detailed budget and product-specific millwork proposal are developed to align creative ambitions with practical considerations. Each element is carefully selected and presented — from cabinetry and hardware to lighting and textures.",
        es: "Desarrollamos un presupuesto detallado y una propuesta técnica de carpintería y equipamiento con total transparencia antes de iniciar la fabricación.",
      },
      image: "/images/dekhora/clean-guepsa-slab-perspective.jpg",
    },
    {
      title: {
        en: "Production & Coordination",
        es: "Producción y Coordinación",
      },
      description: {
        en: "Once approved, all documentation, shop drawings, and orders are managed and coordinated with our Barbosa workshops, stone fabricators, and craftsmen. The process is monitored from start to finish.",
        es: "Una vez aprobado, gestionamos planos de taller, corte CNC, enchapes y piedras sinterizadas en nuestros talleres de Barbosa.",
      },
      image: "/images/dekhora/clean-tunja-led-wide.jpg",
    },
    {
      title: {
        en: "Delivery & Completion",
        es: "Entrega y Finalización",
      },
      description: {
        en: "All architectural millwork and furnishings are received, assembled, and installed according to plan. After inspection and final lighting adjustments, the project is handed over: a complete and ready-to-use environment.",
        es: "Todos los módulos arquitectónicos se instalan en sitio con precisión milimétrica, entregando un espacio listo para habitar.",
      },
      image: "/images/dekhora/clean-barbosa-pendants-wide.jpg",
    },
  ],
};
