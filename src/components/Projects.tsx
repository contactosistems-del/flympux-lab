import { Button, Reveal, SectionHeader } from "./ui";
import { BrowserFrame, PhoneFrame } from "./BrowserFrame";
import { projects, type Project } from "@/content/projects";

/** Número de proyectos que se presentan como caso destacado (imagen grande + texto lateral). */
const FEATURED_COUNT = 2;

function ProjectLink({ project }: { project: Project }) {
  if (!project.url) return null;
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-[14px] font-medium text-electric underline decoration-electric/30 underline-offset-[5px] transition-colors hover:decoration-electric"
    >
      {project.urlLabel ?? "Visitar sitio"}
    </a>
  );
}

function CaseMeta({ project, index }: { project: Project; index: number }) {
  return (
    <>
      <p className="text-[13px] text-white/50">
        Caso {String(index + 1).padStart(2, "0")} · {project.type}
      </p>
      <h3 className="mt-3 font-display text-[clamp(30px,3.2vw,44px)] font-medium tracking-[-0.015em] leading-[1.08] text-white">{project.name}</h3>
      <p className="mt-4 leading-relaxed text-silver-2">{project.description}</p>
      <p className="mt-5 text-[13px] text-white/50">{project.tags.join(", ")}</p>
      {project.note && <p className="mt-4 text-sm text-white/50">{project.note}</p>}
    </>
  );
}

function Screens({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <div className={`case-media relative ${project.mobile ? (large ? "pb-8 pr-10 sm:pr-16" : "pb-6 pr-8") : ""}`} data-animate>
      <BrowserFrame src={project.desktop} domain={project.domain} alt={`Captura de ${project.name}`} />
      {project.mobile && (
        <PhoneFrame
          src={project.mobile}
          alt={`Captura en celular de ${project.name}`}
          className={`absolute bottom-0 right-0 ${large ? "w-[20%] min-w-[84px]" : "w-[22%] min-w-[70px]"}`}
        />
      )}
    </div>
  );
}

export function Projects() {
  const featured = projects.slice(0, FEATURED_COUNT);
  const rest = projects.slice(FEATURED_COUNT);

  return (
    <section id="proyectos" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="03"
          kicker="Portafolio"
          title={<>Proyectos reales y demos</>}
          text="Sitios, portales y plataformas que diseñamos y desarrollamos para negocios y organizaciones, y demos que puedes probar."
        />

        <div className="mt-16 space-y-20 lg:space-y-28">
          {featured.map((project, i) => (
            <Reveal key={project.slug}>
              <article id={`proyecto-${project.slug}`} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <Screens project={project} large />
                </div>
                <div>
                  <CaseMeta project={project} index={i} />
                  <div className="mt-7"><ProjectLink project={project} /></div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 grid gap-x-10 gap-y-20 border-t border-line pt-20 md:grid-cols-2">
          {rest.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 80}>
              <article id={`proyecto-${project.slug}`} className="scroll-mt-28">
                <Screens project={project} />
                <div className="mt-8">
                  <CaseMeta project={project} index={i + FEATURED_COUNT} />
                  <div className="mt-6"><ProjectLink project={project} /></div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 flex justify-center">
          <Button href="/galeria/" variant="ghost" icon="arrow">Ver galería de proyectos</Button>
        </Reveal>
      </div>
    </section>
  );
}
