import { Reveal } from "./ui";

/**
 * Banda "Así construimos": escena animada del trabajo del estudio.
 * Editor que escribe código, terminal que compila y publica, y un prototipo que se arma con
 * cursores de colaboración identificados por rol (sin personas ni nombres inventados).
 * Las animaciones arrancan al entrar en pantalla (data-animate) y se pausan fuera de ella.
 */
const codeLines: { text: string; indent?: number; accent?: boolean }[] = [
  { text: "export function Cotizador({ paquete }) {" },
  { text: "const total = calcularTotal(paquete);", indent: 1 },
  { text: "const pdf = generarPDF(paquete, total);", indent: 1 },
  { text: "notificarCliente(pdf);", indent: 1, accent: true },
  { text: "return <Resumen total={total} />;", indent: 1 },
  { text: "}" },
];

const terminal = [
  { text: "$ npm run build", ok: "Compilado" },
  { text: "$ npm test", ok: "Pruebas superadas" },
  { text: "$ desplegar --produccion", ok: "Sitio en línea" },
];

/** Tiempo (s) en que cada línea de código empieza a escribirse. */
const lineDelay = (i: number) => 0.3 + i * 0.75;
const CODE_DONE = lineDelay(codeLines.length);

export function LiveStudio() {
  return (
    <section aria-labelledby="estudio-titulo" className="overflow-hidden border-b border-line py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="font-mono text-[13px] text-electric">Así construimos</p>
          <h2 id="estudio-titulo" className="mt-4 font-display text-[clamp(36px,4.6vw,64px)] font-semibold uppercase leading-[0.95] text-white">
            Del código al producto <span className="neon-text">en movimiento</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-silver-2">
            Diseño, desarrollo, pruebas y publicación trabajando en conjunto en cada proyecto.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.15fr_1fr]" data-animate>
          {/* Editor de código */}
          <Reveal className="overflow-hidden rounded-2xl border border-line-strong bg-ink-2">
            <div className="flex items-center gap-2 border-b border-line px-4 py-2.5 font-mono text-[11px] text-white/55">
              <span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-electric/80" />
              <span className="ml-2">cotizador.tsx</span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-6 text-silver sm:p-5 sm:text-sm sm:leading-7">
              {codeLines.map((line, i) => (
                <div key={i} className="flex">
                  <span className="w-7 shrink-0 select-none text-white/30">{i + 1}</span>
                  <span style={{ paddingLeft: `${(line.indent ?? 0) * 2}ch` }}>
                    <span
                      className={`type-line ${line.accent ? "text-electric" : ""}`}
                      style={{ "--n": line.text.length, "--d": `${lineDelay(i)}s` } as React.CSSProperties}
                    >
                      {line.text}
                    </span>
                    {i === codeLines.length - 1 && <span className="caret" />}
                  </span>
                </div>
              ))}
            </pre>
          </Reveal>

          <div className="grid gap-4">
            {/* Terminal */}
            <Reveal delay={120} className="rounded-2xl border border-line-strong bg-black p-5 font-mono text-[13px] leading-7">
              {terminal.map((line, i) => (
                <div key={line.text} className="appear" style={{ "--d": `${CODE_DONE + i * 0.9}s` } as React.CSSProperties}>
                  <span className="text-white/70">{line.text}</span>
                  <span className="ml-3 text-electric">✓ {line.ok}</span>
                </div>
              ))}
            </Reveal>

            {/* Prototipo con cursores de colaboración */}
            <Reveal delay={200} className="relative overflow-hidden rounded-2xl border border-line-strong bg-ink-2 p-5">
              <div className="grid grid-cols-[1.4fr_1fr] gap-3">
                <div className="appear h-16 rounded-lg bg-white/[0.07]" style={{ "--d": "0.4s" } as React.CSSProperties} />
                <div className="appear h-16 rounded-lg border border-electric/40 bg-electric/10" style={{ "--d": "0.9s" } as React.CSSProperties} />
                <div className="appear h-3 rounded bg-white/[0.08]" style={{ "--d": "1.3s" } as React.CSSProperties} />
                <div className="appear h-3 rounded bg-white/[0.08]" style={{ "--d": "1.5s" } as React.CSSProperties} />
                <div className="appear col-span-2 h-9 w-36 rounded-full bg-electric" style={{ "--d": "1.9s" } as React.CSSProperties} />
              </div>
              <span className="loop pointer-events-none absolute left-[18%] top-[22%] [animation:drift_7s_ease-in-out_infinite]" aria-hidden>
                <Cursor color="#7cff3d" label="Diseño" />
              </span>
              <span className="loop pointer-events-none absolute left-[55%] top-[45%] [animation:drift_9s_ease-in-out_-3s_infinite_reverse]" aria-hidden>
                <Cursor color="#cfd5d1" label="Desarrollo" />
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Cursor({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-start gap-1">
      <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden><path d="M1 1l12 7-5 1.5L5.5 16z" fill={color} /></svg>
      <span className="mt-3 rounded px-1.5 py-0.5 font-mono text-[11px] text-black" style={{ background: color }}>{label}</span>
    </span>
  );
}
