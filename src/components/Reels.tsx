"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Button, SectionHeader } from "./ui";
import { reels, reelPackages, type Reel } from "@/content/reels";
import { waLink } from "@/lib/site";

const formatMXN = (value: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(value);

/** Código de tiempo estilo editor: 00:00:SS:FF a 30 fps. */
const timecode = (t: number) => {
  const s = Math.floor(t);
  const f = Math.floor((t - s) * 30);
  return `00:00:${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
};

function ReelCard({ reel, index, onOpen }: { reel: Reel; index: number; onOpen: (r: Reel) => void }) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [time, setTime] = useState(0);

  // Reproduce solo mientras la tarjeta está en pantalla (ahorra datos y batería en celular).
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.45 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  // Inclinación 3D siguiendo el puntero (solo en dispositivos con mouse).
  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cardRef.current.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
    cardRef.current.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
    cardRef.current.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    cardRef.current?.style.setProperty("--rx", "0deg");
    cardRef.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="reel-stage snap-center">
      <button
        ref={cardRef}
        type="button"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={() => onOpen(reel)}
        aria-label={`Ver Reel: ${reel.title}`}
        className="reel-card group relative block aspect-[9/16] w-full overflow-hidden rounded-[18px] border border-line-strong bg-ink-2 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric"
      >
        <video
          ref={videoRef}
          src={reel.src}
          poster={reel.poster}
          muted
          loop
          playsInline
          preload="metadata"
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Brillo que sigue al puntero y viñeta para dar profundidad */}
        <span className="reel-glare pointer-events-none absolute inset-0" aria-hidden />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-black/40" aria-hidden />

        {/* Interfaz de editor */}
        <span className="absolute inset-x-3 top-3 flex items-center justify-between font-mono text-[10.5px] text-white/75">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-electric shadow-[0_0_8px_rgb(124_255_61/.9)]" aria-hidden />
            R{String(index + 1).padStart(2, "0")}
          </span>
          <span>9:16 · 30 fps</span>
        </span>

        <span className="absolute inset-x-3 bottom-3">
          <span className="block text-[12px] font-medium text-electric">{reel.tag}</span>
          <span className="mt-0.5 block font-display text-[19px] font-normal leading-[1.15] tracking-[-0.01em] text-white">{reel.title}</span>
          <span className="mt-3 flex items-center justify-between font-mono text-[10px] text-white/60">
            <span>{timecode(time)}</span>
            <span>{timecode(reel.duration)}</span>
          </span>
          <span className="mt-1.5 block h-[3px] overflow-hidden rounded-full bg-white/15" aria-hidden>
            <span className="block h-full bg-electric" style={{ width: `${Math.min(100, (time / reel.duration) * 100)}%` }} />
          </span>
        </span>

        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100" aria-hidden>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z" /></svg>
        </span>
      </button>
    </div>
  );
}

export function Reels() {
  const [open, setOpen] = useState<Reel | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="reels" className="relative overflow-hidden border-b border-line py-24 sm:py-32">
            <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          kicker="Producción de Reels"
          title={<>Reels que detienen el scroll</>}
          text="Videos verticales con escenas 3D cinematográficas para Facebook e Instagram. Estos son algunos de los que hemos producido."
        />
      </div>

      {/* Portafolio: carrusel en celular, fila en computadora */}
      <div className="reel-row relative mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 sm:px-8 lg:mx-auto lg:grid lg:max-w-7xl lg:grid-cols-5 lg:gap-5 lg:overflow-visible">
        {reels.map((reel, i) => (
          <ReelCard key={reel.id} reel={reel} index={i} onOpen={setOpen} />
        ))}
      </div>

      {/* Paquetes: dos columnas con el precio como protagonista */}
      <div className="relative mx-auto mt-16 max-w-7xl px-5 sm:px-8">
        <div className="grid border-t border-line sm:grid-cols-2">
          {reelPackages.map((pkg, i) => (
            <article key={pkg.id} className={`flex flex-col border-b border-line py-10 sm:pb-12 ${i ? "sm:border-l sm:pl-10" : "sm:pr-10"}`}>
              <h3 className="text-[15px] text-silver-2">{pkg.reels} Reels de hasta {pkg.maxSeconds} segundos</h3>
              <p className="mt-5 flex items-baseline gap-2 font-display font-light leading-none tracking-[-0.035em] text-white">
                <span className="text-[clamp(56px,7vw,88px)]">{formatMXN(pkg.price)}</span>
                <span className="text-[14px] font-normal tracking-normal text-white/45">MXN</span>
              </p>
              <ul className="mt-7 space-y-2 text-[15px] leading-[1.5] text-white/85">
                {["Formato vertical 9:16", `Hasta ${pkg.maxSeconds} segundos cada uno`, "Listos para Facebook e Instagram"].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-electric" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <Button
                  href={waLink(`Hola Flympux LAB, quiero cotizar el paquete de ${pkg.reels} Reels de hasta ${pkg.maxSeconds} segundos (${formatMXN(pkg.price)}).`)}
                  external
                  variant={pkg.featured ? "primary" : "ghost"}
                  icon="whatsapp"
                  size="sm"
                >
                  Cotizar por WhatsApp
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Visor a pantalla completa */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Reel: ${open.title}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setOpen(null)}
        >
          <div className="relative h-full max-h-[92vh] aspect-[9/16] max-w-full" onClick={(e) => e.stopPropagation()}>
            <video src={open.src} poster={open.poster} autoPlay controls playsInline loop className="h-full w-full rounded-2xl border border-line-strong bg-black object-contain" />
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Cerrar"
              className="absolute -top-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-ink text-white hover:border-electric"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
