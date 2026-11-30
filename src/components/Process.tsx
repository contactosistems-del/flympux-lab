import { Reveal, SectionHeader, LockIcon } from "./ui";
import { processSteps } from "@/content/process";

export function Process() {
  return (
    <section id="proceso" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-ink-2 to-transparent" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          center
          index="05" kicker="Proceso de trabajo"
          title={<>De la idea a la entrega, por etapas claras</>}
          text="El desarrollo inicia únicamente con contrato firmado y anticipo confirmado. Así protegemos tu inversión y nuestro trabajo."
        />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, i) => (
            <li key={step.id} className={`relative bg-ink p-6 ${step.gate ? "bg-[linear-gradient(180deg,rgb(124_255_61/.07),transparent_70%)]" : ""}`}>
              <Reveal delay={i * 60}>
                <div className="flex h-6 items-center justify-between">
                  <span className="font-mono text-xs text-white/45">{String(i + 1).padStart(2, "0")}</span>
                  {step.gate && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-electric/40 px-2.5 py-0.5 font-mono text-[11px] text-electric">
                      <LockIcon /> Requisito
                    </span>
                  )}
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
