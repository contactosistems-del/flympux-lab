import { Button, Reveal, SectionHeader } from "./ui";
import { site } from "@/lib/site";

const principles = [
  { title: "Soluciones a la medida", text: "Cada proyecto responde a cómo opera tu negocio, no a una plantilla." },
  { title: "Comunicación directa", text: "Hablas con quien diseña y desarrolla tu proyecto, sin intermediarios." },
  { title: "Código mantenible", text: "Código limpio y documentado, con tecnología estándar de la industria." },
  { title: "Acuerdos por escrito", text: "Alcance, tiempos y pagos definidos en cotización y contrato." },
  { title: "Acompañamiento", text: "Soporte, ajustes y mejoras también después de la entrega." },
];

export function About() {
  return (
    <section id="nosotros" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <SectionHeader
            index="06"
            kicker="Nosotros"
            title={<>Un estudio tecnológico independiente</>}
            text={`${site.name} diseña, desarrolla y da mantenimiento a software, plataformas y sitios web para empresas y emprendedores en todo México.`}
          />
          <Reveal className="mt-10 border-l border-electric pl-5">
            <p className="font-mono text-xs text-white/55">{site.founder.role}</p>
            <p className="mt-1 text-[15px] text-silver">{site.founder.name}</p>
          </Reveal>
          <Reveal className="mt-10"><Button href="/#contacto">Hablemos de tu proyecto</Button></Reveal>
        </div>

        <ol className="border-t border-line">
          {principles.map((p, i) => (
            <li key={p.title} className="grid grid-cols-[3rem_1fr] border-b border-line py-6">
              <span className="font-mono text-xs text-white/55">{String(i + 1).padStart(2, "0")}</span>
              <Reveal delay={i * 50}>
                <h3 className="font-display text-2xl font-semibold uppercase leading-none text-white">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-silver-2">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
