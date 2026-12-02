import { Button, Reveal, SectionHeader } from "./ui";
import { ReelPlayer } from "./ReelPlayer";
import { productionPackages, showcaseReels } from "@/content/production";
import { waLink } from "@/lib/site";

const formatMXN = (value: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(value);

/** Línea comercial de producción audiovisual: Reels propios como muestra, paquetes y cotización por WhatsApp. */
export function Production() {
  return (
    <section id="reels" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <SectionHeader
            kicker="Producción audiovisual"
            title={<>Reels que hacen <span className="neon-text">visible</span> tu negocio</>}
            text="Producimos Reels y videos verticales para Facebook e Instagram con escenas 3D, interfaces en movimiento y transiciones cinematográficas. Estos son nuestros propios Reels."
          />
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {showcaseReels.map((reel, i) => (
              <Reveal key={reel.id} delay={i * 120} className={i === 1 ? "translate-y-10" : ""}>
                <ReelPlayer src={reel.video} poster={reel.poster} title={reel.title} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-24 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {productionPackages.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 80} className="flex">
              <article className={`relative flex w-full flex-col p-7 ${pkg.featured ? "bg-ink-2" : "bg-ink"}`}>
                {pkg.featured && <span className="absolute inset-x-0 top-0 h-0.5 bg-electric" aria-hidden />}
                <span className="font-mono text-xs text-white/55">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-display text-[30px] font-semibold uppercase leading-none text-white">{pkg.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-silver">{pkg.summary}</p>
                <p className="mt-6 font-display text-5xl font-semibold text-white">
                  {formatMXN(pkg.price)} <span className="font-mono text-xs font-normal text-white/55">MXN</span>
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] text-white/85">
                      <span className="mt-[9px] h-1 w-2.5 shrink-0 bg-electric" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Button
                    href={waLink(`Hola Flympux LAB, quiero cotizar el paquete ${pkg.name} (${formatMXN(pkg.price)}).`)}
                    external
                    variant={pkg.featured ? "primary" : "ghost"}
                    icon="whatsapp"
                    size="sm"
                    className="w-full"
                  >
                    Cotizar por WhatsApp
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-white/55">Precios en pesos mexicanos. El alcance final se confirma por escrito antes de iniciar.</p>
      </div>
    </section>
  );
}
