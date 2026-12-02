/**
 * Ilustración animada de cada línea de servicio (SVG + CSS), identificada por `visual` en src/content/catalog.ts.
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

function Play() {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      <rect x="44" y="4" width="46" height="82" rx="8" fill="none" stroke={LINE} strokeWidth="2" />
      <path d="M61 34l14 11-14 11z" fill={NEON} className="loop" style={{ transformOrigin: "67px 45px", transformBox: "fill-box", animation: "pop 1.6s ease-in-out infinite" }} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={100 + i * 13} y="30" width="8" height="30" rx="2" fill={i === 1 ? NEON : LINE}
          className="loop" style={{ transformOrigin: `0 45px`, animation: `bar 1.4s ease-in-out ${i * 0.15}s infinite` }} />
      ))}
    </svg>
  );
}

function Design() {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      <circle cx="52" cy="45" r="30" fill="none" stroke={LINE} />
      <circle cx="52" cy="45" r="18" fill="none" stroke={LINE} strokeDasharray="3 3" />
      <line x1="12" y1="45" x2="92" y2="45" stroke={LINE} /><line x1="52" y1="6" x2="52" y2="84" stroke={LINE} />
      <path d="M36 60 L52 26 L68 60" fill="none" stroke={NEON} strokeWidth="3" strokeLinejoin="round"
        strokeDasharray="90" strokeDashoffset="90" className="loop" style={{ animation: "dash 2.6s ease-in-out infinite" }} />
      {["#060706", NEON, "#cfd5d1", "#ffffff"].map((c, i) => (
        <rect key={c} x={104 + (i % 2) * 24} y={22 + Math.floor(i / 2) * 24} width="20" height="20" rx="4" fill={c} stroke={LINE} />
      ))}
    </svg>
  );
}

function Aperture() {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      {[[30, 14], [130, 14], [30, 76], [130, 76]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y + (y < 45 ? 10 : -10)} V${y} H${x + (x < 80 ? 10 : -10)}`} fill="none" stroke={NEON} strokeWidth="2.5" />
      ))}
      <circle cx="80" cy="45" r="20" fill="none" stroke={LINE} strokeWidth="2" />
      <rect x="72" y="37" width="16" height="16" fill="none" stroke={NEON} strokeWidth="2"
        className="loop" style={{ transformOrigin: "80px 45px", transformBox: "view-box", animation: "pop 2s ease-in-out infinite" }} />
      <text x="34" y="62" fill="rgb(255 255 255 / .5)" fontFamily="monospace" fontSize="8">f/1.8</text>
    </svg>
  );
}

function Camera() {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={10 + (i % 2) * 52} y={8 + Math.floor(i / 2) * 38} width="48" height="34" rx="3" fill="rgb(255 255 255 / .04)" stroke={LINE} />
      ))}
      <circle cx="18" cy="15" r="2.5" fill={NEON} className="loop" style={{ animation: "blink 1.2s steps(1) infinite" }} />
      <path d="M118 30h26l6 6v14h-32z" fill="none" stroke={NEON} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="128" cy="43" r="5" fill="none" stroke={NEON} strokeWidth="2" />
      <line x1="134" y1="50" x2="134" y2="66" stroke={LINE} strokeWidth="3" />
    </svg>
  );
}

/** Ilustración por tipo de composición (ver `visual` en src/content/catalog.ts). */
const visuals: Record<string, () => React.JSX.Element> = {
  web: Browser,
  social: Phone,
  software: Dashboard,
  marketing: Flow,
  video: Play,
  design: Design,
  photo: Aperture,
  cameras: Camera,
  support: Pulse,
  code: Code,
  store: Store,
};
export function ServiceVisual({ id }: { id: string }) {
  const Visual = visuals[id] ?? Code;
  return (
    <div className="h-20 w-full max-w-[200px]" data-animate>
      <Visual />
    </div>
  );
}
