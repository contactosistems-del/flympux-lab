import { Reveal, SectionHeader, LockIcon } from "./ui";
import { processSteps } from "@/content/process";

export function Process() {
  return (
    <section id="proceso" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          center
          index="05" kicker="Proceso de trabajo"
          title={<>De la idea a la entrega, por etapas claras</>}
          text="El desarrollo inicia únicamente cuando el alcance, el precio, el contrato y el anticipo están confirmados por escrito. Así protegemos tu inversión y nuestro trabajo."
        />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <li key={step.id} className={`relative p-6 ${step.gate ? "bg-ink-2" : "bg-ink"}`}>
              <Reveal delay={i * 60}>
                <div className="flex h-6 items-center justify-between">
                  <span className="font-mono text-xs text-white/55">{String(i + 1).padStart(2, "0")}</span>
                  {step.gate && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-electric/40 px-2.5 py-0.5 font-mono text-[11px] text-electric">
                      <LockIcon /> Requisito
                    </span>
                  )}
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.015em] leading-[1.08] text-white">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
