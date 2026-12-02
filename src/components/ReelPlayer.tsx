"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Reproductor vertical para los Reels del portafolio.
 * - No descarga el video hasta que entra en pantalla (preload="none" + IntersectionObserver).
 * - Se reproduce en silencio y en bucle mientras está visible; se pausa al salir.
 * - Con "reducir movimiento" activo no se reproduce solo: el visitante decide con el botón.
 */
export function ReelPlayer({ src, poster, title }: { src: string; poster: string; title: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        else { el.pause(); setPlaying(false); }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().then(() => setPlaying(true)).catch(() => {});
    else { el.pause(); setPlaying(false); }
  };

  const toggleSound = () => {
    const el = video.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
    if (el.paused) el.play().then(() => setPlaying(true)).catch(() => {});
  };

  return (
    <figure className="relative overflow-hidden rounded-[28px] border-[6px] border-[#1d1f1d] bg-black shadow-[0_40px_80px_-30px_rgb(0_0_0/.9),0_0_60px_-20px_rgb(124_255_61/.35)]">
      <video
        ref={video}
        className="block aspect-[9/16] w-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`Reel: ${title}`}
        onClick={togglePlay}
      />
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-10 font-mono text-[12px] text-white/80">
        {title}
      </figcaption>
      <div className="absolute right-3 top-3 flex gap-2">
        <button type="button" onClick={togglePlay} aria-label={playing ? "Pausar Reel" : "Reproducir Reel"}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur">
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><rect x="5" y="4" width="5" height="16" rx="1" /><rect x="14" y="4" width="5" height="16" rx="1" /></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M7 4l13 8-13 8z" /></svg>
          )}
        </button>
        <button type="button" onClick={toggleSound} aria-label={muted ? "Activar sonido" : "Silenciar"}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />
            {muted ? <path d="M17 9l5 6M22 9l-5 6" /> : <path d="M17 8a5 5 0 0 1 0 8M19.5 5.5a9 9 0 0 1 0 13" />}
          </svg>
        </button>
      </div>
    </figure>
  );
}
