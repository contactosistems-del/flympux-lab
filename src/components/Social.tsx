import { site, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./ui";

export const FacebookIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
  </svg>
);

export const InstagramIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.3" />
    <circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

type Net = { key: string; label: string; href: string; icon: React.ReactNode; hover: string };

export const networks = (): Net[] => [
  { key: "facebook", label: "Facebook", href: site.social.facebook, icon: <FacebookIcon />, hover: "hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white" },
  { key: "instagram", label: "Instagram", href: site.social.instagram, icon: <InstagramIcon />, hover: "hover:border-white/40 hover:text-white" },
  { key: "whatsapp", label: "WhatsApp", href: waLink(), icon: <WhatsAppIcon size={20} />, hover: "hover:border-[#25D366] hover:bg-[#25D366] hover:text-white" },
];

/** Botones de redes. Si una URL está pendiente en la configuración, el botón se muestra desactivado. */
export function SocialButtons({ withLabels = false }: { withLabels?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {networks().map((n) => {
        const base = `inline-flex h-11 items-center gap-2 rounded-full border border-white/12 text-white/75 transition duration-300 ${withLabels ? "px-4 text-sm font-medium" : "w-11 justify-center"}`;
        return (
          <li key={n.key}>
            {n.href ? (
              <a href={n.href} target="_blank" rel="noopener noreferrer" aria-label={`${n.label} de Flympux LAB (se abre en una pestaña nueva)`} className={`${base} ${n.hover} hover:-translate-y-0.5`}>
                {n.icon}{withLabels && n.label}
              </a>
            ) : (
              <span aria-disabled="true" title={`${n.label}: enlace pendiente de configurar`} className={`${base} cursor-not-allowed opacity-40`}>
                {n.icon}{withLabels && n.label}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export const PhoneIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 4.9 4.9l1.3-2 4 1.6V17a3 3 0 0 1-3 3A15 15 0 0 1 2 7a3 3 0 0 1 3-3z" />
  </svg>
);

/**
 * Botones flotantes de contacto, visibles en todas las páginas:
 * Instagram, Facebook y Llamar como accesos secundarios, y WhatsApp Business como acción principal.
 * Un botón sin URL configurada en site.ts no se muestra.
 */
export function ContactDock() {
  const items = [
    { key: "ig", label: "Instagram", href: site.social.instagram, icon: <InstagramIcon size={20} />, ext: true,
      hover: "hover:border-transparent hover:bg-[linear-gradient(45deg,#f9a825,#e1306c_55%,#833ab4)] hover:text-white" },
    { key: "fb", label: "Facebook", href: site.social.facebook, icon: <FacebookIcon size={20} />, ext: true,
      hover: "hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white" },
    { key: "tel", label: `Llamar ${site.whatsappDisplay}`, href: site.phone ? `tel:${site.phone}` : "", icon: <PhoneIcon size={20} />, ext: false,
      hover: "hover:border-electric hover:bg-electric hover:text-[#051006]" },
  ].filter((i) => i.href);
  return (
    <nav aria-label="Contacto rápido" className="dock fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-2.5 sm:bottom-7 sm:right-7">
      {items.map((it, i) => (
        <a
          key={it.key}
          href={it.href}
          {...(it.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          aria-label={it.ext ? `${it.label} de Flympux LAB (se abre en una pestaña nueva)` : it.label}
          style={{ "--i": i } as React.CSSProperties}
          className={`dock-item group relative grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#0c0e0d]/85 text-white/85 shadow-[0_10px_24px_-12px_rgb(0_0_0/.9)] backdrop-blur-md transition-[background-color,border-color,color,transform] duration-200 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric sm:h-12 sm:w-12 ${it.hover}`}
        >
          {it.icon}
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-[#0c0e0d]/90 px-3 py-1.5 text-[13px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block">
            {it.label}
          </span>
        </a>
      ))}
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp Business (se abre en una pestaña nueva)"
        style={{ "--i": items.length } as React.CSSProperties}
        className="dock-item wa-float group mt-1 flex items-center gap-3 rounded-full bg-[#25D366] p-4 text-white shadow-[0_14px_34px_-12px_rgb(37_211_102/.6)] transition-colors duration-200 hover:bg-[#1fb857] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <WhatsAppIcon size={28} />
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap pr-0 text-sm font-semibold transition-all duration-500 group-hover:max-w-[160px] group-hover:pr-2 sm:inline">
          ¿Hablamos?
        </span>
      </a>
    </nav>
  );
}

/** Compatibilidad: el botón flotante ahora forma parte de ContactDock. */
export const WhatsAppFloat = ContactDock;
