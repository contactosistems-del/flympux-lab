/**
 * Portafolio: proyectos reales desarrollados por Flympux LAB.
 *
 * Para agregar un proyecto:
 *   1. Guarda las capturas en /public/proyectos/ (escritorio 16:10 y celular 9:16, formato .webp).
 *   2. Agrega un objeto a `projects`. El orden del arreglo es el orden en pantalla.
 */
export type Project = {
  /** Identificador único en minúsculas y con guiones; se usará en URLs. */
  slug: string;
  name: string;
  /** Tipo de solución, p. ej. "Sitio web comercial". */
  type: string;
  description: string;
  tags: string[];
  /** Captura de escritorio (ruta pública). */
  desktop: string;
  /** Captura de celular (opcional). */
  mobile?: string;
  /** Enlace público del proyecto (opcional). */
  url?: string;
  /** Texto del botón; por defecto "Visitar sitio". */
  urlLabel?: string;
  /** Texto que se muestra en la barra de dirección del marco del navegador. */
  domain: string;
  /** Aclaración opcional (datos de demostración, acceso restringido, etc.). */
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "jfx-seguridad",
    name: "JFX Seguridad y Protección",
    type: "Sitio web comercial",
    description:
      "Sitio para venta e instalación de cámaras IP/WiFi y circuito cerrado: paquetes, cobertura y cotización directa por WhatsApp.",
    tags: ["Diseño a medida", "SEO", "WhatsApp"],
    desktop: "/proyectos/jfx-seguridad-d.webp",
    mobile: "/proyectos/jfx-seguridad-m.webp",
    url: "https://jfx-seguridad.vercel.app",
    domain: "jfx-seguridad.vercel.app",
  },
  {
    slug: "muestra-mx",
    name: "MUESTRA.MX",
    type: "Portal de encuestas y noticias",
    description:
      "Portal de opinión pública con encuestas en tiempo real, panel administrativo, exportación de resultados y mapas de seguimiento.",
    tags: ["Angular", "Firebase", "Mapas"],
    desktop: "/proyectos/muestra-mx-d.webp",
    mobile: "/proyectos/muestra-mx-m.webp",
    url: "https://muestra.mx",
    domain: "muestra.mx",
  },
  {
    slug: "tacos-esmeralda",
    name: "Tacos Esmeralda",
    type: "Sitio web de negocio",
    description:
      "Taquizas y guisados a domicilio: paquetes con precio, cotizador de eventos, galería y contacto inmediato.",
    tags: ["Cotizador", "Responsive", "Redes sociales"],
    desktop: "/proyectos/tacos-esmeralda-d.webp",
    mobile: "/proyectos/tacos-esmeralda-m.webp",
    url: "https://tacos-esmeralda.vercel.app",
    domain: "tacos-esmeralda.vercel.app",
  },
  {
    slug: "nails-glez",
    name: "Nails Glez",
    type: "Sitio web de belleza",
    description:
      "Estudio de uñas y alaciados: identidad rosa a la medida, galería de trabajos, servicios y agenda de citas.",
    tags: ["Branding", "Animaciones", "Citas"],
    desktop: "/proyectos/nails-glez-d.webp",
    mobile: "/proyectos/nails-glez-m.webp",
    url: "https://www.instagram.com/nails.glez21",
    urlLabel: "Ver en Instagram",
    domain: "nails-glez",
  },
  {
    slug: "elite-spa",
    name: "Élite Spa",
    type: "Catálogo digital e impreso",
    description:
      "Cabina cosmetológica: identidad con su logo y detalles lavanda, catálogo de servicios para celular con precios, rituales, políticas y agenda por WhatsApp, Messenger y Facebook, más versión impresa con QR para recepción.",
    tags: ["Catálogo web", "QR", "Versión impresa"],
    desktop: "/proyectos/athiri-d.webp",
    mobile: "/proyectos/athiri-m.webp",
    url: "https://athiri.vercel.app",
    urlLabel: "Ver catálogo",
    domain: "athiri.vercel.app",
  },
  {
    slug: "eduworkline",
    name: "EduWorkLine",
    type: "Demo de plataforma de capacitación",
    description:
      "Demo funcional de una plataforma de cursos para estudiantes: registro, catálogo, lecciones con presentaciones animadas y material descargable, evaluaciones, progreso, constancias con folio verificable y panel administrativo.",
    tags: ["Plataforma de cursos", "Panel admin", "Constancias"],
    desktop: "/proyectos/eduworkline-d.webp",
    mobile: "/proyectos/eduworkline-m.webp",
    url: "https://eduworkline.vercel.app",
    urlLabel: "Ver demo",
    domain: "eduworkline.vercel.app",
  },
];
