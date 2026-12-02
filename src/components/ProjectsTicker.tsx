import { projects } from "@/content/projects";

/**
 * Banda en movimiento con los proyectos reales del portafolio (src/content/projects.ts).
 * La lista se duplica para que el desplazamiento sea continuo; la copia se oculta a lectores de pantalla.
 */
export function ProjectsTicker() {
  const items = projects.map((p) => `${p.name} · ${p.type}`);
  return (
    <div className="overflow-hidden border-y border-line bg-ink-2 py-4" data-animate aria-label="Proyectos en operación">
      <div className="loop flex w-max gap-12 whitespace-nowrap font-mono text-[13px] text-silver-2 [animation:marquee_38s_linear_infinite]">
        {[...items, ...items].map((item, i) => (
          <span key={i} aria-hidden={i >= items.length} className="flex items-center gap-12">
            <span><span className="mr-2 text-electric">●</span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
