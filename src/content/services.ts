import { serviceLines } from "./catalog";

/**
 * Servicios complementarios (fuera del catálogo principal de /servicios).
 * `anchor` conserva los id de secciones anteriores (#domicilio, #tarjetas-nfc)
 * para que los enlaces ya compartidos sigan funcionando.
 */
export type ComplementaryService = {
  id: string;
  anchor: string;
  title: string;
  description: string;
  prices?: { label: string; value: string }[];
  note?: string;
  cta: { label: string; whatsappMessage?: string; href?: string };
};

export const complementaryServices: ComplementaryService[] = [
  {
    id: "nfc",
    anchor: "tarjetas-nfc",
    title: "Tarjetas y llaveros NFC",
    description: "Un toque con el celular abre tu menú, reseñas de Google, WhatsApp o redes. Programadas para tu negocio.",
    prices: [{ label: "Pago único", value: "$450" }],
    note: "Envíos a todo México.",
    cta: { label: "Pedir tarjeta", whatsappMessage: "Hola FLYMPUX LAB, quiero información de las tarjetas NFC." },
  },
  {
    id: "soporte-domicilio",
    anchor: "domicilio",
    title: "Soporte a domicilio",
    description: "Visitas con cita previa para diagnóstico, mantenimiento y configuración de equipos.",
    note: "El costo se define después del diagnóstico.",
    cta: { label: "Ver soporte computacional", href: "/servicios/soporte-computacional/" },
  },
];

/** Nombres de servicio para el pie de página (enlazan a su página). */
export const footerServices = serviceLines.map((s) => ({ name: s.name, href: `/servicios/${s.slug}/` }));

/** Opciones del campo "Servicio de interés" del formulario de contacto. */
export const contactServiceOptions = [...serviceLines.map((s) => s.name), "Tarjetas y llaveros NFC", "Otro"];
