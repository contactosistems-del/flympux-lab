# Flympux LAB — Sitio web corporativo

Sitio en **Next.js 15 + React 19 + Tailwind CSS 4**, exportado como sitio estático (carpeta `out/`).

## Comandos
```bash
npm install
npm run dev     # desarrollo en http://localhost:3000
npm run build   # genera /out listo para publicar
```

## Estructura del proyecto
```
src/
  app/          Rutas (Next.js App Router): inicio, galería, aviso de privacidad, sitemap y robots
  components/   Secciones y componentes de interfaz (ui.tsx contiene los componentes base)
  content/      Contenido editable, separado del diseño
    services.ts   Servicios complementarios (NFC, soporte a domicilio), opciones del formulario y pie
    catalog.ts    Catálogo comercial: 9 líneas de servicio, paquetes, textos y precios
    solutions.ts  Soluciones por tipo de negocio
    projects.ts   Portafolio de proyectos reales
    process.ts    Etapas del proceso comercial y de desarrollo
    production.ts Reels de muestra (/public/reels); agrega aquí cada Reel nuevo
  lib/site.ts   Datos de contacto, redes, dirección del sitio y navegación
public/         Imágenes, capturas de proyectos y galería
```

Para cambiar textos, servicios, proyectos o paquetes se edita `src/content/`; los componentes no contienen datos.

## Catálogo de servicios

Cada línea de `src/content/catalog.ts` genera su página en `/servicios/<slug>/` (problema, beneficios,
paquetes, ejemplos reales y botones de WhatsApp) y aparece en Servicios, Paquetes, pie y formulario.

- **Precio pendiente:** deja `price: null`; el sitio muestra «Cotizar». Al definirlo, escribe el número (MXN).
- **Datos por confirmar:** la lista `pending` de cada paquete es solo interna y nunca se muestra al público.
- **Nuevo Reel:** copia el MP4 y su portada a `/public/reels`, agrégalo en `production.ts` y su id en `reels` de la línea.

## Sistema visual
- Colores y tipografías definidos como variables en `src/app/globals.css` (bloque `@theme`).
- Tipografías locales (sin servicios externos): Barlow Condensed (títulos), IBM Plex Sans (texto) e IBM Plex Mono (etiquetas técnicas).
- El verde de marca (`electric`) se reserva para llamadas a la acción y acentos.

## Hero 3D
- Escena en `src/components/three/` (Three.js + React Three Fiber): núcleo de partículas (`ParticleCore`), paneles con capturas reales (`ProjectPanels`) y escena/cámara (`HeroScene`). La calidad se ajusta por dispositivo en `quality.ts`.
- `src/components/HeroVisual.tsx` muestra primero la composición estática con capturas y, cuando el navegador queda libre, carga la escena y hace un fundido.
- La escena se pausa cuando el Hero sale de pantalla y no se muestra si el visitante pidió reducir el movimiento o si no hay WebGL.
- Inicio según el equipo (`quality.ts`): en computadora y celulares capaces la escena arranca al terminar la carga; en celulares de gama baja (4 núcleos o menos, o 3 GB de memoria o menos) arranca con el primer scroll o toque. En celular la escena es un fondo del titular sin paneles (`HeroBackdrop`).
- **Medir en un dispositivo real**: abrir la página con `?rendimiento` (p. ej. `/?rendimiento`) muestra FPS, calidad elegida y si la escena está activa.
- **Desactivar el 3D**: definir `NEXT_PUBLIC_HERO_3D=off` en el entorno de despliegue (o cambiar `HERO_3D_ENABLED` en `src/lib/features.ts`) y volver a construir. El paquete 3D deja de descargarse.

## Configuración (un solo archivo)
Todo lo editable está en **`src/lib/site.ts`**:
- `whatsapp`, `whatsappDisplay`, `whatsappMessage` — número y mensaje del botón flotante y de todos los botones.
- `social.facebook` y `social.instagram` — **PENDIENTES**. Mientras estén vacíos, los botones aparecen como "pronto" y no llevan a ningún enlace.
- `email` — **PENDIENTE** (opcional).
- `url` — dirección pública del sitio. Por defecto `https://flympux-lab.vercel.app`; para un dominio propio, define `NEXT_PUBLIC_SITE_URL`.
- `founder` — nombre y cargo del fundador (sección Nosotros y datos estructurados).
- `formEndpoint` — opcional (`NEXT_PUBLIC_FORM_ENDPOINT`). Si configuras Formspree/Web3Forms, el formulario también llega por correo. Sin él, el formulario valida los datos y arma el mensaje para enviarlo por WhatsApp.

## Galería (sin reconstruir el sitio)
La galería se lee en el navegador desde `public/galeria/galeria.json` (en producción: `/galeria/galeria.json`).
1. Sube la foto a la carpeta `galeria/` del sitio publicado (o a `public/galeria/` en el repo).
2. Agrega un objeto a `items`:
```json
{ "src": "galeria/mi-proyecto.webp", "titulo": "Nombre", "categoria": "Páginas web", "descripcion": "Texto corto" }
```
Categorías: `Páginas web`, `Sistemas`, `Aplicaciones`, `Proyectos digitales`. Usa `"ilustrativa": true` o `"etiqueta": "..."` para imágenes de ejemplo. Borra los ejemplos cuando tengas fotos reales.

## Seguridad
- Nunca subir credenciales al repositorio: `.env*` y `.dev.vars` están excluidos en `.gitignore`.

## Publicar en Vercel con dominio propio
1. Sube este proyecto a GitHub.
2. En Vercel: *Add New → Project* → importa el repo (detecta Next.js solo).
3. *Settings → Domains* → agrega tu dominio y sigue las instrucciones DNS.

## Imágenes
- Las fotografías de stock se están reemplazando por capturas reales de proyectos y recursos propios.
- `public/proyectos/`: capturas de los sitios reales de Flympux LAB.
