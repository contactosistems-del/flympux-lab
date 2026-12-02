/**
 * Línea comercial de producción audiovisual (Reels y videos verticales).
 *
 * Precios en MXN autorizados por la dirección (dic 2026).
 * Los alcances de cada paquete (`includes`) deben confirmarse; edítalos aquí sin tocar los componentes.
 */
export type ProductionPackage = {
  id: string;
  name: string;
  summary: string;
  price: number;
  includes: string[];
  featured?: boolean;
};

export const productionPackages: ProductionPackage[] = [
  {
    id: "reel-esencial",
    name: "Reel Esencial",
    summary: "Un Reel vertical para presentar tu negocio o un producto.",
    price: 1490,
    includes: [
      "1 Reel vertical 9:16 de hasta 20 segundos",
      "Edición con tus fotos, videos o capturas",
      "Textos animados y logotipo",
      "Música libre de derechos",
      "1 ronda de ajustes",
    ],
  },
  {
    id: "reel-cinematografico",
    name: "Reel Cinematográfico",
    summary: "Escenas 3D e interfaces en movimiento, con el estilo de nuestros propios Reels.",
    price: 3490,
    featured: true,
    includes: [
      "1 Reel vertical 9:16 de hasta 30 segundos",
      "Escenas 3D, partículas y transiciones cinematográficas",
      "Animación de tu página, sistema o producto",
      "Guion y texto publicitario",
      "2 rondas de ajustes",
    ],
  },
  {
    id: "campana",
    name: "Campaña de Reels",
    summary: "Varias piezas con una misma línea visual para publicar durante el mes.",
    price: 5990,
    includes: [
      "3 Reels verticales con identidad visual unificada",
      "Textos, descripciones y llamadas a la acción para Facebook e Instagram",
      "Calendario de publicación sugerido",
      "Versiones listas para cada red",
      "2 rondas de ajustes por pieza",
    ],
  },
];

/** Reels propios que se muestran como portafolio (archivos en /public/reels). */
export const showcaseReels = [
  { id: "reel-02", title: "Presentación del estudio", video: "/reels/reel-02.mp4", poster: "/reels/reel-02.jpg" },
  { id: "reel-03", title: "Sistemas y plataformas empresariales", video: "/reels/reel-03.mp4", poster: "/reels/reel-03.jpg" },
];
