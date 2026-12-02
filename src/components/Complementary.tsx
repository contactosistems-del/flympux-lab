import { Reveal } from "./ui";
import { complementaryServices, type ComplementaryService } from "@/content/services";
import { waLink } from "@/lib/site";

const ctaHref = (cta: ComplementaryService["cta"]) => cta.href ?? waLink(cta.whatsappMessage);

/** Servicios complementarios: misma estética, menor jerarquía visual que los servicios principales. */
export function Complementary() {
  return (
    <section id="complementarios" className="border-b border-line py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[13px] text-electric"><span className="text-white/55">08 /</span> Servicios complementarios</p>
            <h2 className="mt-4 font-display text-[clamp(30px,3.4vw,44px)] font-semibold uppercase leading-none text-white">También te apoyamos con</h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-silver-2">Servicios puntuales para negocios y hogares, con precio claro cuando aplica.</p>
        </Reveal>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {complementaryServices.map((service) => (
            <li key={service.id} id={service.anchor} className="flex scroll-mt-28 flex-col bg-ink p-6">
              <h3 className="font-display text-[22px] font-semibold uppercase leading-tight text-white">{service.title}</h3>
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
                {...(service.cta.href ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                className="mt-auto pt-6 font-mono text-[13px] text-electric underline-offset-4 hover:underline"
              >
                {service.cta.label} {service.cta.href ? "→" : "↗"}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
