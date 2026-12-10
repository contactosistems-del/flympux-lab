import Link from "next/link";
import { Reveal, SectionHeader } from "./ui";
import { solutions } from "@/content/solutions";
import { projects } from "@/content/projects";

const projectName = (slug: string) => projects.find((p) => p.slug === slug)?.name ?? slug;

export function Solutions() {
  return (
    <section id="soluciones" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          kicker="Soluciones"
          title={<>Soluciones por tipo de negocio</>}
          text="Partimos de la necesidad de cada sector y la resolvemos con tecnología. Cada solución está respaldada por un proyecto real."
        />

        <div className="mt-16 border-t border-line">
          <div className="hidden grid-cols-[1fr_1.2fr_1.2fr_0.9fr] gap-8 border-b border-line py-4 text-[13px] text-white/50 lg:grid">
            <span>Sector</span><span>Necesidad</span><span>Solución</span><span>Caso real</span>
          </div>
          {solutions.map((s, i) => (
            <Reveal key={s.id} delay={i * 50}>
              <article className="grid gap-3 border-b border-line py-8 lg:grid-cols-[1fr_1.2fr_1.2fr_0.9fr] lg:gap-8">
                <h3 className="font-display text-2xl font-medium tracking-[-0.015em] leading-tight text-white">{s.sector}</h3>
                <p className="text-[15px] leading-relaxed text-silver-2">
                  <span className="mr-2 text-[13px] text-white/50 lg:hidden">Necesidad</span>{s.need}
                </p>
                <p className="text-[15px] leading-relaxed text-silver">
                  <span className="mr-2 text-[13px] text-white/50 lg:hidden">Solución</span>{s.solution}
                </p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1">
                  {s.projects.map((slug) => (
                    <li key={slug}>
                      <Link href={`/#proyecto-${slug}`} className="text-[14px] font-medium text-electric underline decoration-electric/30 underline-offset-[5px] transition-colors hover:decoration-electric">
                        {projectName(slug)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
