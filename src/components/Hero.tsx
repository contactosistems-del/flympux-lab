import { Button } from "./ui";
import { HeroBackdrop, HeroVisual } from "./HeroVisual";
import { PerformanceOverlay } from "./three/PerformanceOverlay";
import { projects, type Project } from "@/content/projects";

/** Proyectos reales que se muestran en la composición del Hero (por slug). */
const HERO_PROJECTS = { main: "eduworkline", back: "muestra-mx", phone: "jfx-seguridad" } as const;

const capabilities = ["Software y sistemas a medida", "Plataformas web", "Sitios empresariales", "Mantenimiento y hosting"];

const bySlug = (slug: string): Project => {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Proyecto no encontrado en src/content/projects.ts: ${slug}`);
  return project;
};

export function Hero() {
  const main = bySlug(HERO_PROJECTS.main);
  const back = bySlug(HERO_PROJECTS.back);
  const phone = bySlug(HERO_PROJECTS.phone);

  return (
    <section id="inicio" className="relative isolate overflow-hidden border-b border-line pt-[72px]">
      <div className="absolute inset-x-0 top-0 -z-10 h-[640px] grid-bg opacity-40 [mask-image:linear-gradient(#000,transparent)]" aria-hidden />
      <HeroBackdrop />
      <PerformanceOverlay />
      <div className="absolute right-[-10%] top-[120px] -z-10 hidden h-[620px] w-[720px] rounded-full lg:block bg-[radial-gradient(closest-side,rgb(124_255_61/.12),transparent)]" aria-hidden />

      <div className="mx-auto grid max-w-7xl gap-14 px-5 pb-14 pt-12 sm:px-8 lg:grid-cols-[1fr_1.08fr] lg:items-center lg:gap-10 lg:pb-24 lg:pt-20">
        <div className="hero-enter">
          <p className="text-[15px] text-silver-2">Estudio de software en México</p>
          {/* El titular se anima como un solo bloque para que el navegador lo registre completo como contenido principal (LCP). */}
          <h1 className="hero-title mt-5 font-display text-[clamp(40px,5.7vw,82px)] font-light leading-[1.02] tracking-[-0.03em] text-white text-balance">
            Páginas web y sistemas para tu negocio.<span className="hero-caret" aria-hidden />
          </h1>
          <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.6] text-silver-2 sm:text-lg">
            Para negocios locales y empresas: desde la página de tu tienda, restaurante o taller hasta el sistema con el que administras tu día a día. Hechos a tu medida, con un proceso claro de principio a fin.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href="/#contacto">Solicitar cotización</Button>
            <Button href="/#proyectos" variant="link">Ver proyectos</Button>
          </div>
        </div>

        <div className="hero-enter [animation-delay:120ms]">
          <HeroVisual main={main} back={back} phone={phone} />
          <p className="relative mt-5 text-[13px] text-white/55">
            Proyectos y demos: {main.name}, {back.name} y {phone.name}
          </p>
        </div>
      </div>

      <div className="border-t border-line">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {capabilities.map((c, i) => (
            <li key={c} className={`py-6 pr-4 text-[15px] text-silver ${i % 2 ? "pl-4 border-l border-line lg:pl-6" : ""} ${i === 2 ? "lg:border-l lg:border-line lg:pl-6" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
