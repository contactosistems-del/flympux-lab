"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, Color, type Points, type ShaderMaterial } from "three";

/**
 * Núcleo de partículas: puntos distribuidos sobre una esfera (espiral de Fibonacci)
 * que "respiran" con una onda suave, más un anillo orbital que gira en sentido contrario.
 * Se dibuja con un shader propio para obtener puntos redondos con brillo sin texturas externas.
 */

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScale;
  uniform float uPixelRatio;
  attribute float aPhase;
  varying float vIntensity;

  void main() {
    // Desplazamiento radial: cada punto oscila con su propia fase.
    float wave = sin(uTime * 1.2 + aPhase * 6.2831) * 0.06 + sin(uTime * 0.5 + position.y * 3.0) * 0.04;
    vec3 displaced = position * (1.0 + wave) * uScale;
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Tamaño con perspectiva: los puntos cercanos se ven más grandes.
    gl_PointSize = (2.2 + aPhase * 2.0) * uPixelRatio * (6.0 / -mvPosition.z);
    vIntensity = 0.55 + 0.45 * sin(uTime * 2.0 + aPhase * 12.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  varying float vIntensity;

  void main() {
    // Punto redondo con caída suave hacia el borde.
    float d = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.0, d);
    vec3 color = mix(uColor, vec3(1.0), smoothstep(0.25, 0.0, d) * 0.6);
    gl_FragColor = vec4(color, alpha * vIntensity);
  }
`;

function fibonacciSphere(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    positions.set([Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius], i * 3);
    phases[i] = Math.random();
  }
  return { positions, phases };
}

function ring(count: number, radius: number, thickness: number) {
  const positions = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const r = radius + (Math.random() - 0.5) * thickness;
    positions.set([Math.cos(angle) * r, (Math.random() - 0.5) * thickness * 0.4, Math.sin(angle) * r], i * 3);
    phases[i] = Math.random();
  }
  return { positions, phases };
}

function ParticleField({ positions, phases, color, pixelRatio, introProgress }: {
  positions: Float32Array;
  phases: Float32Array;
  color: string;
  pixelRatio: number;
  introProgress: { current: number };
}) {
  const material = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uScale: { value: 0 }, uPixelRatio: { value: pixelRatio }, uColor: { value: new Color(color) } }),
    [pixelRatio, color],
  );

  useFrame(({ clock }) => {
    if (!material.current) return;
    material.current.uniforms.uTime.value = clock.elapsedTime;
    material.current.uniforms.uScale.value = introProgress.current;
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}

export function ParticleCore({ count, pixelRatio, introProgress }: {
  count: number;
  pixelRatio: number;
  /** Progreso de la animación de entrada (0 a 1), compartido por toda la escena. */
  introProgress: { current: number };
}) {
  const sphere = useMemo(() => fibonacciSphere(count, 1.15), [count]);
  const orbit = useMemo(() => ring(Math.round(count * 0.35), 1.85, 0.18), [count]);
  const sphereRef = useRef<Points>(null);
  const orbitRef = useRef<Points>(null);

  useFrame((_, delta) => {
    if (sphereRef.current) sphereRef.current.rotation.y += delta * 0.12;
    if (orbitRef.current) orbitRef.current.rotation.y -= delta * 0.25;
  });

  return (
    <group>
      <group ref={sphereRef}>
        <ParticleField {...sphere} color="#7cff3d" pixelRatio={pixelRatio} introProgress={introProgress} />
      </group>
      <group rotation={[0.35, 0, -0.18]}>
        <group ref={orbitRef}>
          <ParticleField {...orbit} color="#b8ff8f" pixelRatio={pixelRatio} introProgress={introProgress} />
        </group>
      </group>
    </group>
  );
}
