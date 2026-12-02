import { Button, Reveal, SectionHeader } from "./ui";
import { ReelPlayer } from "./ReelPlayer";
import { PackageList } from "./catalog/PackageList";
import { showcaseReels } from "@/content/production";
import { getServiceLine } from "@/content/catalog";

/**
 * Producción audiovisual en la página de inicio: galería de Reels propios
 * (cada video se descarga solo al entrar en pantalla) y paquetes del catálogo.
 */
export function Production() {
  const line = getServiceLine("produccion-audiovisual")!;
  return (
    <section id="reels" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            index="05"
            kicker="Producción audiovisual"
            title={<>Reels que hacen <span className="neon-text">visible</span> tu negocio</>}
            text="Reels y videos verticales para Facebook e Instagram con escenas 3D, interfaces en movimiento y transiciones cinematográficas. Estos son nuestros propios Reels; la galería crece con cada servicio nuevo."
          />
          <Button href={`/servicios/${line.slug}/`} variant="ghost" size="sm">Ver servicio completo</Button>
        </div>

        <div className="-mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0">
          {showcaseReels.map((reel, i) => (
            <Reveal key={reel.id} delay={i * 100} className={`w-[68vw] max-w-[300px] shrink-0 snap-center sm:w-auto sm:max-w-none ${i === 1 ? "sm:translate-y-10" : ""}`}>
              <ReelPlayer src={reel.video} poster={reel.poster} title={reel.title} />
              <p className="mt-3 font-mono text-xs text-white/60">{reel.title}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <PackageList line={line} />
        </div>
        <p className="mt-6 text-sm text-white/55">Precios en pesos mexicanos. El alcance final se confirma por escrito antes de iniciar.</p>
      </div>
    </section>
  );
}
