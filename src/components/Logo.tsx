/* eslint-disable @next/next/no-img-element */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/img/flx-logo.webp"
        alt="Flympux LAB"
        width={160}
        height={160}
        className="h-10 w-10 rounded-full"
      />
      <span className="font-display text-[14px] font-semibold tracking-[0.2em] text-silver">
        FLYMPUX <span className="text-electric">LAB</span>
      </span>
    </span>
  );
}
