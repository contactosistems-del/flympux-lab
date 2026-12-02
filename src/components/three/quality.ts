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
  /** Pantalla angosta: paneles más pequeños y cercanos al centro. */
  compact: boolean;
};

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
  // deviceMemory solo existe en navegadores basados en Chromium.
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const smallScreen = window.matchMedia("(max-width: 767px)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const lowEnd = cores <= 4 || memory <= 4 || smallScreen;

  return lowEnd
    ? { coreParticles: 1400, dustParticles: 120, maxDpr: 1.25, pointerParallax: finePointer, compact: smallScreen }
    : { coreParticles: 3200, dustParticles: 320, maxDpr: 1.75, pointerParallax: finePointer, compact: smallScreen };
}
