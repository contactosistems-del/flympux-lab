"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { BrowserFrame, PhoneFrame } from "./BrowserFrame";
import { HERO_3D_ENABLED } from "@/lib/features";
import { detectSceneQuality, type SceneQuality } from "./three/quality";
import type { PanelConfig } from "./three/ProjectPanels";
import type { Project } from "@/content/projects";

/**
 * Parte visual del Hero.
 *
 * 1. Siempre se entrega primero la composición estática con capturas reales (SEO, carga rápida, sin JavaScript).
 * 2. Si el 3D está activo (src/lib/features.ts) y el dispositivo lo soporta, la escena se descarga
 *    cuando el navegador queda libre y se muestra con un fundido sobre la versión estática.
 */
const HeroScene = dynamic(() => import("./three/HeroScene"), { ssr: false });

type Props = { main: Project; back: Project; phone: Project };

function StaticComposition({ main, back, phone }: Props) {
  return (
    <div className="relative aspect-[10/8.6]">
      <BrowserFrame src={back.desktop} domain={back.domain} alt={`Captura de ${back.name}`} className="absolute right-0 top-0 w-[74%] opacity-80" />
      <BrowserFrame src={main.desktop} domain={main.domain} alt={`Captura de ${main.name}`} priority className="absolute bottom-[6%] left-0 w-[82%]" />
      {phone.mobile && (
        <PhoneFrame src={phone.mobile} alt={`Captura en celular de ${phone.name}`} className="absolute bottom-0 right-[3%] w-[21%] min-w-[78px]" />
      )}
    </div>
  );
}

export function HeroVisual(props: Props) {
  const [quality, setQuality] = useState<SceneQuality | null>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const onReady = useCallback(() => setSceneReady(true), []);

  useEffect(() => {
    if (!HERO_3D_ENABLED) return;
    const start = () => setQuality(detectSceneQuality());
    // Se espera a que el navegador termine la carga inicial para no competir con el contenido.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 600));
    if (document.readyState === "complete") idle(start);
    else window.addEventListener("load", () => idle(start), { once: true });
  }, []);

  // Posición de los paneles en la escena (unidades 3D). En pantallas angostas se acercan al centro.
  const panels: PanelConfig[] = quality?.compact
    ? [
        { image: props.main.desktop, position: [-0.95, -0.55, 0.9], rotationY: 0.32, width: 1.45 },
        { image: props.back.desktop, position: [1.0, 0.65, -0.3], rotationY: -0.36, width: 1.3 },
      ]
    : [
        { image: props.main.desktop, position: [-1.35, -0.4, 0.8], rotationY: 0.36, width: 1.7 },
        { image: props.back.desktop, position: [1.55, 0.6, -0.4], rotationY: -0.4, width: 1.55 },
      ];

  return (
    <div className="relative">
      <div className={`transition-opacity duration-700 ${sceneReady ? "opacity-0" : "opacity-100"}`}>
        <StaticComposition {...props} />
      </div>
      {quality && (
        <div className={`absolute -inset-x-[12%] -inset-y-[16%] transition-opacity duration-1000 [mask-image:radial-gradient(ellipse_at_center,#000_52%,transparent_78%)] ${sceneReady ? "opacity-100" : "opacity-0"}`}>
          <HeroScene quality={quality} panels={panels} onReady={onReady} />
        </div>
      )}
    </div>
  );
}
