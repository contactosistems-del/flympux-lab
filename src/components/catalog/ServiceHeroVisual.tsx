/* eslint-disable @next/next/no-img-element */
import { BrowserFrame, PhoneFrame } from "../BrowserFrame";
import { ReelPlayer } from "../ReelPlayer";
import { projects } from "@/content/projects";
import { showcaseReels } from "@/content/production";
import type { ServiceLine } from "@/content/catalog";

/**
 * Composición visual principal de cada página de servicio.
 * Cada línea usa una escena distinta, construida con proyectos reales, Reels propios o
 * interfaces dibujadas con CSS/SVG (sin fotografías de stock). Las animaciones usan la clase
 * `loop` dentro de [data-animate] para pausarse fuera de pantalla.
 */
const p = (slug: string) => projects.find((x) => x.slug === slug)!;

function WebScene() {
  return (
    <div className="relative aspect-[10/9]">
      <BrowserFrame src={p("tacos-esmeralda").desktop} domain={p("tacos-esmeralda").domain} alt="Sitio de Tacos Esmeralda" className="absolute right-0 top-0 w-[72%] opacity-80" />
      <BrowserFrame src={p("jfx-seguridad").desktop} domain={p("jfx-seguridad").domain} alt="Sitio de JFX Seguridad" priority className="absolute bottom-[8%] left-0 w-[80%]" />
      <PhoneFrame src={p("nails-glez").mobile!} alt="Sitio de Nails Glez en celular" className="absolute bottom-0 right-[4%] w-[22%] min-w-[80px]" />
    </div>
  );
}

function SocialScene() {
  const tiles = ["tacos-esmeralda", "nails-glez", "elite-spa", "jfx-seguridad", "muestra-mx", "eduworkline"];
  return (
    <div className="relative mx-auto aspect-[10/9] max-w-xl" data-animate>
      <BrowserFrame src={p("tacos-esmeralda").desktop} domain={p("tacos-esmeralda").domain} alt="Página web de un negocio" className="absolute left-0 top-[6%] w-[70%] opacity-70" />
      <div className="absolute right-0 top-0 w-[46%] overflow-hidden rounded-[26px] border-[6px] border-[#1d1f1d] bg-ink shadow-[0_30px_60px_-20px_#000]">
        <div className="flex items-center gap-2 border-b border-line px-3 py-2">
          <img src="/img/flx-logo.webp" alt="" className="h-7 w-7 rounded-full" />
          <span className="font-mono text-[10px] text-white/70">tu.negocio</span>
          <span className="ml-auto rounded-full bg-electric px-2 py-0.5 font-mono text-[9px] text-black">Seguir</span>
        </div>
        <div className="grid grid-cols-3 gap-0.5 p-0.5">
          {tiles.map((t, i) => (
            <img key={t} src={p(t).desktop} alt="" className="appear aspect-square w-full object-cover" style={{ "--d": `${0.15 * i}s` } as React.CSSProperties} />
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 left-[6%] w-[62%] rounded-xl border border-line-strong bg-ink-2 p-3">
        <p className="font-mono text-[10px] text-white/55">Calendario de contenido</p>
        <div className="mt-2 grid grid-cols-7 gap-1">
          {Array.from({ length: 14 }, (_, i) => (
            <span key={i} className={`h-5 rounded ${[1, 3, 5, 8, 10, 12].includes(i) ? "bg-electric/80" : "bg-white/[0.07]"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

function SoftwareScene() {
  return (
    <div className="relative aspect-[10/9]" data-animate>
      <BrowserFrame src={p("eduworkline").desktop} domain={p("eduworkline").domain} alt="Plataforma EduWorkLine" priority className="absolute left-0 top-0 w-[86%]" />
      <div className="absolute bottom-0 right-0 w-[58%] rounded-xl border border-electric/40 bg-ink-2/95 p-4 shadow-[0_0_40px_-12px_rgb(124_255_61/.5)]">
        <p className="font-mono text-[10px] text-white/55">Panel de administración</p>
        <div className="mt-3 flex h-20 items-end gap-2">
          {[40, 65, 50, 85, 70, 95].map((h, i) => (
            <span key={i} className="loop flex-1 origin-bottom rounded-sm bg-electric/80 [animation:bar_2.4s_ease-in-out_infinite]" style={{ height: `${h}%`, animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["Clientes", "Ventas", "Inventario", "Reportes"].map((m) => (
            <span key={m} className="rounded-full border border-line-strong px-2 py-0.5 font-mono text-[10px] text-silver">{m}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function MarketingScene() {
  const days = ["L", "M", "M", "J", "V", "S", "D"];
  return (
    <div className="relative mx-auto max-w-xl rounded-2xl border border-line-strong bg-ink-2 p-5" data-animate>
      <div className="flex items-center justify-between">
        <p className="font-display text-2xl font-semibold uppercase text-white">Plan de contenido</p>
        <span className="font-mono text-[11px] text-electric">Mes en curso</span>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1.5 text-center font-mono text-[10px] text-white/45">
        {days.map((d, i) => <span key={i}>{d}</span>)}
        {Array.from({ length: 28 }, (_, i) => {
          const type = [2, 6, 9, 13, 16, 20, 23, 27].includes(i) ? "post" : [4, 11, 18, 25].includes(i) ? "reel" : "";
          return (
            <span key={i} className={`appear grid aspect-square place-items-center rounded-md ${type === "reel" ? "bg-electric text-black" : type === "post" ? "border border-electric/50 text-electric" : "bg-white/[0.04]"}`}
              style={{ "--d": `${i * 0.04}s` } as React.CSSProperties}>
              {type === "reel" ? "▶" : type === "post" ? "●" : ""}
            </span>
          );
        })}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 font-mono text-[10px] text-white/60">
        <span>● Publicación</span><span className="text-electric">▶ Reel</span><span>Campaña activa</span>
      </div>
    </div>
  );
}

function VideoScene() {
  return (
    <div className="mx-auto grid max-w-lg grid-cols-2 gap-4">
      {showcaseReels.slice(0, 2).map((r, i) => (
        <div key={r.id} className={i === 1 ? "translate-y-10" : ""}>
          <ReelPlayer src={r.video} poster={r.poster} title={r.title} />
        </div>
      ))}
    </div>
  );
}

function DesignScene() {
  return (
    <div className="relative mx-auto aspect-square max-w-md" data-animate>
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <g stroke="rgb(255 255 255 / .12)" fill="none">
          <circle cx="200" cy="170" r="130" /><circle cx="200" cy="170" r="90" strokeDasharray="4 6" />
          <line x1="40" y1="170" x2="360" y2="170" /><line x1="200" y1="20" x2="200" y2="320" />
          <line x1="80" y1="50" x2="320" y2="290" /><line x1="320" y1="50" x2="80" y2="290" />
        </g>
        <circle cx="200" cy="170" r="130" fill="none" stroke="#7cff3d" strokeWidth="2" strokeDasharray="820" strokeDashoffset="820" className="loop" style={{ animation: "dash 4s ease-in-out infinite alternate" }} />
      </svg>
      <img src="/img/flx-logo-hero.webp" alt="Logotipo de FLYMPUX LAB" className="absolute left-1/2 top-[42%] w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <div className="absolute inset-x-0 bottom-0 grid grid-cols-4 gap-2">
        {[["#060706", "Grafito"], ["#7cff3d", "Neón"], ["#cfd5d1", "Plata"], ["#ffffff", "Blanco"]].map(([c, n]) => (
          <div key={c} className="rounded-lg border border-line-strong p-2">
            <span className="block h-8 rounded" style={{ background: c }} />
            <span className="mt-1 block font-mono text-[10px] text-white/60">{n}</span>
            <span className="block font-mono text-[10px] text-white/40">{c.toUpperCase()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PhotoScene() {
  return (
    <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-2xl border border-line-strong" data-animate>
      {/* Luz suave abstracta (sin fotografías de stock): las sesiones reales se agregan en el portafolio. */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgb(255_255_255/.18),transparent_35%),radial-gradient(circle_at_70%_60%,rgb(124_255_61/.22),transparent_40%),radial-gradient(circle_at_50%_90%,rgb(207_213_209/.12),transparent_45%),#070807]" />
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
        {Array.from({ length: 9 }, (_, i) => <span key={i} className="border border-white/[0.06]" />)}
      </div>
      {[["left-5 top-5", "border-l-2 border-t-2"], ["right-5 top-5", "border-r-2 border-t-2"], ["bottom-5 left-5", "border-b-2 border-l-2"], ["bottom-5 right-5", "border-b-2 border-r-2"]].map(([pos, b]) => (
        <span key={pos} className={`absolute h-8 w-8 border-electric ${pos} ${b}`} />
      ))}
      <span className="loop absolute left-[38%] top-[40%] h-14 w-14 border-2 border-electric [animation:pop_2.4s_ease-in-out_infinite]" />
      <div className="absolute inset-x-5 bottom-14 flex justify-between font-mono text-[11px] text-white/70">
        <span>f/1.8</span><span>1/250</span><span>ISO 200</span><span className="text-electric">● REC</span>
      </div>
      <p className="absolute left-5 top-14 font-display text-3xl font-semibold uppercase text-white/90">Tu sesión,<br />tu lugar</p>
    </div>
  );
}

function CamerasScene() {
  const scenes = ["Acceso principal", "Patio", "Estacionamiento", "Recepción"];
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-line-strong bg-black p-3" data-animate>
      <div className="grid grid-cols-2 gap-2">
        {scenes.map((s, i) => (
          <div key={s} className="relative aspect-video overflow-hidden rounded-lg bg-[#050806]">
            <svg viewBox="0 0 160 90" className="absolute inset-0 h-full w-full" aria-hidden>
              <g stroke="rgb(124 255 61 / .35)" fill="none">
                {i === 0 && <><rect x="60" y="20" width="40" height="60" /><line x1="0" y1="80" x2="160" y2="80" /><circle cx="94" cy="52" r="2" /></>}
                {i === 1 && <><path d="M0 70 L50 40 L110 40 L160 70" /><line x1="80" y1="40" x2="80" y2="85" /><circle cx="130" cy="28" r="10" /></>}
                {i === 2 && <><line x1="20" y1="85" x2="60" y2="30" /><line x1="140" y1="85" x2="100" y2="30" /><rect x="66" y="46" width="28" height="16" rx="3" /></>}
                {i === 3 && <><rect x="30" y="50" width="100" height="16" /><line x1="0" y1="66" x2="160" y2="66" /><rect x="70" y="20" width="20" height="24" /></>}
              </g>
            </svg>
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(255_255_255/.03)_0_1px,transparent_1px_3px)]" />
            <span className="absolute left-2 top-1.5 font-mono text-[9px] text-white/75">CAM 0{i + 1} · {s}</span>
            <span className="loop absolute right-2 top-2 h-2 w-2 rounded-full bg-electric [animation:blink_1.2s_steps(1)_infinite]" />
          </div>
        ))}
      </div>
      <p className="mt-3 flex justify-between font-mono text-[10px] text-white/50"><span>Vista en vivo desde tu celular</span><span className="text-electric">● Grabando</span></p>
    </div>
  );
}

function SupportScene() {
  const reel = showcaseReels.find((r) => r.id === "reel-04");
  return (
    <div className="relative mx-auto max-w-sm">
      {reel && <ReelPlayer src={reel.video} poster={reel.poster} title={reel.title} />}
    </div>
  );
}

export function ServiceHeroVisual({ visual }: { visual: ServiceLine["visual"] }) {
  switch (visual) {
    case "web": return <WebScene />;
    case "social": return <SocialScene />;
    case "software": return <SoftwareScene />;
    case "marketing": return <MarketingScene />;
    case "video": return <VideoScene />;
    case "design": return <DesignScene />;
    case "photo": return <PhotoScene />;
    case "cameras": return <CamerasScene />;
    case "support": return <SupportScene />;
  }
}
