/**
 * Proceso comercial y de desarrollo de Flympux LAB.
 *
 * El paso marcado con `gate: true` es requisito obligatorio:
 * el desarrollo no inicia hasta que alcance, precio, contrato y anticipo estén confirmados por escrito.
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
    id: "platicamos",
    title: "Platicamos",
    description: "Nos cuentas qué necesitas por WhatsApp o formulario. Puedes enviar texto, audios, imágenes o documentos.",
  },
  {
    id: "cotizacion",
    title: "Cotización",
    description: "Antes de iniciar confirmamos por escrito el alcance, el precio, el contrato y el anticipo.",
    gate: true,
  },
  {
    id: "desarrollo",
    title: "Desarrollo",
    description: "Construimos tu proyecto con avances visibles y revisiones dentro de las rondas acordadas.",
  },
  {
    id: "entrega",
    title: "Entrega",
    description: "Validas el resultado, lo publicamos y te entregamos accesos y documentación, con soporte.",
  },
];
