import { type ReactNode } from "react";

/** Aparece suavemente al entrar en pantalla (animación 100% CSS, visible aunque falle JavaScript). */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <div className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}

/**
 * Encabezado de sección.
 * El kicker es una referencia breve de la sección; el titular lleva el peso visual.
 */
export function SectionHeader({ kicker, title, text, center = false }: { kicker: string; title: ReactNode; text?: string; /** Obsoleto: las secciones ya no se numeran. */ index?: string; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-[15px] font-medium text-electric">{kicker}</p>
      <h2 className="mt-4 font-display text-[clamp(32px,3.9vw,54px)] font-normal leading-[1.06] tracking-[-0.022em] text-white text-balance">
        {title}
      </h2>
      {text && <p className={`mt-5 max-w-[58ch] text-[17px] leading-[1.6] text-silver-2 ${center ? "mx-auto" : ""}`}>{text}</p>}
    </Reveal>
  );
}

type BtnIcon = "arrow" | "whatsapp" | "none";

/**
 * Botón-enlace del sitio. Jerarquía:
 * - primary: verde de marca sólido. Una sola acción principal por bloque.
 * - ghost: contorno fino; acciones secundarias junto a una primaria.
 * - link: texto subrayado; acciones terciarias dentro de tarjetas o listas.
 */
export function Button({ href, children, variant = "primary", external = false, icon = "none", size = "md", className = "" }: { href: string; children: ReactNode; variant?: "primary" | "ghost" | "link"; external?: boolean; icon?: BtnIcon; size?: "sm" | "md"; className?: string }) {
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric";
  if (variant === "link") {
    return (
      <a href={href} {...ext} className={`group inline-flex items-center gap-2 text-[15px] font-medium text-white underline decoration-white/30 decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-electric hover:decoration-electric ${focus} ${className}`}>
        {icon === "whatsapp" && <WhatsAppIcon size={15} />}
        <span>{children}</span>
      </a>
    );
  }
  const sizing = size === "sm" ? "min-h-11 px-5 text-[14px] gap-2" : "min-h-12 px-6 text-[15px] gap-2.5";
  const styles = variant === "primary"
    ? "bg-electric text-[#051006] hover:bg-[#a4ff7c] active:bg-[#6ae62f]"
    : "border border-white/20 text-white hover:border-white/60 hover:bg-white/[0.04] active:bg-white/[0.08]";
  return (
    <a
      href={href}
      {...ext}
      className={`group inline-flex items-center justify-center rounded-full font-medium transition-[color,background-color,border-color,transform] duration-200 active:scale-[0.985] ${focus} ${sizing} ${styles} ${className}`}
    >
      {icon === "whatsapp" && <WhatsAppIcon size={size === "sm" ? 15 : 17} />}
      <span>{children}</span>
      {icon === "arrow" && (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden>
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
