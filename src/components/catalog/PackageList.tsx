import { Button, Reveal } from "../ui";
import { priceLabel, type CatalogPackage, type ServiceLine } from "@/content/catalog";
import { waLink } from "@/lib/site";

/**
 * Paquetes o modalidades de una línea de servicio. La presentación cambia según `layout`:
 * - tiers: comparación de 2–3 paquetes.
 * - single: un paquete integral en un panel amplio.
 * - counts: paquetes definidos por una cantidad (fotografías, cámaras) con el número protagonista.
 * - modalities: lista numerada de servicios que se cotizan según alcance.
 * Cada paquete tiene su botón de WhatsApp con el nombre del paquete en el mensaje.
 */
const quote = (line: ServiceLine, pkg?: CatalogPackage) =>
  waLink(pkg ? `Hola FLYMPUX LAB, quiero cotizar: ${line.name} – ${pkg.name}.` : line.whatsapp);

const Check = ({ children }: { children: React.ReactNode }) => (
  <li className="flex gap-3 text-[15px] text-white/85">
    <span className="mt-[9px] h-1 w-2.5 shrink-0 bg-electric" aria-hidden />
    <span>{children}</span>
  </li>
);

function Details({ pkg }: { pkg: CatalogPackage }) {
  if (!pkg.details?.length) return null;
  return (
    <dl className="mt-5 space-y-2 border-t border-line pt-5 text-sm">
      {pkg.details.map((d) => (
        <div key={d.label}>
          <dt className="font-mono text-[11px] text-white/55">{d.label}</dt>
          <dd className="text-silver">{d.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Tiers({ line }: { line: ServiceLine }) {
  return (
    <div className={`grid gap-px overflow-hidden rounded-2xl border border-line bg-line ${line.packages.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
      {line.packages.map((pkg, i) => (
        <Reveal key={pkg.id} delay={i * 80} className="flex">
          <article className={`relative flex w-full flex-col p-7 ${pkg.featured ? "bg-ink-2" : "bg-ink"}`}>
            {pkg.featured && <span className="absolute inset-x-0 top-0 h-0.5 bg-electric" aria-hidden />}
            <span className="font-mono text-xs text-white/55">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-5 font-display text-[30px] font-semibold uppercase leading-none text-white">{pkg.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-silver-2">{pkg.audience}</p>
            <p className="mt-5 font-display text-4xl font-semibold text-white">
              {priceLabel(pkg.price)} {pkg.price !== null && <span className="font-mono text-xs font-normal text-white/55">MXN</span>}
            </p>
            <ul className="mt-5 space-y-2.5">{pkg.includes.map((x) => <Check key={x}>{x}</Check>)}</ul>
            <Details pkg={pkg} />
            <div className="mt-auto pt-7">
              <Button href={quote(line, pkg)} external variant={pkg.featured ? "primary" : "ghost"} icon="whatsapp" size="sm" className="w-full">
                Solicitar cotización
              </Button>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

function Single({ line }: { line: ServiceLine }) {
  const pkg = line.packages[0];
  return (
    <Reveal>
      <article className="relative overflow-hidden rounded-2xl border border-electric/40 bg-ink-2 p-7 sm:p-10">
        <span className="absolute inset-x-0 top-0 h-0.5 bg-electric" aria-hidden />
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="font-mono text-xs text-electric">Producto integral</p>
            <h3 className="mt-4 font-display text-[clamp(36px,4vw,56px)] font-semibold uppercase leading-none text-white">{pkg.name}</h3>
            <p className="mt-4 leading-relaxed text-silver-2">{pkg.audience}</p>
            <p className="mt-6 font-display text-3xl font-semibold text-white">Cotización personalizada</p>
            <Details pkg={pkg} />
            <Button href={quote(line, pkg)} external icon="whatsapp" className="mt-8">Solicitar cotización</Button>
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2">
            {pkg.includes.map((x, i) => (
              <li key={x} className="rounded-xl border border-line-strong bg-ink p-4">
                <span className="font-mono text-[11px] text-electric">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 text-[15px] leading-snug text-white">{x}</p>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}

function Counts({ line }: { line: ServiceLine }) {
  return (
    <div className={`grid gap-4 sm:grid-cols-2 ${line.packages.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
      {line.packages.map((pkg, i) => {
        const count = pkg.name.match(/\d+/)?.[0];
        return (
          <Reveal key={pkg.id} delay={i * 80} className="flex">
            <article className={`flex w-full flex-col rounded-2xl border p-6 ${pkg.featured ? "border-electric/50 bg-ink-2" : "border-line-strong bg-ink"}`}>
              <p className="font-display text-[88px] font-semibold leading-none text-white">
                {count}<span className="ml-2 align-top font-mono text-xs text-electric">{line.visual === "photo" ? "fotos" : "cámaras"}</span>
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold uppercase text-white">{pkg.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver-2">{pkg.audience}</p>
              <ul className="mt-5 space-y-2.5">{pkg.includes.map((x) => <Check key={x}>{x}</Check>)}</ul>
              <Details pkg={pkg} />
              <p className="mt-6 font-display text-2xl font-semibold text-white">{priceLabel(pkg.price)}</p>
              <div className="mt-auto pt-5">
                <Button href={quote(line, pkg)} external variant={pkg.featured ? "primary" : "ghost"} icon="whatsapp" size="sm" className="w-full">
                  Solicitar cotización
                </Button>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

function Modalities({ line }: { line: ServiceLine }) {
  return (
    <div>
      <ol className="grid border-t border-line md:grid-cols-2 md:gap-x-10">
        {line.packages.map((pkg, i) => (
          <li key={pkg.id} className="grid grid-cols-[3rem_1fr] border-b border-line py-6">
            <span className="font-mono text-xs text-white/55">{String(i + 1).padStart(2, "0")}</span>
            <Reveal delay={(i % 2) * 60}>
              <h3 className="font-display text-2xl font-semibold uppercase leading-none text-white">{pkg.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-silver-2">{pkg.audience}</p>
              {pkg.includes.length > 0 && <ul className="mt-3 space-y-1.5">{pkg.includes.map((x) => <Check key={x}>{x}</Check>)}</ul>}
            </Reveal>
          </li>
        ))}
      </ol>
      <Button href={quote(line)} external icon="whatsapp" className="mt-10">Solicitar cotización</Button>
    </div>
  );
}

export function PackageList({ line }: { line: ServiceLine }) {
  return (
    <>
      {line.packagesLayout === "tiers" && <Tiers line={line} />}
      {line.packagesLayout === "single" && <Single line={line} />}
      {line.packagesLayout === "counts" && <Counts line={line} />}
      {line.packagesLayout === "modalities" && <Modalities line={line} />}
      {line.note && <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/60">{line.note}</p>}
    </>
  );
}
