"use client";
import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { BrowserFrame, PhoneFrame } from "./BrowserFrame";
import { useSceneQuality } from "./three/useSceneQuality";
import type { PanelConfig } from "./three/ProjectPanels";
import type { Project } from "@/content/projects";

/**
 * Parte visual del Hero.
 *
 * 1. Siempre se entrega primero la composición estática con capturas reales (SEO, carga rápida, sin JavaScript).
 * 2. En escritorio, si el 3D está activo (src/lib/features.ts) y el equipo lo soporta, la escena con
 *    paneles reemplaza a la composición con un fundido. En celular la composición estática se conserva
 *    y la escena se muestra como fondo del titular (ver HeroBackdrop).
 */
const HeroScene = dynamic(() => import("./three/HeroScene"), { ssr: false });

type Props = { main: Project; back: Project; phone: Project };

const PANELS = (main: Project, back: Project): PanelConfig[] => [
  { image: main.desktop, position: [-1.35, -0.4, 0.8], rotationY: 0.36, width: 1.7 },
  { image: back.desktop, position: [1.55, 0.6, -0.4], rotationY: -0.4, width: 1.55 },
];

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
  const quality = useSceneQuality();
  const [sceneReady, setSceneReady] = useState(false);
  const onReady = useCallback(() => setSceneReady(true), []);
  const showScene = quality !== null && !quality.compact;

  return (
    <div className="relative">
      <div className={`transition-opacity duration-700 ${showScene && sceneReady ? "opacity-0" : "opacity-100"}`}>
        <StaticComposition {...props} />
      </div>
      {showScene && (
        <div className={`absolute -inset-x-[12%] -inset-y-[16%] transition-opacity duration-1000 [mask-image:radial-gradient(ellipse_at_center,#000_52%,transparent_78%)] ${sceneReady ? "opacity-100" : "opacity-0"}`}>
          <HeroScene quality={quality} panels={PANELS(props.main, props.back)} onReady={onReady} />
        </div>
      )}
    </div>
  );
}

/**
 * Fondo 3D del titular en pantallas angostas: solo núcleo de partículas y retícula,
 * atenuado y desvanecido hacia abajo para conservar la legibilidad del texto y los botones.
 */
export function HeroBackdrop() {
  const quality = useSceneQuality();
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  if (!quality?.compact) return null;

  return (
    <div
      className={`absolute inset-x-0 top-0 -z-10 h-[700px] transition-opacity duration-1000 [mask-image:linear-gradient(#000_45%,transparent_95%)] lg:hidden ${ready ? "opacity-80" : "opacity-0"}`}
      aria-hidden
    >
      <HeroScene quality={quality} variant="backdrop" onReady={onReady} />
    </div>
  );
}
