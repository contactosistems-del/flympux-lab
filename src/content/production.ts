/**
 * Reels propios de FLYMPUX LAB usados como portafolio de producción audiovisual.
 * Archivos en /public/reels: versión web 720x1280 (MP4 H.264) + portada JPG.
 * Para agregar un Reel nuevo: exporta la versión web con el mismo formato y añade una entrada aquí.
 * Los paquetes y precios de esta línea están en src/content/catalog.ts (slug "produccion-audiovisual").
 */
export type ShowcaseReel = { id: string; title: string; video: string; poster: string };

export const showcaseReels: ShowcaseReel[] = [
  { id: "reel-02", title: "Presentación del estudio", video: "/reels/reel-02.mp4", poster: "/reels/reel-02.jpg" },
  { id: "reel-03", title: "Sistemas y plataformas empresariales", video: "/reels/reel-03.mp4", poster: "/reels/reel-03.jpg" },
  { id: "reel-04", title: "Soporte computacional", video: "/reels/reel-04.mp4", poster: "/reels/reel-04.jpg" },
];

export const getReel = (id: string) => showcaseReels.find((r) => r.id === id);
