/**
 * Ilustración animada de cada servicio (SVG + CSS), identificada por el `id` de src/content/services.ts.
 * Las animaciones usan la clase `loop`: solo corren mientras la tarjeta está en pantalla (data-animate).
 * Para un servicio nuevo, agrega su caso aquí; si no existe, se muestra la ilustración de código.
 */
const NEON = "#7cff3d";
const LINE = "rgb(255 255 255 / .14)";

function Code() {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      <text x="10" y="54" fill={NEON} fontFamily="monospace" fontSize="34">{"</>"}</text>
      {[0, 1, 2].map((i) => (
        <rect key={i} x="92" y={24 + i * 16} height="6" rx="3" fill={i === 1 ? NEON : LINE} width={i === 1 ? 52 : 40}
          className="loop" style={{ transformOrigin: "92px 0", animation: `bar 2.4s ease-in-out ${i * 0.3}s infinite` }} />
      ))}
    </svg>
  );
}

function Browser() {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      <rect x="8" y="6" width="144" height="78" rx="6" fill="none" stroke={LINE} />
      <line x1="8" y1="18" x2="152" y2="18" stroke={LINE} />
      {[
        { x: 16, y: 26, w: 70, h: 10 },
        { x: 16, y: 42, w: 50, h: 6 },
        { x: 16, y: 54, w: 32, h: 10, neon: true },
        { x: 96, y: 26, w: 48, h: 50 },
      ].map((b, i) => (
        <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="2" fill={b.neon ? NEON : LINE}
          className="loop" style={{ animation: `blink 3.2s ease-in-out ${i * 0.35}s infinite` }} />
      ))}
    </svg>
  );
}

function Store() {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={10 + i * 34} y="16" width="28" height="36" rx="4" fill="none" stroke={LINE} />
      ))}
      <g className="loop" style={{ transformOrigin: "130px 40px", transformBox: "fill-box", animation: "pop 1.8s ease-in-out infinite" }}>
        <path d="M118 30h6l5 20h18l4-14h-24" fill="none" stroke={NEON} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="133" cy="58" r="3" fill={NEON} />
        <circle cx="145" cy="58" r="3" fill={NEON} />
      </g>
      <rect x="10" y="64" width="96" height="6" rx="3" fill={LINE} />
    </svg>
  );
}

function Dashboard() {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      <line x1="12" y1="78" x2="150" y2="78" stroke={LINE} />
      {[30, 52, 40, 64, 46, 58].map((h, i) => (
        <rect key={i} x={18 + i * 22} y={78 - h} width="12" height={h} rx="2" fill={i === 3 ? NEON : LINE}
          className="loop" style={{ transformOrigin: `0 78px`, animation: `bar 2.6s ease-in-out ${i * 0.2}s infinite` }} />
      ))}
    </svg>
  );
}

function Phone() {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      <rect x="60" y="4" width="40" height="82" rx="8" fill="none" stroke={LINE} strokeWidth="2" />
      <clipPath id="phone-screen"><rect x="64" y="12" width="32" height="66" rx="3" /></clipPath>
      <g clipPath="url(#phone-screen)">
        <g className="loop" style={{ animation: "slide-screens 5s ease-in-out infinite" }}>
          <rect x="64" y="12" width="32" height="20" fill={NEON} opacity=".85" />
          <rect x="66" y="38" width="28" height="6" rx="2" fill={LINE} />
          <rect x="66" y="50" width="20" height="6" rx="2" fill={LINE} />
          <rect x="96" y="12" width="32" height="66" fill="rgb(255 255 255 / .06)" />
          <circle cx="112" cy="36" r="9" fill="none" stroke={NEON} strokeWidth="2" />
          <rect x="100" y="54" width="24" height="6" rx="2" fill={LINE} />
        </g>
      </g>
    </svg>
  );
}

function Flow() {
  const nodes = [20, 80, 140];
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      <line x1="20" y1="45" x2="140" y2="45" stroke={LINE} strokeWidth="2" />
      {nodes.map((x, i) => (
        <circle key={x} cx={x} cy="45" r="9" fill="#0c0e0c" stroke={i === 1 ? NEON : LINE} strokeWidth="2" />
      ))}
      <circle r="4" cy="45" fill={NEON}>
        <animate attributeName="cx" values="20;140" dur="2.2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

function Pulse() {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      <path d="M8 50h36l8-22 12 44 10-30 6 8h72" fill="none" stroke={NEON} strokeWidth="2.5" strokeLinejoin="round"
        strokeDasharray="220" strokeDashoffset="220" className="loop" style={{ animation: "dash 2.4s ease-in-out infinite" }} />
      <text x="112" y="34" fill="rgb(255 255 255 / .55)" fontFamily="monospace" fontSize="10">en línea</text>
    </svg>
  );
}

const visuals: Record<string, () => React.JSX.Element> = {
  software: Code,
  web: Browser,
  ecommerce: Store,
  sistemas: Dashboard,
  apps: Phone,
  automatizacion: Flow,
  mantenimiento: Pulse,
};

export function ServiceVisual({ id }: { id: string }) {
  const Visual = visuals[id] ?? Code;
  return (
    <div className="h-20 w-full max-w-[200px]" data-animate>
      <Visual />
    </div>
  );
}
