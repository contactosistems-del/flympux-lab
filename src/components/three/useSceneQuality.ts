"use client";
import { useEffect, useState } from "react";
import { HERO_3D_ENABLED } from "@/lib/features";
import { detectSceneQuality, type SceneQuality } from "./quality";

/**
 * Decide si se muestra la escena 3D y cuándo arranca.
 * Devuelve `null` mientras la escena no debe montarse (interruptor apagado, sin soporte,
 * movimiento reducido o aún esperando el momento de inicio).
 */
export function useSceneQuality(): SceneQuality | null {
  const [quality, setQuality] = useState<SceneQuality | null>(null);

  useEffect(() => {
    if (!HERO_3D_ENABLED) return;
    let cancelled = false;
    const cleanups: Array<() => void> = [];

    const begin = () => {
      const detected = detectSceneQuality();
      if (!detected) return;

      if (detected.startOn === "idle") {
        if (!cancelled) setQuality(detected);
        return;
      }
      // Gama baja: se espera la primera interacción del visitante.
      const events: Array<keyof WindowEventMap> = ["scroll", "touchstart", "pointerdown", "keydown"];
      const start = () => {
        events.forEach((e) => window.removeEventListener(e, start));
        if (!cancelled) setQuality(detected);
      };
      events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
      cleanups.push(() => events.forEach((e) => window.removeEventListener(e, start)));
    };

    // Se espera a que el navegador termine la carga inicial para no competir con el contenido.
    const idle = (cb: () => void) =>
      window.requestIdleCallback ? window.requestIdleCallback(cb, { timeout: 2000 }) : window.setTimeout(cb, 600);
    const onLoad = () => idle(begin);
    if (document.readyState === "complete") onLoad();
    else {
      window.addEventListener("load", onLoad, { once: true });
      cleanups.push(() => window.removeEventListener("load", onLoad));
    }

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return quality;
}
