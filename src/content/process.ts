/**
 * Proceso comercial y de desarrollo de Flympux LAB.
 *
 * Los pasos marcados con `gate: true` son requisitos obligatorios:
 * el desarrollo no inicia hasta que ambos estén cumplidos.
 * Este mismo flujo servirá de referencia para las etapas del panel administrativo.
 */
export type ProcessStep = {
  id: string;
  title: string;
  description: string;
  /** Requisito obligatorio antes de iniciar el desarrollo. */
  gate?: boolean;
};

export const processSteps: ProcessStep[] = [
  {
    id: "solicitud",
    title: "Solicitud",
    description: "Nos cuentas qué necesitas por WhatsApp o formulario. Puedes enviar texto, audios, imágenes o documentos.",
  },
  {
    id: "brief",
    title: "Brief",
    description: "Ordenamos la información en un documento con objetivos, alcance y requerimientos.",
  },
  {
    id: "cotizacion",
    title: "Cotización",
    description: "Recibes una propuesta por escrito con alcance, entregables, tiempos y precio.",
  },
  {
    id: "preview",
    title: "Preview conceptual",
    description: "Una maqueta visual con marca de agua para validar la dirección antes de desarrollar.",
  },
  {
    id: "contrato",
    title: "Contrato y firma",
    description: "Formalizamos alcance, tiempos, pagos y condiciones por escrito.",
    gate: true,
  },
  {
    id: "anticipo",
    title: "Anticipo confirmado",
    description: "Con el anticipo confirmado se agenda el inicio del desarrollo.",
    gate: true,
  },
  {
    id: "desarrollo",
    title: "Desarrollo",
    description: "Construimos tu proyecto con avances visibles según el calendario aprobado.",
  },
  {
    id: "revisiones",
    title: "Revisiones",
    description: "Revisas los avances y solicitas ajustes dentro de las rondas acordadas.",
  },
  {
    id: "aprobacion",
    title: "Aprobación",
    description: "Validas el resultado final antes de publicarlo.",
  },
  {
    id: "entrega",
    title: "Entrega",
    description: "Publicamos, entregamos accesos y documentación, y te acompañamos con soporte.",
  },
];
