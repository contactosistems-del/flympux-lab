import { Reveal } from "./ui";

/**
 * Banda "Automatización": ejemplo ilustrativo de un flujo digital conectado.
 * Los pulsos verdes recorren las conexiones (horizontal en escritorio, vertical en celular)
 * solo mientras la banda está en pantalla.
 */
const steps = [
  { title: "Solicitud", detail: "Formulario o WhatsApp" },
  { title: "Registro", detail: "Base de datos del cliente" },
  { title: "Cotización", detail: "Documento PDF generado" },
  { title: "Notificación", detail: "Aviso por correo o WhatsApp" },
  { title: "Seguimiento", detail: "Panel con el estado" },
];

export function AutomationFlow() {
  return (
    <section aria-labelledby="automatizacion-titulo" className="border-b border-line bg-ink-2 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[15px] font-medium text-electric">Automatización</p>
            <h2 id="automatizacion-titulo" className="mt-4 font-display text-[clamp(32px,4vw,56px)] font-medium tracking-[-0.015em] leading-[1.04] text-white">
              Procesos conectados de punta a punta
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-silver-2">
            Ejemplo de un flujo que diseñamos para operar sin capturas manuales repetidas.
          </p>
        </Reveal>

        <ol className="mt-14 flex flex-col lg:flex-row" data-animate>
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col lg:flex-1 lg:flex-row lg:items-center">
              <Reveal delay={i * 90} className="relative z-10 flex items-center gap-4 rounded-xl border border-line-strong bg-ink p-4 lg:w-full lg:flex-col lg:items-start lg:gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-electric/50 font-mono text-xs text-electric">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-display text-xl font-medium tracking-[-0.015em] leading-[1.08] text-white">{step.title}</span>
                  <span className="mt-1 block text-sm text-silver-2">{step.detail}</span>
                </span>
              </Reveal>
              {i < steps.length - 1 && (
                <span aria-hidden className="relative mx-auto h-10 w-px bg-line-strong lg:mx-0 lg:h-px lg:w-10 lg:shrink-0">
                  <span
                    className="loop absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric shadow-[0_0_10px_rgb(124_255_61/.9)] left-1/2 lg:top-1/2 [animation:travel-y_1.6s_linear_infinite] lg:[animation:travel-x_1.6s_linear_infinite]"
                    style={{ animationDelay: `${i * 0.3}s` }}
                  />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
