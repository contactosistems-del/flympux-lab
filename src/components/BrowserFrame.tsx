/* eslint-disable @next/next/no-img-element */

/**
 * Marcos de dispositivo para presentar capturas reales de proyectos.
 * Son puramente visuales: no agregan animaciones ni datos inventados.
 */
export function BrowserFrame({
  src,
  domain,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  domain: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`overflow-hidden rounded-xl border border-line-strong bg-ink-2 shadow-[0_40px_80px_-30px_rgb(0_0_0/.9)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-line bg-white/[0.03] px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <i className="h-2 w-2 rounded-full bg-white/20" />
          <i className="h-2 w-2 rounded-full bg-white/20" />
          <i className="h-2 w-2 rounded-full bg-white/20" />
        </span>
        <span className="mx-auto truncate rounded bg-black/40 px-3 py-0.5 font-mono text-[10px] text-white/50">{domain}</span>
      </div>
      <img
        src={src}
        alt={alt}
        width={1400}
        height={875}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className="block aspect-[16/10] w-full object-cover object-top"
      />
    </figure>
  );
}

export function PhoneFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-[22px] border-[5px] border-[#1d1f1d] bg-black shadow-[0_30px_60px_-20px_rgb(0_0_0/.95)] ${className}`}>
      <img src={src} alt={alt} width={416} height={900} loading="lazy" className="block aspect-[9/19] w-full object-cover object-top" />
    </figure>
  );
}
