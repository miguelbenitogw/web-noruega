/**
 * Piezas comunes del sistema de vídeo (src/components/video/*).
 *
 * Reglas del sistema (ver la cabecera de src/styles/video-system.css):
 * nunca autoplay con sonido; nada de terceros antes de un clic; prefers-
 * reduced-motion o «Ahorro de datos» = sin autoplay; preload="none".
 * El bucle sin sonido (patrón A) vive en StilleKlipp/useStilleKlipp (jefe/).
 */

export const ytEmbed = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`

/**
 * Atributos de medición (convención de src/lib/clickTracking.js):
 * video_play con video_id y label = slug del clip propio o ID de YouTube.
 */
export const videoSporing = (videoId) => ({
  'data-track': 'video_play',
  'data-track-video-id': videoId,
  'data-track-label': videoId,
})
