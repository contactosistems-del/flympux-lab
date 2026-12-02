"use client";
import { useEffect, useState } from "react";
import { detectSceneQuality } from "./quality";

/**
 * Indicador de diagnóstico para medir el Hero en dispositivos reales.
 * Solo aparece al abrir la página con `?rendimiento` en la dirección (p. ej. /?rendimiento).
 * Muestra cuadros por segundo, la calidad elegida y si la escena está activa. No envía datos a ningún servidor.
 */
export function PerformanceOverlay() {
  const [enabled, setEnabled] = useState(false);
  const [stats, setStats] = useState({ fps: 0, minFps: 0, tier: "—", canvas: false });

  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has("rendimiento")) return;
    setEnabled(true);
    const quality = detectSceneQuality();
    const tier = !quality ? "estática" : quality.startOn === "interaction" ? "gama baja (inicia al hacer scroll)" : quality.compact ? "celular" : "computadora";

    let frames = 0;
    let last = performance.now();
    let minFps = Infinity;
    let raf = 0;
    const loop = (now: number) => {
      frames++;
      if (now - last >= 1000) {
        const fps = Math.round((frames * 1000) / (now - last));
        // Se ignora el primer segundo, que incluye la carga de la escena.
        if (now > 3000) minFps = Math.min(minFps, fps);
        setStats({ fps, minFps: minFps === Infinity ? fps : minFps, tier, canvas: Boolean(document.querySelector("canvas")) });
        frames = 0;
        last = now;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!enabled) return null;
  return (
    <div className="fixed left-3 top-20 z-[60] rounded-lg border border-electric/40 bg-black/85 px-3 py-2 font-mono text-[11px] leading-relaxed text-white">
      <div>FPS: <b className="text-electric">{stats.fps}</b> · mínimo: {stats.minFps}</div>
      <div>Calidad: {stats.tier}</div>
      <div>Escena 3D activa: {stats.canvas ? "sí" : "no"}</div>
    </div>
  );
}
