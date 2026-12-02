/**
 * Interruptores de funcionalidades del sitio.
 *
 * HERO_3D_ENABLED
 *   Activa la escena 3D del Hero. Para volver a la presentación estática (capturas de proyectos):
 *   - En el despliegue: define la variable de entorno NEXT_PUBLIC_HERO_3D=off y vuelve a construir.
 *   - En el código: cambia el valor por `false`.
 *   Aunque esté activo, el sitio muestra la versión estática si el visitante pidió reducir el
 *   movimiento en su sistema o si su navegador no soporta WebGL.
 */
export const HERO_3D_ENABLED = process.env.NEXT_PUBLIC_HERO_3D !== "off";
