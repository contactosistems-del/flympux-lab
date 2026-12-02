"use client";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdditiveBlending, type Group } from "three";
import { ParticleCore } from "./ParticleCore";
import { ProjectPanels, type PanelConfig } from "./ProjectPanels";
import type { SceneQuality } from "./quality";

/**
 * Escena 3D del Hero: núcleo de partículas, paneles con proyectos reales,
 * retícula en perspectiva y partículas de ambiente.
 *
 * Variantes:
 * - "full": escritorio, con paneles de proyectos junto al titular.
 * - "backdrop": celular, solo núcleo y retícula como fondo del titular (sin paneles, para no competir con el texto).
 *
 * Rendimiento:
 * - El render se detiene cuando el Hero sale de pantalla (frameloop "never").
 * - La densidad de píxeles y el número de partículas dependen de `quality`.
 * - El lienzo no recibe eventos: el texto y los botones del Hero siguen siendo clicables.
 */

/** Duración de la animación de entrada en segundos. */
const INTRO_SECONDS = 1.6;

function Dust({ count }: { count: number }) {
  const positions = useMemo(() => {
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      data.set([(Math.random() - 0.5) * 9, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 6 - 1], i * 3);
    }
    return data;
  }, [count]);
  const ref = useRef<Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.02;
  });
  return (
    <group ref={ref}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#9dff6b" size={0.018} transparent opacity={0.6} depthWrite={false} blending={AdditiveBlending} />
      </points>
    </group>
  );
}

function Rig({ children, pointerParallax, introProgress, onReady }: {
  children: React.ReactNode;
  pointerParallax: boolean;
  introProgress: { current: number };
  onReady: () => void;
}) {
  const group = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const started = useRef<number | null>(null);

  useEffect(() => {
    onReady();
    if (!pointerParallax) return;
    // Se escucha en window porque el lienzo no recibe eventos (pointer-events: none).
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerParallax, onReady]);

  useFrame(({ clock }) => {
    if (started.current === null) started.current = clock.elapsedTime;
    const t = Math.min(1, (clock.elapsedTime - started.current) / INTRO_SECONDS);
    introProgress.current = 1 - Math.pow(1 - t, 3);

    if (!group.current) return;
    // Sin cursor (celular), la escena oscila lentamente por sí sola.
    const targetY = pointerParallax ? pointer.current.x * 0.28 : Math.sin(clock.elapsedTime * 0.25) * 0.22;
    const targetX = pointerParallax ? pointer.current.y * 0.12 : 0;
    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.05;
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.05;
  });

  return <group ref={group}>{children}</group>;
}

export default function HeroScene({ quality, panels = [], variant = "full", onReady }: {
  quality: SceneQuality;
  panels?: PanelConfig[];
  variant?: "full" | "backdrop";
  /** Se llama cuando la escena ya dibujó su primer cuadro (para el fundido con la versión estática). */
  onReady: () => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const introProgress = useRef(0);
  const dpr = Math.min(quality.maxDpr, typeof window === "undefined" ? 1 : window.devicePixelRatio);

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="pointer-events-none absolute inset-0" aria-hidden>
      <Canvas
        dpr={dpr}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0.3, variant === "backdrop" ? 6.6 : 6.9], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={["#060706", 5.5, 13]} />
        <Suspense fallback={null}>
          <Rig pointerParallax={quality.pointerParallax} introProgress={introProgress} onReady={onReady}>
            <group position={variant === "backdrop" ? [0.6, 0.7, 0] : [0, 0, 0]}>
              <ParticleCore count={quality.coreParticles} pixelRatio={dpr} introProgress={introProgress} />
            </group>
            {variant === "full" && <ProjectPanels panels={panels} introProgress={introProgress} />}
            <Dust count={quality.dustParticles} />
            <gridHelper args={[30, 40, "#2f7d18", "#173d0c"]} position={[0, -1.75, 0]} />
          </Rig>
        </Suspense>
      </Canvas>
    </div>
  );
}
