"use client";
import { useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { EdgesGeometry, PlaneGeometry, SRGBColorSpace, TextureLoader, type Group, type MeshBasicMaterial } from "three";

/**
 * Paneles flotantes con capturas reales de proyectos.
 * Cada panel entra con un retraso escalonado y flota con un movimiento suave e independiente.
 */
export type PanelConfig = {
  /** Ruta pública de la captura (src/content/projects.ts). */
  image: string;
  position: [number, number, number];
  rotationY: number;
  /** Ancho del panel en unidades de escena; la altura respeta la proporción 16:10. */
  width: number;
};

const ASPECT = 10 / 16;

function Panel({ config, index, introProgress }: { config: PanelConfig; index: number; introProgress: { current: number } }) {
  const texture = useLoader(TextureLoader, config.image);
  texture.colorSpace = SRGBColorSpace;

  const geometry = useMemo(() => new PlaneGeometry(config.width, config.width * ASPECT), [config.width]);
  const edges = useMemo(() => new EdgesGeometry(geometry), [geometry]);
  const group = useRef<Group>(null);
  const material = useRef<MeshBasicMaterial>(null);

  useFrame(({ clock }) => {
    if (!group.current || !material.current) return;
    // Entrada escalonada: cada panel arranca un poco después del anterior.
    const t = Math.min(1, Math.max(0, introProgress.current * 1.6 - index * 0.25));
    const eased = 1 - Math.pow(1 - t, 3);
    const float = Math.sin(clock.elapsedTime * 0.8 + index * 1.7) * 0.06;
    group.current.position.set(config.position[0], config.position[1] + float, config.position[2] - (1 - eased) * 3);
    material.current.opacity = eased * 0.92;
  });

  return (
    <group ref={group} rotation={[0, config.rotationY, 0]}>
      <mesh geometry={geometry}>
        <meshBasicMaterial ref={material} map={texture} transparent toneMapped={false} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#7cff3d" transparent opacity={0.55} />
      </lineSegments>
    </group>
  );
}

export function ProjectPanels({ panels, introProgress }: { panels: PanelConfig[]; introProgress: { current: number } }) {
  return (
    <>
      {panels.map((panel, i) => (
        <Panel key={panel.image} config={panel} index={i} introProgress={introProgress} />
      ))}
    </>
  );
}
