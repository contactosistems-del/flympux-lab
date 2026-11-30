/**
 * Paquetes comerciales.
 *
 * Regla de precios: un precio solo se muestra en la web cuando `priceApproved` es `true`
 * y `priceFrom` tiene valor. Mientras tanto, el paquete se presenta con "Cotizar".
 * Los alcances y precios definitivos deben aprobarse antes de cambiar estos campos.
 */
export type Package = {
  id: string;
  name: string;
  summary: string;
  /** Tipo de cliente o necesidad para la que está pensado. */
  idealFor: string;
  includes: string[];
  /** Precio inicial orientativo en MXN. Se ignora si `priceApproved` es `false`. */
  priceFrom?: number;
  priceApproved: boolean;
  /** Paquete destacado visualmente. */
  featured?: boolean;
};

export const packages: Package[] = [
  {
    id: "presencia",
    name: "Presencia digital",
    summary: "Sitio de una página para presentar tu negocio y recibir contactos.",
    idealFor: "Negocios que empiezan o necesitan presencia profesional rápida.",
    includes: ["Diseño a medida", "Adaptado a celular", "Botón de WhatsApp y formulario", "SEO básico"],
    priceApproved: false,
  },
  {
    id: "empresarial",
    name: "Web empresarial",
    summary: "Sitio de varias secciones con identidad propia, optimizado para Google.",
    idealFor: "Empresas que necesitan generar confianza y clientes en línea.",
    includes: ["Varias páginas y secciones", "SEO y analítica", "Portafolio o catálogo", "Dominio y hosting administrado"],
    priceApproved: false,
    featured: true,
  },
  {
    id: "tienda",
    name: "Tienda en línea",
    summary: "Catálogo, carrito y pagos en línea con panel para tus pedidos.",
    idealFor: "Negocios que quieren vender sus productos por internet.",
    includes: ["Catálogo y carrito", "Pagos en línea", "Gestión de pedidos e inventario", "Capacitación de uso"],
    priceApproved: false,
  },
  {
    id: "sistema",
    name: "Sistema a medida",
    summary: "Plataforma o sistema administrativo construido para tu operación.",
    idealFor: "Empresas con procesos propios que quieren automatizar y controlar.",
    includes: ["Análisis y diseño de la solución", "Usuarios, roles y permisos", "Reportes y panel administrativo", "Soporte y mantenimiento"],
    priceApproved: false,
  },
];

/** Devuelve el precio visible del paquete o `null` si debe mostrarse "Cotizar". */
export function visiblePrice(pkg: Package): number | null {
  return pkg.priceApproved && typeof pkg.priceFrom === "number" ? pkg.priceFrom : null;
}
