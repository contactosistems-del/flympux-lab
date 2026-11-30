/**
 * Catálogo de servicios.
 *
 * - `core`: servicios principales del estudio (sección Servicios).
 * - `complementary`: servicios complementarios con menor protagonismo.
 *
 * Los títulos se reutilizan en el formulario de contacto y en el pie de página,
 * por lo que basta con editarlos aquí.
 */
export type Service = {
  id: string;
  title: string;
  description: string;
  tags: string[];
};

export const coreServices: Service[] = [
  {
    id: "software",
    title: "Desarrollo de software a medida",
    description:
      "Soluciones construidas para los procesos reales de tu empresa, sin licencias innecesarias y con control total de tu sistema.",
    tags: ["Arquitectura escalable", "Integraciones", "Código propio"],
  },
  {
    id: "web",
    title: "Páginas web empresariales",
    description: "Sitios rápidos, optimizados para Google y diseñados para convertir visitas en clientes.",
    tags: ["SEO", "Responsive"],
  },
  {
    id: "ecommerce",
    title: "Tiendas en línea",
    description: "Catálogo, carrito, pagos en línea y panel para administrar pedidos e inventario.",
    tags: ["Pagos", "Inventario"],
  },
  {
    id: "sistemas",
    title: "Sistemas administrativos",
    description: "Clientes, ventas, inventarios, personal y reportes en un solo panel, accesible desde cualquier lugar.",
    tags: ["Reportes", "Roles y permisos"],
  },
  {
    id: "apps",
    title: "Aplicaciones web y móviles",
    description: "Plataformas para navegador y celular con inicio de sesión, base de datos y experiencia de app.",
    tags: ["Multiplataforma", "Nube"],
  },
  {
    id: "automatizacion",
    title: "Automatización de procesos",
    description: "Formularios, notificaciones, reportes automáticos y flujos entre tus herramientas.",
    tags: ["Ahorro de tiempo", "Menos errores"],
  },
  {
    id: "mantenimiento",
    title: "Mantenimiento, dominio y hosting",
    description: "Actualizaciones, respaldos, monitoreo y administración de tu dominio y hospedaje.",
    tags: ["Respaldos", "Mejoras continuas"],
  },
];

export const complementaryServices: Service[] = [
  {
    id: "soporte-domicilio",
    title: "Soporte técnico a domicilio",
    description: "Formateo, instalación de Windows, Office y programas, y optimización de equipos.",
    tags: ["Software", "Diagnóstico"],
  },
  {
    id: "nfc",
    title: "Tarjetas y llaveros NFC",
    description: "Un toque con el celular abre tu menú, reseñas de Google, WhatsApp o redes.",
    tags: ["Negocios", "Reseñas"],
  },
  {
    id: "camaras",
    title: "Cámaras de seguridad",
    description: "Venta e instalación de cámaras IP/WiFi y circuito cerrado en alianza con JFX.",
    tags: ["CCTV", "Monitoreo"],
  },
  {
    id: "fotografia",
    title: "Fotografía profesional",
    description: "Fotos de producto, retrato y marca personal listas para redes y página web.",
    tags: ["Producto", "Retrato"],
  },
];

/** Opciones del campo "Servicio de interés" del formulario de contacto. */
export const contactServiceOptions = [
  ...coreServices.map((s) => s.title),
  ...complementaryServices.map((s) => s.title),
  "Otro",
];
