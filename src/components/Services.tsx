import Link from "next/link";
import { Reveal, SectionHeader } from "./ui";
import { coreServices } from "@/content/services";
import { ServiceVisual } from "./ServiceVisual";

export function Services() {
  return (
    <section id="servicios" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="01"
          kicker="Servicios"
          title={<>Lo que diseñamos y desarrollamos</>}
          text="Desde un sitio empresarial hasta sistemas a la medida. Cada proyecto se define según tus objetivos, tu presupuesto y la forma en que opera tu equipo."
        />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {coreServices.map((service, i) => (
            <li key={service.id} className="group bg-ink p-7 transition-colors duration-300 hover:bg-ink-2">
              <Reveal delay={(i % 4) * 60}>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-white/55">{String(i + 1).padStart(2, "0")}</span>
                  <ServiceVisual id={service.id} />
                </div>
                <h3 className="mt-6 font-display text-[26px] font-semibold uppercase leading-none text-white">{service.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-silver-2">{service.description}</p>
                <p className="mt-6 font-mono text-xs text-white/55">{service.tags.join(" · ")}</p>
              </Reveal>
            </li>
          ))}
          <li className="flex bg-ink-2 p-7">
            <Link href="/#contacto" className="group flex w-full flex-col justify-between gap-10">
              <span className="font-mono text-xs text-electric">¿Otro requerimiento?</span>
              <span className="font-display text-[26px] font-semibold uppercase leading-none text-white">
                Cuéntanos tu proyecto
                <span aria-hidden className="ml-2 inline-block text-electric transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
