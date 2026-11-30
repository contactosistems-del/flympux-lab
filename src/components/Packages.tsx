import { Button, Reveal, SectionHeader } from "./ui";
import { packages, visiblePrice } from "@/content/packages";
import { waLink } from "@/lib/site";

const formatMXN = (value: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(value);

export function Packages() {
  return (
    <section id="paquetes" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          kicker="Paquetes"
          title={<>Soluciones para cada etapa de tu negocio</>}
          text="Cada proyecto se cotiza según su alcance. El precio, los entregables y los tiempos se confirman por escrito antes de iniciar."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
          {packages.map((pkg, i) => {
            const price = visiblePrice(pkg);
            return (
              <Reveal key={pkg.id} delay={i * 60} className="flex">
                <article className={`relative flex w-full flex-col bg-ink p-7 ${pkg.featured ? "bg-ink-2" : ""}`}>
                  {pkg.featured && <span className="absolute inset-x-0 top-0 h-0.5 bg-electric" aria-hidden />}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-white/40">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-8 font-display text-[30px] font-semibold uppercase leading-none text-white">{pkg.name}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-silver">{pkg.summary}</p>
                  <p className="mt-5 text-sm leading-relaxed text-silver-2">
                    <span className="block font-mono text-xs text-white/40">Ideal para</span>
                    {pkg.idealFor}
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
                    <p className="font-display text-3xl font-semibold uppercase text-white">
                      {price === null ? "Cotizar" : <>Desde {formatMXN(price)}</>}
                    </p>
                    <Button
                      href={waLink(`Hola Flympux LAB, quiero cotizar el paquete ${pkg.name}.`)}
                      external
                      variant={pkg.featured ? "primary" : "ghost"}
                      icon="arrow"
                      size="sm"
                      className="mt-5 w-full"
                    >
                      Solicitar cotización
                    </Button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
