"use client";
import { type ReactNode, type MouseEvent } from "react";

/** Aparece suavemente al entrar en pantalla (animación 100% CSS, visible aunque falle JavaScript). */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <div className={`reveal ${className}`} style={delay ? { animationDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}

/** Mueve el reflector de la tarjeta con el cursor. */
export const trackSpot = (e: MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/**
 * Encabezado de sección.
 * `index` agrega la numeración técnica ("01 / Servicios"); si se omite, solo se muestra el kicker.
 */
export function SectionHeader({ kicker, title, text, index, center = false }: { kicker: string; title: ReactNode; text?: string; index?: string; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="inline-flex items-center gap-2 font-mono text-[13px] text-electric">
        {index && <span className="text-white/40">{index} /</span>}
        {kicker}
      </p>
      <h2 className="mt-4 font-display text-[clamp(32px,4.6vw,54px)] font-semibold leading-[1.04] tracking-[-0.03em] text-balance text-gradient">
        {title}
      </h2>
      {text && <p className={`mt-5 text-lg leading-relaxed text-muted ${center ? "mx-auto" : ""} max-w-2xl`}>{text}</p>}
    </Reveal>
  );
}

type BtnIcon = "arrow" | "whatsapp" | "none";

/**
 * Botón-enlace del sitio.
 * - primary: verde de marca sólido, reservado para la acción principal de cada bloque.
 * - ghost: contorno fino sobre fondo oscuro, para acciones secundarias.
 */
export function Button({ href, children, variant = "primary", external = false, icon, size = "md", className = "" }: { href: string; children: ReactNode; variant?: "primary" | "ghost"; external?: boolean; icon?: BtnIcon; size?: "sm" | "md"; className?: string }) {
  const ic: BtnIcon = icon ?? (variant === "primary" ? "arrow" : "none");
  const sizing = size === "sm" ? "min-h-10 px-4 text-sm gap-2" : "min-h-[50px] px-6 text-[15px] gap-2.5";
  const styles = variant === "primary"
    ? "bg-electric text-[#06120a] hover:bg-[#93ff63]"
    : "border border-line-strong text-white hover:border-white/40 hover:bg-white/[0.04]";
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center justify-center rounded-full font-semibold tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric ${sizing} ${styles} ${className}`}
    >
      {ic === "whatsapp" && <WhatsAppIcon size={size === "sm" ? 15 : 17} />}
      <span>{children}</span>
      {ic === "arrow" && (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )}
    </a>
  );
}

export const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="transition-transform group-hover:translate-x-0.5" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const WhatsAppIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.4z" />
  </svg>
);

export const LockIcon = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);
