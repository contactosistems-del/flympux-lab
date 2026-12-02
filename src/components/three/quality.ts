/**
 * Detección de capacidades del dispositivo para la escena 3D.
 * Devuelve `null` cuando la escena no debe mostrarse (se usa la versión estática).
 */
export type SceneQuality = {
  /** Partículas del núcleo central. */
  coreParticles: number;
  /** Partículas de ambiente (polvo) alrededor de la escena. */
  dustParticles: number;
  /** Densidad de píxeles máxima del lienzo; limitarla reduce el consumo de GPU. */
  maxDpr: number;
  /** Indica si la escena responde al cursor (solo con mouse o trackpad). */
  pointerParallax: boolean;
  /** Pantalla angosta (celular o tableta vertical): la escena se muestra como fondo del titular, sin paneles. */
  compact: boolean;
  /**
   * Cuándo iniciar la escena:
   * - "idle": cuando el navegador termina la carga inicial.
   * - "interaction": hasta el primer scroll o toque (celulares de gama baja), para no competir
   *   con la carga ni con la primera interacción del visitante.
   */
  startOn: "idle" | "interaction";
};

/** Umbrales de gama baja. Ajustarlos aquí afecta a todo el sitio. */
const LOW_END_MAX_CORES = 4;
const LOW_END_MAX_MEMORY_GB = 3;

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function detectSceneQuality(): SceneQuality | null {
  if (typeof window === "undefined") return null;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  if (!supportsWebGL()) return null;

  const cores = navigator.hardwareConcurrency ?? 8;
  // deviceMemory solo existe en navegadores basados en Chromium; en los demás se asume un equipo capaz.
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const lowEnd = cores <= LOW_END_MAX_CORES || memory <= LOW_END_MAX_MEMORY_GB;
  const compact = window.matchMedia("(max-width: 1023px)").matches;
  const pointerParallax = window.matchMedia("(pointer: fine)").matches;
  // Solo los celulares de gama baja esperan la primera interacción; en computadora se inicia al cargar.
  const startOn = lowEnd && compact ? "interaction" : "idle";

  if (lowEnd) return { coreParticles: 1100, dustParticles: 80, maxDpr: 1.25, pointerParallax, compact, startOn };
  if (compact) return { coreParticles: 1800, dustParticles: 140, maxDpr: 1.5, pointerParallax, compact, startOn };
  return { coreParticles: 3200, dustParticles: 320, maxDpr: 1.75, pointerParallax, compact, startOn };
}
