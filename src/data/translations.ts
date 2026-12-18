export type Locale = "en" | "es";

export const SUPPORTED_LOCALES: Locale[] = ["es", "en"];

export interface TranslationDictionary {
  brandFirst: string;
  brandSecond: string;
  nav: {
    projects: string;
    archive: string;
    office: string;
    contact: string;
    menu: string;
    close: string;
  };
  home: {
    heroLine1: string;
    heroLine2: string;
    srDescription: string;
    scrollToExplore: string;
    ctaHeadline1: string;
    ctaHeadline2: string;
    ctaHeadline3: string;
    ctaHeadline4: string;
    ctaButton: string;
    ctaEyebrow: string;
    instagramHeadline: string;
    instagramHandle: string;
  };
  contact: {
    email: string;
    phone: string;
    phoneHref: string;
  };
  projectDetail: {
    location: string;
    area: string;
    year: string;
    readMore: string;
    readLess: string;
    photographer: string;
    discoverMore: string;
    category: string;
    material: string;
    works: string;
    worksIn: string;
    otherCities: string;
    region: string;
    elevation: string;
    climate: string;
  };
  archive: {
    presentation: string;
    contactNote: string;
    soldOut: string;
    object: string;
    quantity: string;
    condition: string;
    price: string;
  };
  office: {
    presentation: string;
    team: string;
    services: string;
    process: string;
    contact: string;
  };
  booking: {
    badge: string;
    heroTitle: string;
    heroSubtitle: string;
    duration: string;
    platform: string;
    timezone: string;
    selectDate: string;
    selectTime: string;
    backToCalendar: string;
    confirmStep: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    projectTypeLabel: string;
    projectTypeOptions: {
      kitchen: string;
      bathroom: string;
      living: string;
      fullResidence: string;
      commercial: string;
      other: string;
    };
    channelLabel: string;
    channelOptions: {
      instagram: string;
      recommendation: string;
      google: string;
      portfolio: string;
      other: string;
    };
    submitButton: string;
    successTitle: string;
    successMessage: string;
    resetButton: string;
    preferEmail: string;
    copyEmail: string;
    copied: string;
  };
  footer: {
    legalNotice: string;
    privacyPolicy: string;
    copyright: string;
  };
}

export const translations: Record<Locale, TranslationDictionary> = {
  en: {
    brandFirst: "dekhora",
    brandSecond: "home",
    nav: {
      projects: "Projects",
      archive: "dekhora Archive",
      office: "Office",
      contact: "Contact",
      menu: "Menu",
      close: "Close",
    },
    home: {
      heroLine1: "Designing Interiors",
      heroLine2: "Connecting People",
      srDescription:
        "Dekhora Home creates bespoke interior architecture, kitchens, and architectural millwork across Colombia with a focus on materiality, function, and timeless aesthetics.",
      scrollToExplore: "Scroll to explore",
      ctaEyebrow: "Ready to create an architectural space?",
      ctaHeadline1: "Let's Build",
      ctaHeadline2: "An Interior",
      ctaHeadline3: "That Moves",
      ctaHeadline4: "People",
      ctaButton: "Start a project",
      instagramHeadline: "Join Dekhora Home Community on Instagram",
      instagramHandle: "@dekhorahome",
    },
    contact: {
      email: "info@dekhorahome.co",
      phone: "+57 300 734 6508",
      phoneHref: "+573007346508",
    },
    projectDetail: {
      location: "Location",
      area: "Area",
      year: "Year",
      readMore: "Read more",
      readLess: "Read less",
      photographer: "Photography",
      discoverMore: "Discover more works",
      category: "Type",
      material: "Material",
      works: "Projects",
      worksIn: "Projects in",
      otherCities: "Other cities",
      region: "Region",
      elevation: "Altitude",
      climate: "Climate",
    },
    archive: {
      presentation:
        "Selected bespoke furniture, architectural surfaces, and millwork prototypes from past Dekhora Home projects — curated for circularity and second life.",
      contactNote:
        "For enquiries or acquisitions, contact us at info@dekhorahome.co. All prices are quoted excluding transport.",
      soldOut: "Sold out",
      object: "Object",
      quantity: "Quantity",
      condition: "Condition",
      price: "Price",
    },
    office: {
      presentation: "Presentation",
      team: "Team",
      services: "Services",
      process: "Process",
      contact: "Contact",
    },
    booking: {
      badge: "Discovery Call · Dekhora Studio",
      heroTitle: "Next steps start\nwith a conversation.",
      heroSubtitle:
        "Let's discuss where your architectural project currently is, what your space requires, and see if our studio is the right fit to design it.",
      duration: "30 min",
      platform: "Google Meet or Phone",
      timezone: "America/Bogota (GMT-5)",
      selectDate: "Select a date",
      selectTime: "Select a time",
      backToCalendar: "Change date/time",
      confirmStep: "Your project details",
      nameLabel: "Your full name",
      namePlaceholder: "e.g. Camila Restrepo",
      emailLabel: "Email address",
      emailPlaceholder: "name@company.com",
      phoneLabel: "Phone / WhatsApp",
      phonePlaceholder: "+57 300 000 0000",
      projectTypeLabel: "Type of project",
      projectTypeOptions: {
        kitchen: "Integral Kitchen & Bar",
        bathroom: "Bathroom & Vanity",
        living: "Living Room & Architectural TV Wall",
        fullResidence: "Complete Residence Architecture",
        commercial: "Commercial or Hospitality Space",
        other: "Other Custom Millwork",
      },
      channelLabel: "How did you hear about Dekhora?",
      channelOptions: {
        instagram: "Instagram (@dekhorahome)",
        recommendation: "Friend or colleague recommendation",
        google: "Google Search",
        portfolio: "Online portfolio / Press",
        other: "Other channel",
      },
      submitButton: "Confirm consultation",
      successTitle: "Consultation requested",
      successMessage:
        "Thank you. We have recorded your date and will contact you via WhatsApp and email to confirm the session link.",
      resetButton: "Book another consultation",
      preferEmail: "Prefer direct email? Send us a note",
      copyEmail: "Click to copy email",
      copied: "Copied to clipboard!",
    },
    footer: {
      legalNotice: "Legal notice",
      privacyPolicy: "Privacy policy",
      copyright: "© 2026 Dekhora Home",
    },
  },
  es: {
    brandFirst: "dekhora",
    brandSecond: "home",
    nav: {
      projects: "Proyectos",
      archive: "dekhora Archive",
      office: "Estudio",
      contact: "Contacto",
      menu: "Menú",
      close: "Cerrar",
    },
    home: {
      heroLine1: "Diseñando Interiores",
      heroLine2: "Conectando Personas",
      srDescription:
        "Dekhora Home crea arquitectura de interiores, cocinas integrales y mobiliario arquitectónico a medida con enfoque en materialidad, función y estética atemporal.",
      scrollToExplore: "Desliza para explorar",
      ctaEyebrow: "¿Listo para crear un espacio arquitectónico?",
      ctaHeadline1: "Diseñemos",
      ctaHeadline2: "Un Espacio",
      ctaHeadline3: "Que Inspire",
      ctaHeadline4: "Vidas",
      ctaButton: "Empezar proyecto",
      instagramHeadline: "Únete a la comunidad Dekhora Home en Instagram",
      instagramHandle: "@dekhorahome",
    },
    contact: {
      email: "info@dekhorahome.co",
      phone: "+57 300 734 6508",
      phoneHref: "+573007346508",
    },
    projectDetail: {
      location: "Ubicación",
      area: "Área",
      year: "Año",
      readMore: "Leer más",
      readLess: "Leer menos",
      photographer: "Fotografía",
      discoverMore: "Descubre más proyectos",
      category: "Tipo",
      material: "Material",
      works: "Proyectos",
      worksIn: "Proyectos en",
      otherCities: "Otras ciudades",
      region: "Región",
      elevation: "Altitud",
      climate: "Clima",
    },
    archive: {
      presentation:
        "Piezas de mobiliario a medida, superficies arquitectónicas y prototipos de carpintería seleccionados de proyectos de Dekhora Home.",
      contactNote:
        "Para consultas o adquisiciones, escríbenos a info@dekhorahome.co.",
      soldOut: "Agotado",
      object: "Objeto",
      quantity: "Cantidad",
      condition: "Condición",
      price: "Precio",
    },
    office: {
      presentation: "Presentación",
      team: "Equipo",
      services: "Servicios",
      process: "Proceso",
      contact: "Contacto",
    },
    booking: {
      badge: "Llamada de asesoría · Dekhora Studio",
      heroTitle: "El siguiente paso inicia\ncon una conversación.",
      heroSubtitle:
        "Conversemos sobre el estado actual de tu proyecto arquitectónico, qué requiere tu espacio y evaluemos cómo nuestro estudio puede llevarlo a cabo.",
      duration: "30 min",
      platform: "Google Meet o Llamada telefónica",
      timezone: "América/Bogotá (GMT-5)",
      selectDate: "Selecciona una fecha",
      selectTime: "Selecciona una hora",
      backToCalendar: "Cambiar fecha y hora",
      confirmStep: "Detalles de tu proyecto",
      nameLabel: "Nombre completo",
      namePlaceholder: "Ej: Valentina Gómez",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "nombre@ejemplo.com",
      phoneLabel: "Teléfono / WhatsApp",
      phonePlaceholder: "+57 300 000 0000",
      projectTypeLabel: "Tipo de proyecto",
      projectTypeOptions: {
        kitchen: "Cocina integral & Barra social",
        bathroom: "Baño principal & Vanitory",
        living: "Sala & Mueble TV arquitectónico",
        fullResidence: "Arquitectura residencial completa",
        commercial: "Espacio comercial o institucional",
        other: "Otra carpintería especial a medida",
      },
      channelLabel: "¿A través de qué canal nos conoces?",
      channelOptions: {
        instagram: "Instagram (@dekhorahome)",
        recommendation: "Recomendación de un conocido o colega",
        google: "Búsqueda en Google",
        portfolio: "Portafolio web / Publicaciones",
        other: "Otro canal",
      },
      submitButton: "Confirmar asesoría",
      successTitle: "Asesoría agendada",
      successMessage:
        "Gracias. Hemos registrado tu espacio y nos comunicaremos vía WhatsApp y correo con el enlace de la reunión.",
      resetButton: "Agendar otra llamada",
      preferEmail: "¿Prefieres escribirnos directamente? Envíanos un correo",
      copyEmail: "Haz clic para copiar correo",
      copied: "¡Copiado al portapapeles!",
    },
    footer: {
      legalNotice: "Aviso legal",
      privacyPolicy: "Política de privacidad",
      copyright: "© 2026 Dekhora Home",
    },
  },
};

export function getDictionary(lang: string): TranslationDictionary {
  if (lang === "en") return translations.en;
  return translations.es;
}

