/**
 * Catálogo comercial de FLYMPUX LAB: líneas de servicio, paquetes y modalidades.
 *
 * Reglas de contenido
 * - `price: null` = importe PENDIENTE DE AUTORIZACIÓN. Al público se le muestra "Cotizar".
 *   Solo se escribe un número cuando la dirección lo aprueba.
 * - `pending` lista los datos comerciales que faltan por autorizar en cada paquete
 *   (no se muestra en la web; sirve para dar seguimiento).
 * - No se publican precios, duraciones, garantías, marcas ni resultados que no estén autorizados.
 *
 * Cada línea tiene su propia página en /servicios/<slug> y una composición visual propia (`visual`).
 */

export type CategoryId = "digital" | "contenido" | "tecnologia";

export const categories: { id: CategoryId; name: string; description: string }[] = [
  { id: "digital", name: "Desarrollo digital", description: "Páginas web, presencia en redes y software a la medida." },
  { id: "contenido", name: "Marketing y contenido", description: "Estrategia, video, fotografía y diseño para comunicar tu marca." },
  { id: "tecnologia", name: "Tecnología y seguridad", description: "Videovigilancia y soporte para tus equipos." },
];

export type CatalogPackage = {
  id: string;
  name: string;
  /** Tipo de cliente al que va dirigido. */
  audience: string;
  includes: string[];
  /** Características técnicas o condiciones del servicio. */
  details?: { label: string; value: string }[];
  /** Importe en MXN; `null` = pendiente de autorización. */
  price: number | null;
  featured?: boolean;
  /** Datos comerciales pendientes de autorización (uso interno, no se publica). */
  pending?: string[];
};

export type ServiceLine = {
  slug: string;
  category: CategoryId;
  name: string;
  /** Frase corta para tarjetas y títulos. */
  tagline: string;
  /** Problema que resuelve, en lenguaje sencillo. */
  problem: string;
  benefits: string[];
  /** Composición visual de la página (ver ServiceHeroVisual). */
  visual: "web" | "social" | "software" | "cameras" | "photo" | "video" | "design" | "support" | "marketing";
  /** Forma de presentar los paquetes (ver PackageList). */
  packagesLayout: "tiers" | "single" | "counts" | "modalities";
  packagesTitle: string;
  packages: CatalogPackage[];
  /** Nota visible debajo de los paquetes (condiciones generales). */
  note?: string;
  /** Proyectos reales relacionados (slug de src/content/projects.ts). */
  examples?: string[];
  /** Reels relacionados (id de src/content/production.ts). */
  reels?: string[];
  /** Mensaje inicial de WhatsApp para cotizar esta línea. */
  whatsapp: string;
};

const DOMAIN_HOSTING = "Dominio y hosting administrados por FLYMPUX LAB con cuota mensual o semestral (se cotiza aparte)";
const MAINTENANCE = "Mantenimiento y cambios posteriores a la entrega: plan opcional (se cotiza aparte)";

export const serviceLines: ServiceLine[] = [
  {
    slug: "paginas-web",
    category: "digital",
    name: "Diseño y desarrollo de páginas web",
    tagline: "Tu negocio, visible y profesional en internet",
    problem: "Si tus clientes no te encuentran en internet, o lo que encuentran no transmite confianza, pierdes ventas frente a la competencia.",
    benefits: [
      "Imagen profesional que genera confianza",
      "Te encuentran en Google y te contactan por WhatsApp",
      "Diseño adaptado a celular y computadora",
      "Página propia, sin depender solo de redes sociales",
    ],
    visual: "web",
    packagesLayout: "tiers",
    packagesTitle: "Paquetes de páginas web",
    packages: [
      {
        id: "web-presencia",
        name: "Presencia Digital",
        audience: "Negocios que empiezan o necesitan presencia en internet rápido.",
        includes: ["Página de una sola vista con secciones", "Botón de WhatsApp y formulario de contacto", "Mapa y redes sociales", "SEO básico para Google"],
        details: [
          { label: "Secciones", value: "Según alcance" },
          { label: "Dispositivos", value: "Celular y computadora" },
          { label: "Dominio y hosting", value: DOMAIN_HOSTING },
          { label: "Mantenimiento", value: MAINTENANCE },
        ],
        price: null,
        pending: ["Precio", "Número de secciones"],
      },
      {
        id: "web-empresarial",
        name: "Web Empresarial",
        audience: "Empresas que necesitan presentar servicios, portafolio y generar cotizaciones.",
        includes: ["Varias páginas o secciones a la medida", "Servicios, portafolio o catálogo", "SEO y analítica de visitas", "Diseño de identidad visual en la página"],
        details: [
          { label: "Páginas", value: "Según alcance" },
          { label: "Dispositivos", value: "Celular y computadora" },
          { label: "Dominio y hosting", value: DOMAIN_HOSTING },
          { label: "Mantenimiento", value: MAINTENANCE },
        ],
        price: null,
        featured: true,
        pending: ["Precio", "Número de páginas"],
      },
      {
        id: "web-catalogo",
        name: "Web Catálogo",
        audience: "Negocios con muchos productos o servicios que quieren recibir pedidos.",
        includes: ["Catálogo de productos o servicios", "Pedidos o cotizaciones por WhatsApp", "Panel para actualizar productos y precios", "SEO y analítica de visitas"],
        details: [
          { label: "Productos", value: "Según alcance" },
          { label: "Dispositivos", value: "Celular y computadora" },
          { label: "Dominio y hosting", value: DOMAIN_HOSTING },
          { label: "Mantenimiento", value: MAINTENANCE },
        ],
        price: null,
        pending: ["Precio", "Número de productos incluidos"],
      },
    ],
    examples: ["jfx-seguridad", "tacos-esmeralda", "nails-glez", "elite-spa"],
    whatsapp: "Hola FLYMPUX LAB, quiero cotizar una página web.",
  },
  {
    slug: "web-y-redes",
    category: "digital",
    name: "Página web + redes sociales",
    tagline: "Presencia completa: tu página y tus redes trabajando juntas",
    problem: "Tener página y redes por separado, sin una estrategia ni publicaciones constantes, hace que tu negocio se vea abandonado y pierdas oportunidades.",
    benefits: [
      "Página web y perfiles comerciales con la misma imagen",
      "Publicaciones constantes sin que tengas que diseñarlas",
      "Calendario de contenido planeado cada mes",
      "Recomendaciones para mejorar tu comunicación",
    ],
    visual: "social",
    packagesLayout: "tiers",
    packagesTitle: "Paquetes de página web + redes",
    packages: [
      {
        id: "wr-inicio",
        name: "Impulso",
        audience: "Negocios que quieren empezar a publicar con regularidad.",
        includes: ["Página web Presencia Digital", "Configuración y optimización de Facebook e Instagram", "8 publicaciones diseñadas al mes", "Calendario de contenido mensual"],
        details: [{ label: "Acompañamiento", value: "Revisión mensual del calendario" }],
        price: null,
        pending: ["Precio mensual", "Cantidad de publicaciones (propuesta: 8)"],
      },
      {
        id: "wr-crecimiento",
        name: "Crecimiento",
        audience: "Negocios que necesitan presencia constante y más contenido.",
        includes: ["Página web Empresarial", "Configuración y optimización de perfiles comerciales", "12 publicaciones diseñadas al mes", "Calendario de contenido y recomendaciones comerciales"],
        details: [{ label: "Acompañamiento", value: "Revisión quincenal y sugerencias de mejora" }],
        price: null,
        featured: true,
        pending: ["Precio mensual", "Cantidad de publicaciones (propuesta: 12)"],
      },
      {
        id: "wr-integral",
        name: "Integral",
        audience: "Empresas que quieren delegar su presencia digital completa.",
        includes: ["Página web Empresarial o Catálogo", "Gestión de perfiles comerciales", "20 publicaciones diseñadas al mes, incluye Reels", "Seguimiento de resultados de las publicaciones"],
        details: [{ label: "Acompañamiento", value: "Reunión mensual de seguimiento" }],
        price: null,
        pending: ["Precio mensual", "Cantidad de publicaciones (propuesta: 20)", "Cantidad de Reels incluidos"],
      },
    ],
    note: "No prometemos seguidores, ventas ni resultados específicos: trabajamos en presencia, constancia y calidad de comunicación.",
    examples: ["tacos-esmeralda", "nails-glez"],
    whatsapp: "Hola FLYMPUX LAB, quiero información del paquete de página web + redes sociales.",
  },
  {
    slug: "software-y-web",
    category: "digital",
    name: "Desarrollo de software + página web",
    tagline: "Tu operación completa: página pública y sistema a la medida",
    problem: "Cuando clientes, pedidos, inventarios y reportes viven en libretas, Excel y mensajes, el negocio pierde tiempo, información y control.",
    benefits: [
      "Página pública y sistema interno conectados",
      "Panel de administración con usuarios y permisos",
      "Módulos hechos para tus procesos reales",
      "Acceso desde computadora o celular",
    ],
    visual: "software",
    packagesLayout: "single",
    packagesTitle: "Solución integral",
    packages: [
      {
        id: "software-integral",
        name: "Plataforma Integral",
        audience: "Negocios y empresas que necesitan organizar su operación y presentarse en internet.",
        includes: [
          "Página web pública del negocio",
          "Sistema o plataforma personalizada",
          "Panel de administración",
          "Módulos según tu negocio: clientes, ventas, inventario, pedidos, reportes, personal",
          "Diseño adaptable a dispositivos móviles",
          "Integración entre la página pública y el sistema cuando corresponda",
        ],
        details: [
          { label: "Alcance", value: "Se define con un análisis de tus procesos" },
          { label: "Dominio, hosting y base de datos", value: "Se cotizan según el tamaño del sistema" },
          { label: "Mantenimiento", value: "Plan de soporte y mejoras (se cotiza aparte)" },
        ],
        price: null,
        pending: ["Rango de inversión de referencia"],
      },
    ],
    note: "Cada sistema se cotiza de forma personalizada según su complejidad. Una página web y un sistema de software son productos distintos: aquí contratas ambos, integrados.",
    examples: ["eduworkline", "muestra-mx"],
    reels: ["reel-03"],
    whatsapp: "Hola FLYMPUX LAB, quiero cotizar un sistema con página web para mi negocio.",
  },
  {
    slug: "marketing-digital",
    category: "contenido",
    name: "Marketing digital",
    tagline: "Estrategia y contenido para comunicar mejor tu negocio",
    problem: "Publicar sin estrategia consume tiempo y dinero. Sin un plan claro, tus redes no comunican lo que tu negocio vale.",
    benefits: [
      "Estrategia de contenido según tus objetivos",
      "Publicaciones con identidad visual consistente",
      "Campañas publicitarias bien planeadas",
      "Asesoría y seguimiento para tomar mejores decisiones",
    ],
    visual: "marketing",
    packagesLayout: "modalities",
    packagesTitle: "Modalidades",
    packages: [
      { id: "mk-estrategia", name: "Estrategia de contenido", audience: "Define qué comunicar, a quién y en qué redes.", includes: ["Diagnóstico de tus redes", "Plan de comunicación"], price: null },
      { id: "mk-gestion", name: "Gestión de redes sociales", audience: "Nos encargamos de tus publicaciones y perfiles.", includes: ["Publicación y programación", "Respuesta a la estrategia mensual"], price: null },
      { id: "mk-diseno", name: "Diseño de publicaciones", audience: "Piezas gráficas listas para publicar.", includes: ["Posts, historias y portadas"], price: null },
      { id: "mk-campanas", name: "Campañas publicitarias", audience: "Anuncios en Facebook e Instagram.", includes: ["Configuración y segmentación", "La inversión publicitaria se paga directamente a la plataforma"], price: null },
      { id: "mk-calendario", name: "Calendarios de contenido", audience: "Planeación mensual de publicaciones.", includes: ["Temas, formatos y fechas"], price: null },
      { id: "mk-asesoria", name: "Asesoría y seguimiento comercial", audience: "Revisión de resultados y recomendaciones.", includes: ["Reunión de seguimiento"], price: null },
    ],
    note: "Este servicio es solo de redes y contenido. Si además necesitas página web, revisa los paquetes de Página web + redes sociales.",
    whatsapp: "Hola FLYMPUX LAB, quiero información de marketing digital.",
  },
  {
    slug: "produccion-audiovisual",
    category: "contenido",
    name: "Producción audiovisual",
    tagline: "Reels y videos que hacen visible tu negocio",
    problem: "En redes, el video es lo que más se ve. Sin videos atractivos, tu negocio pasa desapercibido frente a quienes sí los publican.",
    benefits: [
      "Reels verticales listos para Facebook e Instagram",
      "Escenas 3D, interfaces y transiciones cinematográficas",
      "Guion y texto publicitario",
      "Audio sin problemas de derechos",
    ],
    visual: "video",
    packagesLayout: "tiers",
    packagesTitle: "Paquetes de producción audiovisual",
    packages: [
      {
        id: "reel-esencial",
        name: "Reel Esencial",
        audience: "Negocios que necesitan un Reel para presentar un producto o servicio.",
        includes: ["1 Reel vertical de hasta 20 segundos", "Edición con tus fotos, videos o capturas", "Textos animados y logotipo", "Música libre de derechos"],
        price: 1490,
        pending: ["Confirmar alcance incluido"],
      },
      {
        id: "reel-comercial",
        name: "Reel Comercial",
        audience: "Negocios que quieren un anuncio con calidad cinematográfica.",
        includes: ["1 Reel vertical de hasta 30 segundos", "Escenas 3D y transiciones cinematográficas", "Guion y texto publicitario", "Audio original"],
        price: 3490,
        featured: true,
        pending: ["Confirmar alcance incluido"],
      },
      {
        id: "video-premium",
        name: "Video Premium",
        audience: "Marcas que necesitan una pieza principal para campaña o presentación.",
        includes: ["Video de mayor duración con narrativa completa", "Escenas 3D, animación de interfaces y productos", "Versiones vertical y horizontal", "Guion, texto publicitario y audio original"],
        price: 5990,
        pending: ["Confirmar duración y alcance incluido"],
      },
    ],
    note: "Precios en pesos mexicanos. El alcance final se confirma por escrito antes de iniciar.",
    reels: ["reel-02", "reel-03", "reel-04"],
    whatsapp: "Hola FLYMPUX LAB, quiero cotizar un Reel o video.",
  },
  {
    slug: "diseno-e-identidad",
    category: "contenido",
    name: "Diseño gráfico e identidad corporativa",
    tagline: "Una marca clara, reconocible y profesional",
    problem: "Una imagen improvisada o distinta en cada lugar hace que tu negocio se vea poco serio y sea difícil de recordar.",
    benefits: [
      "Logotipo e identidad visual a la medida",
      "Uso consistente de colores y tipografías",
      "Material listo para imprimir y para redes",
      "Manual básico para aplicar tu marca",
    ],
    visual: "design",
    packagesLayout: "modalities",
    packagesTitle: "Servicios de diseño",
    packages: [
      { id: "dg-logo", name: "Diseño de logotipo", audience: "Propuestas y versión final en formatos para impresión y digital.", includes: [], price: null },
      { id: "dg-identidad", name: "Identidad visual", audience: "Colores, tipografías y elementos gráficos de tu marca.", includes: [], price: null },
      { id: "dg-manual", name: "Manual básico de marca", audience: "Guía para usar tu logotipo e identidad correctamente.", includes: [], price: null },
      { id: "dg-papeleria", name: "Papelería corporativa", audience: "Tarjetas de presentación, hojas membretadas y más.", includes: [], price: null },
      { id: "dg-publicidad", name: "Diseños publicitarios", audience: "Volantes, lonas, menús y material impreso.", includes: [], price: null },
      { id: "dg-redes", name: "Material gráfico para redes", audience: "Plantillas, portadas, publicaciones e historias.", includes: [], price: null },
    ],
    note: "Cada proyecto de diseño se cotiza según su alcance.",
    examples: ["nails-glez", "elite-spa"],
    whatsapp: "Hola FLYMPUX LAB, quiero cotizar diseño de logotipo o identidad.",
  },
  {
    slug: "fotografia",
    category: "contenido",
    name: "Fotografía profesional",
    tagline: "Sesiones fotográficas en el lugar que tú elijas",
    problem: "Los momentos importantes merecen fotografías que se vean naturales, cuidadas y bien editadas, no solo fotos de celular.",
    benefits: [
      "Tú eliges el lugar y te acompañamos",
      "Fotografía natural y elegante",
      "Edición profesional de cada foto entregada",
      "Entrega digital, lista para imprimir o compartir",
    ],
    visual: "photo",
    packagesLayout: "counts",
    packagesTitle: "Paquetes de sesión fotográfica",
    packages: [20, 30, 60, 90].map((n, i) => ({
      id: `foto-${n}`,
      name: `Sesión ${n}`,
      audience: ["Retratos personales y sesiones breves.", "Parejas y celebraciones pequeñas.", "Sesiones familiares y cumpleaños.", "Eventos pequeños y sesiones extensas."][i],
      includes: [`${n} fotografías finales editadas`, "Ubicación acordada contigo", "Entrega digital", "Estilo y edición profesional"],
      details: [{ label: "Duración", value: "Se confirma al agendar" }],
      price: null,
      featured: n === 60,
      pending: ["Precio", "Duración aproximada de la sesión", "Cantidad de cambios en la edición"],
    })),
    note: "Ejemplos de sesión: cumpleaños y celebraciones, familias, parejas, retratos, eventos pequeños, parques y exteriores (por ejemplo, Chapultepec u otra ubicación acordada). Los traslados fuera de la zona de cobertura y las entradas o permisos de las locaciones, si los hay, se cotizan aparte.",
    whatsapp: "Hola FLYMPUX LAB, quiero agendar una sesión fotográfica.",
  },
  {
    slug: "videovigilancia",
    category: "tecnologia",
    name: "Cámaras de videovigilancia",
    tagline: "Tu casa o negocio, a la vista desde tu celular",
    problem: "No saber qué pasa en tu casa o negocio cuando no estás genera inseguridad, y un sistema mal instalado no sirve cuando más lo necesitas.",
    benefits: [
      "Cámaras interiores y exteriores",
      "Visualización desde tu celular",
      "Grabación y almacenamiento de video",
      "Mantenimiento y soporte del sistema",
    ],
    visual: "cameras",
    packagesLayout: "counts",
    packagesTitle: "Paquetes por número de cámaras",
    packages: [2, 4, 8].map((n, i) => ({
      id: `camaras-${n}`,
      name: `Sistema de ${n} cámaras`,
      audience: ["Departamentos, accesos o locales pequeños.", "Casas y negocios con varios puntos a vigilar.", "Negocios, bodegas y espacios amplios."][i],
      includes: [`Instalación de ${n} cámaras interiores o exteriores`, "Equipo de grabación", "Configuración de visualización desde celular", "Capacitación de uso"],
      price: null,
      featured: n === 4,
      pending: ["Precio", "Equipo y capacidad de almacenamiento incluidos"],
    })),
    note: "Cada instalación requiere cotización según materiales, cableado, distancias y condiciones del inmueble. Servicio en alianza con JFX Seguridad y Protección.",
    examples: ["jfx-seguridad"],
    whatsapp: "Hola FLYMPUX LAB, quiero cotizar cámaras de videovigilancia.",
  },
  {
    slug: "soporte-computacional",
    category: "tecnologia",
    name: "Soporte computacional",
    tagline: "Tus equipos funcionando como deben",
    problem: "Una computadora lenta, con errores o mal configurada detiene tu trabajo y pone en riesgo tu información.",
    benefits: [
      "Diagnóstico antes de cualquier trabajo",
      "Mantenimiento preventivo y correctivo",
      "Instalación y configuración de programas",
      "Servicio a domicilio con cita previa",
    ],
    visual: "support",
    packagesLayout: "modalities",
    packagesTitle: "Servicios de soporte",
    packages: [
      { id: "sp-diagnostico", name: "Diagnóstico", audience: "Revisamos tu equipo y te explicamos qué necesita.", includes: [], price: null },
      { id: "sp-preventivo", name: "Mantenimiento preventivo", audience: "Limpieza, revisión y cuidado para evitar fallas.", includes: [], price: null },
      { id: "sp-correctivo", name: "Mantenimiento correctivo", audience: "Atención de fallas detectadas en el diagnóstico.", includes: [], price: null },
      { id: "sp-optimizacion", name: "Optimización de equipos", audience: "Tu computadora más rápida y estable.", includes: [], price: null },
      { id: "sp-software", name: "Configuración de software", audience: "Sistema operativo, Office y los programas que usas.", includes: [], price: null },
      { id: "sp-asistencia", name: "Instalaciones y asistencia técnica", audience: "Te ayudamos a instalar y configurar tus equipos.", includes: [], price: null },
    ],
    note: "El costo de cada trabajo se define después del diagnóstico. Si se requieren piezas, se cotizan y las adquiere el cliente. Servicio a domicilio con cita previa, según zona.",
    reels: ["reel-04"],
    whatsapp: "Hola FLYMPUX LAB, quiero agendar soporte para mi computadora.",
  },
];

export const getServiceLine = (slug: string) => serviceLines.find((s) => s.slug === slug);

/** Texto de precio para el público: el importe autorizado o "Cotizar" si está pendiente. */
export function priceLabel(price: number | null): string {
  return price === null
    ? "Cotizar"
    : new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(price);
}
