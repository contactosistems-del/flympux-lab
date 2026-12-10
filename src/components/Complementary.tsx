import { Reveal } from "./ui";
import { complementaryServices, type ComplementaryService } from "@/content/services";
import { waLink } from "@/lib/site";

const ctaHref = (cta: ComplementaryService["cta"]) => cta.url ?? waLink(cta.whatsappMessage);

/** Servicios complementarios: misma estética, menor jerarquía visual que los servicios principales. */
export function Complementary() {
  return (
    <section id="complementarios" className="border-b border-line py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[15px] font-medium text-electric">Servicios complementarios</p>
            <h2 className="mt-4 font-display text-[clamp(30px,3.4vw,44px)] font-medium tracking-[-0.015em] leading-[1.08] text-white">También te apoyamos con</h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-silver-2">Servicios puntuales para negocios y hogares, con precio claro cuando aplica.</p>
        </Reveal>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {complementaryServices.map((service) => (
            <li key={service.id} id={service.anchor} className="flex scroll-mt-28 flex-col bg-ink p-6">
              <h3 className="font-display text-[22px] font-medium tracking-[-0.015em] leading-tight text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-silver-2">{service.description}</p>
              {service.prices && (
                <dl className="mt-5 space-y-1.5 border-t border-line pt-4">
                  {service.prices.map((price) => (
                    <div key={price.label} className="flex items-baseline justify-between gap-3 text-sm">
                      <dt className="text-silver-2">{price.label}</dt>
                      <dd className="font-mono text-white">{price.value} <span className="text-xs text-white/55">MXN</span></dd>
                    </div>
                  ))}
                </dl>
              )}
              {service.note && <p className="mt-3 text-xs leading-relaxed text-white/55">{service.note}</p>}
              <a
                href={ctaHref(service.cta)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-6 text-[14px] font-medium text-electric underline decoration-electric/30 underline-offset-[5px] transition-colors hover:decoration-electric"
              >
                {service.cta.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
