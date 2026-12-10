import { Button, SectionHeader } from "./ui";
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

        {/* Lista editorial: cada paquete es una fila que se lee de izquierda a derecha (qué es, para quién, qué incluye, cómo se cotiza). */}
        <ol className="mt-16 border-t border-line">
          {packages.map((pkg) => {
            const price = visiblePrice(pkg);
            return (
              <li key={pkg.id} className={`relative grid gap-x-10 gap-y-6 border-b border-line py-10 lg:grid-cols-[1.25fr_1fr_1.15fr_auto] lg:py-12 ${pkg.featured ? "lg:pl-6" : ""}`}>
                {pkg.featured && <span className="absolute bottom-10 left-0 top-10 hidden w-px bg-electric lg:block" aria-hidden />}
                <div>
                  <h3 className="font-display text-[28px] font-normal leading-[1.1] tracking-[-0.02em] text-white">{pkg.name}</h3>
                  <p className="mt-3 max-w-[38ch] text-[15px] leading-[1.6] text-silver-2">{pkg.summary}</p>
                </div>
                <p className="max-w-[34ch] text-[15px] leading-[1.6] text-silver-2">
                  <span className="mb-1.5 block text-[13px] text-white/45">Ideal para</span>
                  {pkg.idealFor}
                </p>
                <ul className="space-y-2 text-[15px] leading-[1.5] text-white/85">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[0.7em] h-px w-3 shrink-0 bg-electric" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col items-start gap-4 lg:min-w-[190px] lg:items-end lg:text-right">
                  <p className="font-display text-[30px] font-light leading-none tracking-[-0.02em] text-white">
                    {price === null ? "Cotizar" : <><span className="mr-1.5 align-middle text-[13px] font-normal tracking-normal text-white/45">desde</span>{formatMXN(price)}</>}
                  </p>
                  <Button
                    href={waLink(`Hola Flympux LAB, quiero cotizar el paquete ${pkg.name}.`)}
                    external
                    variant={pkg.featured ? "primary" : "ghost"}
                    size="sm"
                  >
                    Solicitar cotización
                  </Button>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
