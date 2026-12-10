"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Reveal, SectionHeader, WhatsAppIcon } from "./ui";
import { site, waLink } from "@/lib/site";
import { SocialButtons } from "./Social";
import { contactServiceOptions } from "@/content/services";

const presupuestos = ["Aún no lo sé", "Menos de $10,000 MXN", "$10,000 – $30,000 MXN", "$30,000 – $80,000 MXN", "Más de $80,000 MXN"];

type Data = { nombre: string; empresa: string; correo: string; telefono: string; servicio: string; presupuesto: string; mensaje: string; acepto: boolean };
type Errors = Partial<Record<keyof Data, string>>;
const empty: Data = { nombre: "", empresa: "", correo: "", telefono: "", servicio: "", presupuesto: "", mensaje: "", acepto: false };

function validate(d: Data): Errors {
  const e: Errors = {};
  if (d.nombre.trim().length < 2) e.nombre = "Escribe tu nombre.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.correo.trim())) e.correo = "Escribe un correo válido.";
  if (d.telefono.replace(/\D/g, "").length < 10) e.telefono = "Escribe un teléfono de 10 dígitos.";
  if (!d.servicio) e.servicio = "Selecciona un servicio.";
  if (d.mensaje.trim().length < 15) e.mensaje = "Cuéntanos un poco más (mínimo 15 caracteres).";
  if (!d.acepto) e.acepto = "Debes aceptar el aviso de privacidad.";
  return e;
}

const buildMessage = (d: Data) =>
  [
    "Hola Flympux LAB, quiero solicitar una cotización.",
    `Nombre: ${d.nombre}`, d.empresa && `Empresa: ${d.empresa}`, `Correo: ${d.correo}`, `Teléfono: ${d.telefono}`,
    `Servicio: ${d.servicio}`, d.presupuesto && `Presupuesto: ${d.presupuesto}`, `Proyecto: ${d.mensaje}`,
  ].filter(Boolean).join("\n");

export function Contact() {
  const [d, setD] = useState<Data>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [waUrl, setWaUrl] = useState("");

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setD((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(d);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    const url = waLink(buildMessage(d));
    setWaUrl(url);
    if (site.formEndpoint) {
      setStatus("sending");
      try {
        const r = await fetch(site.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
        setStatus(r.ok ? "done" : "error");
      } catch { setStatus("error"); }
    } else {
      setStatus("done");
    }
  }

  const field = "mt-2 block w-full rounded-xl border bg-white/[0.03] px-4 py-3.5 text-base text-white placeholder:text-white/30 outline-none transition focus:border-electric focus:bg-white/[0.05] focus:ring-2 focus:ring-electric/20";
  const cls = (k: keyof Data) => `${field} ${errors[k] ? "border-red-500/70" : "border-white/10"}`;
  const Err = ({ k }: { k: keyof Data }) => errors[k] ? <p id={`e-${k}`} className="mt-1.5 text-sm text-red-400" role="alert">{errors[k]}</p> : null;
  const aria = (k: keyof Data) => ({ id: `f-${k}`, "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `e-${k}` : undefined });

  return (
    <section id="contacto" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeader index="08" kicker="Contacto" title={<>Cuéntanos tu proyecto</>} text="Envíanos tu solicitud con el mayor detalle posible. Te respondemos para preparar el brief y la cotización." />
          <Reveal className="mt-10 space-y-4">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-line p-5 transition-colors hover:border-white/30">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#25D366] text-white"><WhatsAppIcon size={24} /></span>
              <span><span className="block text-sm text-muted">Escríbenos por WhatsApp</span><span className="font-display text-xl font-semibold text-white">{site.whatsappDisplay}</span></span>
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-line p-5">
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-line-strong text-silver">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
              </span>
              <span><span className="block text-sm text-muted">{site.coverage}</span><span className="font-display text-lg font-semibold text-white">{site.location}</span></span>
            </div>
            <div className="pt-2"><p className="mb-3 text-sm text-muted">Síguenos en redes</p><SocialButtons withLabels /></div>
          </Reveal>
        </div>

        <Reveal>
          <div className="rounded-2xl border border-line-strong bg-ink-2 p-6 sm:p-10">
            {status === "done" || status === "error" ? (
              <div className="py-10 text-center" role="status" aria-live="polite">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-electric text-ink">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M5 12l5 5L20 7" /></svg>
                </span>
                <h3 className="mt-6 font-display text-3xl font-medium tracking-[-0.015em] text-white">
                  {status === "done" && site.formEndpoint ? "¡Recibimos tu solicitud!" : "¡Tu solicitud está lista!"}
                </h3>
                <p className="mx-auto mt-3 max-w-md text-muted">
                  {status === "done" && site.formEndpoint
                    ? "Te contactaremos muy pronto. Si quieres una respuesta inmediata, envíala también por WhatsApp."
                    : "Envíala por WhatsApp con un clic: el mensaje ya incluye todos tus datos."}
                </p>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#25D366] px-7 font-semibold text-white transition-colors hover:bg-[#1fb857]">
                  <WhatsAppIcon /> Enviar por WhatsApp
                </a>
                <button type="button" onClick={() => { setD(empty); setStatus("idle"); }} className="mt-4 block w-full text-sm text-muted underline-offset-4 hover:text-white hover:underline">Hacer otra solicitud</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-medium text-white/80">Nombre completo *
                  <input {...aria("nombre")} autoComplete="name" className={cls("nombre")} value={d.nombre} onChange={(e) => set("nombre", e.target.value)} placeholder="Tu nombre" /><Err k="nombre" />
                </label>
                <label className="text-sm font-medium text-white/80">Empresa
                  <input {...aria("empresa")} autoComplete="organization" className={cls("empresa")} value={d.empresa} onChange={(e) => set("empresa", e.target.value)} placeholder="Opcional" />
                </label>
                <label className="text-sm font-medium text-white/80">Correo electrónico *
                  <input {...aria("correo")} type="email" autoComplete="email" inputMode="email" className={cls("correo")} value={d.correo} onChange={(e) => set("correo", e.target.value)} placeholder="nombre@empresa.com" /><Err k="correo" />
                </label>
                <label className="text-sm font-medium text-white/80">Teléfono / WhatsApp *
                  <input {...aria("telefono")} type="tel" autoComplete="tel" inputMode="tel" className={cls("telefono")} value={d.telefono} onChange={(e) => set("telefono", e.target.value)} placeholder="55 1234 5678" /><Err k="telefono" />
                </label>
                <label className="text-sm font-medium text-white/80">Servicio de interés *
                  <select {...aria("servicio")} className={`${cls("servicio")} appearance-none`} value={d.servicio} onChange={(e) => set("servicio", e.target.value)}>
                    <option value="" className="bg-ink-2">Selecciona una opción</option>
                    {contactServiceOptions.map((s) => <option key={s} className="bg-ink-2">{s}</option>)}
                  </select><Err k="servicio" />
                </label>
                <label className="text-sm font-medium text-white/80">Presupuesto estimado
                  <select {...aria("presupuesto")} className={`${cls("presupuesto")} appearance-none`} value={d.presupuesto} onChange={(e) => set("presupuesto", e.target.value)}>
                    <option value="" className="bg-ink-2">Opcional</option>
                    {presupuestos.map((s) => <option key={s} className="bg-ink-2">{s}</option>)}
                  </select>
                </label>
                <label className="text-sm font-medium text-white/80 sm:col-span-2">Cuéntanos sobre tu proyecto *
                  <textarea {...aria("mensaje")} rows={5} className={`${cls("mensaje")} resize-y`} value={d.mensaje} onChange={(e) => set("mensaje", e.target.value)} placeholder="¿Qué necesitas? ¿Qué problema quieres resolver? ¿Tienes alguna fecha en mente?" /><Err k="mensaje" />
                </label>
                <div className="sm:col-span-2">
                  <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
                    <input {...aria("acepto")} type="checkbox" checked={d.acepto} onChange={(e) => set("acepto", e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-electric" />
                    <span>He leído y acepto el <Link href="/aviso-de-privacidad/" className="text-electric underline-offset-4 hover:underline">aviso de privacidad</Link>.</span>
                  </label>
                  <Err k="acepto" />
                </div>
                <button type="submit" disabled={status === "sending"} className="flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-electric px-7 text-base font-semibold text-[#06120a] transition-colors hover:bg-[#93ff63] disabled:opacity-60 sm:col-span-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric">
                  {status === "sending" ? "Enviando…" : "Solicitar cotización"}
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
