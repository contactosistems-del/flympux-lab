/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURACIÓN CENTRAL DE FLYMPUX LAB
 *  Todos los datos de contacto y redes se cambian SOLO aquí.
 *  Los campos marcados como  PENDIENTE  están vacíos a propósito:
 *  mientras estén vacíos, el botón correspondiente se muestra
 *  como "pendiente" y no lleva a ningún enlace inventado.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: "Flympux LAB",
  legalName: "Flympux LAB",
  tagline: "Software & Digital Innovation",

  // Dirección pública del sitio (SEO, Open Graph y sitemap).
  // Para conectar un dominio propio, define NEXT_PUBLIC_SITE_URL en el entorno de despliegue.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://flympux-lab.vercel.app",

  description:
    "Desarrollo de software a medida, páginas web empresariales, tiendas en línea, sistemas administrativos y automatización de procesos para empresas y emprendedores en México.",

  // WhatsApp: número en formato internacional sin "+" ni espacios.
  whatsapp: "525650886350",
  whatsappDisplay: "56 5088 6350",
  // Teléfono para el botón "Llamar" (formato internacional con +).
  phone: "+525650886350",
  whatsappMessage:
    "Hola, estoy interesado en los servicios de FLYMPUX LAB. Me gustaría recibir información y una cotización.",

  // PENDIENTE: correo de contacto (opcional). Vacío = no se muestra.
  email: "",

  founder: { name: "Ing. Daniel Félix Cázares", role: "Fundador y director" },

  location: "Servicio en todo México",
  coverage: "Cobertura nacional",

  // PENDIENTE (opcional): endpoint de Formspree / Web3Forms para recibir el formulario por correo.
  // Si queda vacío, el formulario arma el mensaje y lo envía por WhatsApp.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",

  social: {
    facebook: "https://www.facebook.com/Flympuxlab/",
    instagram: "https://www.instagram.com/flympux.photo/",
  },
};

export const waLink = (text: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

/** Navegación principal. Las anclas corresponden a los id de cada sección en la página de inicio. */
export const nav = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#soluciones", label: "Soluciones" },
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#paquetes", label: "Paquetes" },
  { href: "/#reels", label: "Reels" },
  { href: "/#proceso", label: "Proceso" },
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/#contacto", label: "Contacto" },
];
