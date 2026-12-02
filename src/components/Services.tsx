import Link from "next/link";
import { Reveal, SectionHeader } from "./ui";
import { ServiceVisual } from "./ServiceVisual";
import { categories, serviceLines, type CategoryId, type ServiceLine } from "@/content/catalog";

/**
 * Catálogo de servicios en la página de inicio, agrupado por categoría.
 * Cada categoría tiene su propia composición; cada tarjeta lleva a /servicios/<slug>.
 */
const byCategory = (id: CategoryId) => serviceLines.filter((s) => s.category === id);

function Arrow() {
  return <span aria-hidden className="ml-2 inline-block text-electric transition-transform group-hover:translate-x-1">→</span>;
}

/** Desarrollo digital: tarjetas altas con ilustración grande. */
function DigitalGrid({ lines }: { lines: ServiceLine[] }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
      {lines.map((s, i) => (
        <Reveal key={s.slug} delay={i * 70} className="flex">
          <Link href={`/servicios/${s.slug}/`} className="group flex w-full flex-col bg-ink p-7 transition-colors hover:bg-ink-2">
            <div className="h-28"><ServiceVisual id={s.visual} /></div>
            <h3 className="mt-8 font-display text-[30px] font-semibold uppercase leading-none text-white">{s.name}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-silver-2">{s.tagline}.</p>
            <span className="mt-auto pt-8 font-mono text-[13px] text-electric">Ver paquetes<Arrow /></span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

/** Marketing y contenido: retícula 2x2 con texto e ilustración en fila. */
function ContentGrid({ lines }: { lines: ServiceLine[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {lines.map((s, i) => (
        <Reveal key={s.slug} delay={(i % 2) * 80}>
          <Link href={`/servicios/${s.slug}/`} className="group grid grid-cols-[1fr_auto] items-center gap-6 rounded-2xl border border-line-strong bg-ink-2 p-6 transition-colors hover:border-electric/60">
            <div>
              <h3 className="font-display text-[26px] font-semibold uppercase leading-none text-white">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver-2">{s.tagline}.</p>
              <span className="mt-4 inline-block font-mono text-[13px] text-electric">Ver más<Arrow /></span>
            </div>
            <div className="h-20 w-28 sm:w-36"><ServiceVisual id={s.visual} /></div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

/** Tecnología y seguridad: bandas horizontales a lo ancho. */
function TechRows({ lines }: { lines: ServiceLine[] }) {
  return (
    <div className="border-t border-line">
      {lines.map((s) => (
        <Reveal key={s.slug}>
          <Link href={`/servicios/${s.slug}/`} className="group grid items-center gap-4 border-b border-line py-7 sm:grid-cols-[9rem_1fr_auto] sm:gap-8">
            <div className="h-20 w-36"><ServiceVisual id={s.visual} /></div>
            <div>
              <h3 className="font-display text-[clamp(28px,3vw,40px)] font-semibold uppercase leading-none text-white">{s.name}</h3>
              <p className="mt-2 text-[15px] text-silver-2">{s.tagline}.</p>
            </div>
            <span className="font-mono text-[13px] text-electric">Ver servicio<Arrow /></span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function Services() {
  return (
    <section id="servicios" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="01"
          kicker="Servicios"
          title={<>Todo lo que tu negocio necesita en digital</>}
          text="Elige una línea de servicio para ver qué resuelve, sus paquetes y ejemplos reales. Cada proyecto se cotiza según su alcance."
        />
        <div className="mt-16 space-y-16">
          {categories.map((c) => (
            <div key={c.id}>
              <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-2">
                <h3 className="font-mono text-[13px] text-electric">{c.name}</h3>
                <p className="text-sm text-white/55">{c.description}</p>
              </Reveal>
              {c.id === "digital" && <DigitalGrid lines={byCategory(c.id)} />}
              {c.id === "contenido" && <ContentGrid lines={byCategory(c.id)} />}
              {c.id === "tecnologia" && <TechRows lines={byCategory(c.id)} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
