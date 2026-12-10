/**
 * Producción de Reels: portafolio y paquetes.
 *
 * Los videos viven en /public/reels (9:16, 720×1280, H.264, sin audio).
 * Para agregar un Reel: copia el .mp4 y su portada .jpg a /public/reels y agrega una entrada aquí.
 */
export type Reel = {
  id: string;
  title: string;
  /** Servicio o tema que muestra el Reel. */
  tag: string;
  src: string;
  poster: string;
  /** Duración en segundos (para el código de tiempo). */
  duration: number;
};

export const reels: Reel[] = [
  { id: "general", title: "Flympux LAB", tag: "Marca", src: "/reels/general.mp4", poster: "/reels/general.jpg", duration: 32 },
  { id: "paginas-web", title: "Páginas web", tag: "Servicio", src: "/reels/paginas-web.mp4", poster: "/reels/paginas-web.jpg", duration: 15 },
  { id: "tarjetas-nfc", title: "Tarjetas NFC", tag: "Producto", src: "/reels/tarjetas-nfc.mp4", poster: "/reels/tarjetas-nfc.jpg", duration: 15 },
  { id: "camaras-jfx", title: "Cámaras JFX", tag: "Seguridad", src: "/reels/camaras-jfx.mp4", poster: "/reels/camaras-jfx.jpg", duration: 15 },
  { id: "soporte", title: "Soporte a domicilio", tag: "Servicio", src: "/reels/soporte.mp4", poster: "/reels/soporte.jpg", duration: 15 },
];

export type ReelPackage = {
  id: string;
  name: string;
  /** Precio en MXN aprobado por Flympux LAB. */
  price: number;
  reels: number;
  /** Duración máxima de cada Reel, en segundos. */
  maxSeconds: number;
  featured?: boolean;
};

export const reelPackages: ReelPackage[] = [
  { id: "reels-25", name: "Reels 25", price: 500, reels: 3, maxSeconds: 25 },
  { id: "reels-60", name: "Reels 60", price: 1000, reels: 3, maxSeconds: 60, featured: true },
];
