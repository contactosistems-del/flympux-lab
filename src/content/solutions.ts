/**
 * Soluciones por tipo de negocio.
 * `projects` enlaza con los `slug` de src/content/projects.ts para mostrar casos reales relacionados.
 */
export type Solution = {
  id: string;
  sector: string;
  need: string;
  solution: string;
  projects: string[];
};

export const solutions: Solution[] = [
  {
    id: "alimentos",
    sector: "Restaurantes y alimentos",
    need: "Recibir pedidos y cotizaciones sin perder tiempo en mensajes.",
    solution: "Sitio con menú o paquetes, cotizador y contacto directo por WhatsApp.",
    projects: ["tacos-esmeralda"],
  },
  {
    id: "belleza",
    sector: "Belleza y bienestar",
    need: "Mostrar servicios y precios y llenar la agenda.",
    solution: "Catálogo digital, galería de trabajos y agenda de citas.",
    projects: ["nails-glez", "elite-spa"],
  },
  {
    id: "servicios",
    sector: "Servicios técnicos y comercio",
    need: "Generar confianza y convertir visitas en cotizaciones.",
    solution: "Sitio comercial con paquetes, cobertura y SEO local.",
    projects: ["jfx-seguridad"],
  },
  {
    id: "educacion",
    sector: "Educación y capacitación",
    need: "Impartir cursos y dar seguimiento al avance de cada alumno.",
    solution: "Plataforma con lecciones, evaluaciones, constancias y panel administrativo.",
    projects: ["eduworkline"],
  },
  {
    id: "organizaciones",
    sector: "Organizaciones y opinión pública",
    need: "Recopilar, analizar y presentar información en tiempo real.",
    solution: "Portales con encuestas, mapas, panel administrativo y exportación de datos.",
    projects: ["muestra-mx"],
  },
];
