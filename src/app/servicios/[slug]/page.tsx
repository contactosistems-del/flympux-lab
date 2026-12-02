import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button, Reveal } from "@/components/ui";
import { BrowserFrame } from "@/components/BrowserFrame";
import { ReelPlayer } from "@/components/ReelPlayer";
import { ServiceHeroVisual } from "@/components/catalog/ServiceHeroVisual";
import { PackageList } from "@/components/catalog/PackageList";
import { categories, getServiceLine, serviceLines } from "@/content/catalog";
import { projects } from "@/content/projects";
import { getReel } from "@/content/production";
import { site, waLink } from "@/lib/site";

/**
 * Página de una línea de servicio. Todo el contenido viene de src/content/catalog.ts.
 * Estructura: presentación visual → problema y beneficios → paquetes → ejemplos reales → cotización.
 */
export function generateStaticParams() {
  return serviceLines.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const line = getServiceLine(slug);
  if (!line) return {};
  const title = `${line.name} | ${site.name}`;
  return {
    title,
    description: `${line.tagline}. ${line.problem}`,
    alternates: { canonical: `/servicios/${line.slug}/` },
    openGraph: { title, description: line.tagline, url: `/servicios/${line.slug}/` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const line = getServiceLine(slug);
  if (!line) notFound();

  const category = categories.find((c) => c.id === line.category)!;
  const examples = (line.examples ?? []).map((s) => projects.find((p) => p.slug === s)).filter((p) => p !== undefined);
  const reels = (line.reels ?? []).map(getReel).filter((r) => r !== undefined);
  const others = serviceLines.filter((s) => s.slug !== line.slug);

  return (
    <>
      <Navbar />
      <main id="contenido">
        {/* Presentación */}
        <section className="relative isolate overflow-hidden border-b border-line pt-[72px]">
          <div className="absolute inset-x-0 top-0 -z-10 h-[560px] grid-bg opacity-40 [mask-image:linear-gradient(#000,transparent)]" aria-hidden />
          <div className="mx-auto grid max-w-7xl gap-14 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:pb-24 lg:pt-16">
            <div className="hero-enter">
              <nav aria-label="Ruta" className="font-mono text-[12px] text-white/55">
                <Link href="/" className="hover:text-white">Inicio</Link> / <Link href="/#servicios" className="hover:text-white">Servicios</Link> / <span className="text-electric">{category.name}</span>
              </nav>
              <h1 className="mt-6 font-display text-[clamp(44px,5.6vw,80px)] font-semibold uppercase leading-[0.95] text-white text-balance">{line.name}</h1>
              <p className="mt-5 max-w-xl text-xl leading-relaxed text-silver">{line.tagline}.</p>
              <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
                <Button href={waLink(line.whatsapp)} external icon="whatsapp">Cotizar por WhatsApp</Button>
                <Button href="#paquetes" variant="ghost">Ver paquetes</Button>
              </div>
            </div>
            <div className="hero-enter [animation-delay:120ms]">
              <ServiceHeroVisual visual={line.visual} />
            </div>
          </div>
        </section>

        {/* Problema y beneficios */}
        <section className="border-b border-line py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <p className="font-mono text-[13px] text-electric">El problema</p>
              <p className="mt-5 font-display text-[clamp(28px,3.2vw,42px)] font-semibold uppercase leading-[1.05] text-white">{line.problem}</p>
            </Reveal>
            <div>
              <p className="font-mono text-[13px] text-electric">Lo que obtienes</p>
              <ul className="mt-5 border-t border-line">
                {line.benefits.map((b, i) => (
                  <li key={b} className="grid grid-cols-[3rem_1fr] border-b border-line py-5">
                    <span className="font-mono text-xs text-white/55">{String(i + 1).padStart(2, "0")}</span>
                    <Reveal delay={i * 60}><span className="text-lg text-white">{b}</span></Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Paquetes */}
        <section id="paquetes" className="scroll-mt-24 border-b border-line py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <p className="font-mono text-[13px] text-electric">Paquetes y modalidades</p>
              <h2 className="mt-4 font-display text-[clamp(36px,4.6vw,64px)] font-semibold uppercase leading-[0.95] text-white">{line.packagesTitle}</h2>
            </Reveal>
            <div className="mt-12"><PackageList line={line} /></div>
          </div>
        </section>

        {/* Ejemplos reales */}
        {(examples.length > 0 || reels.length > 0) && (
          <section className="border-b border-line py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <Reveal>
                <p className="font-mono text-[13px] text-electric">Ejemplos reales</p>
                <h2 className="mt-4 font-display text-[clamp(32px,4vw,52px)] font-semibold uppercase leading-none text-white">Trabajo de FLYMPUX LAB</h2>
              </Reveal>
              {reels.length > 0 && (
                <div className="mt-12 flex snap-x gap-5 overflow-x-auto pb-4 sm:grid sm:grid-cols-3 sm:overflow-visible lg:max-w-4xl">
                  {reels.map((r) => (
                    <div key={r.id} className="w-[62vw] max-w-[260px] shrink-0 snap-start sm:w-auto sm:max-w-none">
                      <ReelPlayer src={r.video} poster={r.poster} title={r.title} />
                    </div>
                  ))}
                </div>
              )}
              {examples.length > 0 && (
                <div className="mt-12 grid gap-10 sm:grid-cols-2">
                  {examples.map((p) => (
                    <Reveal key={p.slug}>
                      <BrowserFrame src={p.desktop} domain={p.domain} alt={`Captura de ${p.name}`} />
                      <p className="mt-4 font-mono text-xs text-white/55">{p.type}</p>
                      <h3 className="mt-1 font-display text-2xl font-semibold uppercase text-white">{p.name}</h3>
                      {p.url && (
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-mono text-[13px] text-electric underline-offset-4 hover:underline">
                          {p.urlLabel ?? "Visitar sitio"} ↗
                        </a>
                      )}
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Cotización y otros servicios */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="rounded-2xl border border-electric/40 bg-ink-2 p-8 sm:p-12">
              <h2 className="font-display text-[clamp(32px,4vw,56px)] font-semibold uppercase leading-none text-white">¿Listo para empezar?</h2>
              <p className="mt-4 max-w-2xl text-lg text-silver-2">Cuéntanos qué necesitas y te enviamos una propuesta por escrito.</p>
              <Button href={waLink(line.whatsapp)} external icon="whatsapp" className="mt-8">Cotizar por WhatsApp</Button>
            </Reveal>
            <p className="mt-16 font-mono text-[13px] text-white/55">Otros servicios</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/servicios/${o.slug}/`} className="inline-block rounded-full border border-line-strong px-4 py-2 text-sm text-silver transition-colors hover:border-electric hover:text-white">
                    {o.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
