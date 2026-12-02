import Link from "next/link";
import { Reveal, SectionHeader } from "./ui";
import { categories, priceLabel, serviceLines } from "@/content/catalog";

/**
 * Resumen de paquetes de todas las líneas de servicio (página de inicio).
 * Cada fila lleva a los paquetes completos en /servicios/<slug>/#paquetes.
 */
export function Packages() {
  return (
    <section id="paquetes" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          kicker="Paquetes"
          title={<>Paquetes por servicio</>}
          text="Precios en pesos mexicanos. Donde dice «Cotizar», el importe depende del alcance de tu proyecto y se confirma por escrito antes de iniciar."
        />
        <div className="mt-14 grid gap-10 lg:grid-cols-3">
          {categories.map((c) => (
            <Reveal key={c.id}>
              <h3 className="border-b border-electric/50 pb-3 font-mono text-[13px] text-electric">{c.name}</h3>
              <div className="divide-y divide-line">
                {serviceLines.filter((s) => s.category === c.id).map((s) => (
                  <div key={s.slug} className="py-5">
                    <Link href={`/servicios/${s.slug}/#paquetes`} className="group flex items-baseline justify-between gap-4">
                      <span className="font-display text-xl font-semibold uppercase leading-tight text-white">{s.name}</span>
                      <span aria-hidden className="text-electric transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                    <ul className="mt-3 space-y-1.5">
                      {s.packages.slice(0, 4).map((p) => (
                        <li key={p.id} className="flex justify-between gap-4 text-sm">
                          <span className="text-silver-2">{p.name}</span>
                          <span className={`font-mono ${p.price === null ? "text-white/55" : "text-white"}`}>{priceLabel(p.price)}</span>
                        </li>
                      ))}
                      {s.packages.length > 4 && <li className="font-mono text-xs text-white/50">+{s.packages.length - 4} modalidades más</li>}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
