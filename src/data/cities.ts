export interface CityInfo {
  region: { en: string; es: string };
  elevation: string;
  climate: { en: string; es: string };
  presentation: { en: string; es: string };
}

export const CITIES_DATA: Record<string, CityInfo> = {
  barbosa: {
    region: { en: "Santander · Vélez Province", es: "Santander · Provincia de Vélez" },
    elevation: "1.610 m s. n. m.",
    climate: { en: "Temperate · 22 °C", es: "Templado · 22 °C" },
    presentation: {
      en: "Known as the Golden Gate of Santander, Barbosa sits in the Suárez river valley at the crossroads of Santander and Boyacá. Its luminous mountain atmosphere, rich artisanal wood heritage, and dynamic architectural growth shape our bespoke culinary and residential millwork.",
      es: "Conocida como la Puerta de Oro de Santander, Barbosa reposa en el valle del río Suárez, punto de encuentro entre Santander y Boyacá. Su luminosidad andina, tradición maderera y creciente desarrollo residencial inspiran nuestros proyectos de arquitectura interior y carpintería a medida.",
    },
  },
  guepsa: {
    region: { en: "Santander · Vélez Province", es: "Santander · Provincia de Vélez" },
    elevation: "1.540 m s. n. m.",
    climate: { en: "Warm temperate · 23 °C", es: "Cálido templado · 23 °C" },
    presentation: {
      en: "Nestled between the rolling cane hills of southern Santander, Güepsa pairs agricultural tranquility with generous domestic volumes. Our interior interventions here explore rhythmic timber louvers, mineral textures, and architectural media lounges tailored to family living.",
      es: "Enclavada entre colinas paneleras del sur de Santander, Güepsa combina serenidad campestre con amplias alturas residenciales. Nuestras intervenciones exploran alistonados en maderas nobles, contrastes minerales y centros de entretenimiento concebidos para el encuentro familiar.",
    },
  },
  tunja: {
    region: { en: "Boyacá · Central Andean Plateau", es: "Boyacá · Altiplano Cundiboyacense" },
    elevation: "2.810 m s. n. m.",
    climate: { en: "High Andean cool · 13 °C", es: "Frío de altura · 13 °C" },
    presentation: {
      en: "Perched high on the Andean plateau, Tunja combines deep colonial architectural memory with crisp, piercing high-altitude light. We balance the cool mountain daylight with tactile Black Marquina sintered stone, roasted oak millwork, and warm indirect lighting.",
      es: "Elevada sobre el altiplano oriental, Tunja conjuga memoria arquitectónica colonial con la intensa luz de la cordillera. Diseñamos espacios que abrigan el clima de altura mediante piedra sinterizada Marquina, carpintería en maderas cálidas e iluminación perimetral envolvente.",
    },
  },
  bogota: {
    region: { en: "Cundinamarca · High Andean Savannah", es: "Cundinamarca · Sabana de Bogotá" },
    elevation: "2.640 m s. n. m.",
    climate: { en: "Cool montane · 14 °C", es: "Templado frío · 14 °C" },
    presentation: {
      en: "Colombia’s capital commands a temperate mountain climate under changing skies and forest-clad eastern hills. In neighborhoods like Rosales and Chico, our studio creates vertical acoustic timber paneling, backlit stone walls, and refined architectural lounges.",
      es: "La capital colombiana despliega un clima de sabana bajo la silueta imponente de los cerros orientales. En sectores como Rosales y Chicó, concebimos paneles acústicos alistonados en Bellota, planos pétreos iluminados y salones arquitectónicos que aportan calidez táctil al hogar.",
    },
  },
  "villa-de-leyva": {
    region: { en: "Boyacá · Alto Ricaurte Valley", es: "Boyacá · Valle de Zaquencipá" },
    elevation: "2.149 m s. n. m.",
    climate: { en: "Sunny dry temperate · 18 °C", es: "Templado seco · 18 °C" },
    presentation: {
      en: "Framed by semi-arid desert hills and colonial clay heritage, Villa de Leyva is an architectural sanctuary of earth and stone. Our interventions here dialogue with natural textures, honed dark surfaces, and intimate evening grazing lighting that honors the Boyacá landscape.",
      es: "Enmarcada por colinas ocres y tradición colonial en tapia pisada, Villa de Leyva es un santuario arquitectónico de tierra y piedra. Nuestras propuestas dialogan con cerámicas terrosas, mesones en piedra mate y una iluminación rasante íntima al caer la tarde andina.",
    },
  },
};

