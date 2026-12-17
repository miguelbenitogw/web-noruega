import { useStilleKlipp } from './useStilleKlipp'
import '../../styles/stille-klipp.css'

/**
 * Clip propio que se reproduce SOLO, EN SILENCIO y EN BUCLE mientras está en
 * pantalla (KLIPP de src/data/jefe/videoklipp.js). Sirve porque esos clips
 * llevan los subtítulos en noruego quemados en la imagen: se entienden sin
 * sonido. Reglas:
 *   - muted + playsinline + loop: los navegadores permiten el autoplay así.
 *   - preload="none": nada se descarga hasta que el clip entra en pantalla
 *     (IntersectionObserver); fuera de pantalla se pausa.
 *   - prefers-reduced-motion o «ahorro de datos»: no arranca solo; queda el
 *     póster y el botón lo reproduce.
 *   - NUNCA arranca con sonido: el sonido solo llega con el botón «Hør med
 *     lyd» (o tocando el vídeo), que vuelve al principio y lo reproduce una
 *     vez con sonido; al acabar o al salir de pantalla vuelve al silencio.
 *   - El botón mide `video_play` con data-track-label = slug del clip
 *     (convención de src/lib/clickTracking.js), solo al ACTIVAR el sonido.
 *   - La pista .vtt va sin `default` (los subtítulos ya están en la imagen).
 *
 * Uso: useStilleKlipp() (useStilleKlipp.js) da el estado; <KlippVideo> pinta el <video> y
 * <LydKnapp> el botón, para poder colocar el botón fuera del marco (en la
 * tarjeta del hero). <StilleKlipp> es el marco completo con el botón dentro.
 */

function Hoyttaler({ av }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 7.5h3l4-3.5v12l-4-3.5h-3z" fill="currentColor" stroke="none" />
      {av
        ? <path d="M13.5 7.5l4 5M17.5 7.5l-4 5" />
        : <path d="M13.5 7a4 4 0 0 1 0 6M15.8 4.8a7 7 0 0 1 0 10.4" />}
    </svg>
  )
}

/** El <video> en silencio. `posisjon`: object-position (p. ej. '50% 85%' para
 *  que un marco más ancho que 9:16 conserve cara y subtítulos). */
export function KlippVideo({ fil, videoRef, lyd, veksle, posisjon, className = '' }) {
  return (
    <video
      ref={videoRef}
      className={`sk-video ${className}`.trim()}
      poster={fil.poster.src}
      muted
      playsInline
      loop
      preload="none"
      disablePictureInPicture
      aria-label={`${fil.tittel}. Videoklipp med norske undertekster i bildet; spilles av uten lyd.`}
      onClick={veksle}
      data-track={lyd ? undefined : 'video_play'}
      data-track-label={fil.slug}
      data-track-video-id={fil.slug}
      style={posisjon ? { objectPosition: posisjon } : undefined}
    >
      <source src={fil.mp4} type="video/mp4" />
      {fil.vtt ? <track kind="captions" src={fil.vtt} srcLang="nb" label="Norsk (bokmål)" /> : null}
    </video>
  )
}

/** Botón de sonido. Mide video_play solo al activar el sonido. */
export function LydKnapp({ fil, lyd, veksle, className = '', etikett = 'Hør med lyd', av = 'Slå av lyden' }) {
  return (
    <button
      type="button"
      className={`sk-lyd ${className}`.trim()}
      onClick={veksle}
      data-track={lyd ? undefined : 'video_play'}
      data-track-label={fil.slug}
      data-track-video-id={fil.slug}
    >
      <Hoyttaler av={lyd} />
      <span>{lyd ? av : etikett}</span>
      <span className="sr-only">{`: ${fil.tittel}`}</span>
    </button>
  )
}

/** Marco vertical completo: vídeo + botón de sonido abajo, fuera de la imagen. */
export default function StilleKlipp({ fil, posisjon, className = '', children }) {
  const { videoRef, lyd, veksle } = useStilleKlipp()
  return (
    <figure className={`sk ${className}`.trim()}>
      <div className="sk-ramme">
        <KlippVideo fil={fil} videoRef={videoRef} lyd={lyd} veksle={veksle} posisjon={posisjon} />
      </div>
      <LydKnapp fil={fil} lyd={lyd} veksle={veksle} />
      {children ? <figcaption className="sk-tekst">{children}</figcaption> : null}
    </figure>
  )
}
