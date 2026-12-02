"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Observador único de animaciones para toda la página (se monta una vez en layout.tsx).
 *
 * - `.reveal`: el elemento aparece al entrar en pantalla y queda visible (data-revealed="true").
 * - `[data-animate]` y las secciones de <main>: reciben data-inview="true|false" para que las
 *   animaciones en bucle (CSS) solo se ejecuten mientras están en pantalla.
 *
 * Sin JavaScript, o antes de montarse, todo el contenido es visible: el estado oculto solo se
 * aplica cuando <html> tiene data-anim (ver globals.css).
 */
export function AnimationObserver() {
  // Se vuelve a ejecutar en cada cambio de página para observar los elementos de la página nueva.
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const loops = Array.from(document.querySelectorAll<HTMLElement>("[data-animate], main > section"));

    // Lo que ya está en pantalla se marca antes de activar los estados ocultos, para evitar parpadeos.
    const inViewport = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    };
    reveals.forEach((el) => inViewport(el) && (el.dataset.revealed = "true"));
    loops.forEach((el) => (el.dataset.inview = inViewport(el) ? "true" : "false"));
    root.dataset.anim = "on";

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealed = "true";
          revealObserver.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const loopObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) (entry.target as HTMLElement).dataset.inview = entry.isIntersecting ? "true" : "false";
    });

    reveals.filter((el) => !el.dataset.revealed).forEach((el) => revealObserver.observe(el));
    loops.forEach((el) => loopObserver.observe(el));
    return () => {
      revealObserver.disconnect();
      loopObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
