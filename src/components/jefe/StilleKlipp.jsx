import { useStilleKlipp } from './useStilleKlipp'
import '../../styles/stille-klipp.css'
// Modificador .gv-frem (patrón A del sistema de vídeo: tamaño y pie)
import '../../styles/video-system.css'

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
 * El estado vive en useStilleKlipp.js. Estilos: src/styles/stille-klipp.css
 * (clases sk-*). Es el patrón A («destacado») del sistema de vídeo
 * (src/styles/video-system.css): /sykepleierne #hor-selv, /om-oss,
 * /vikar-eller-fast-sykepleier y /spansk-i-alicante/helsenorsk.
 *
 * Opcional:
 *   - `lydFil`: clip que suena al pulsar el botón (por defecto `fil`); en
 *     /om-oss el bucle mudo es el arranque y con sonido va la película entera.
 *   - `pause`: botón «Pause»/«Spill av» para parar el bucle (WCAG 2.2.2,
 *     movimiento de más de 5 s); no sale con movimiento reducido.
 *   - `etikett`: rótulo del botón de sonido; `mork`: sobre navy.
 *   - `mobil` (por defecto true): el clip va dentro de un móvil realista
 *     dibujado en CSS (src/styles/stille-klipp.css, .sk-tlf): cuerpo de
 *     titanio oscuro, Dynamic Island, botones laterales y barra de inicio.
 *     Todo el dibujo es decorativo (aria-hidden); el <video> conserva su
 *     aria-label y su pista .vtt. El vídeo 9:16 entra entero en la pantalla
 *     (franja de estado arriba, barra de inicio abajo): no se recorta nada de
 *     los subtítulos quemados. `mobil={false}`: el marco sobrio de antes.
 *     El ancho del móvil lo da la <figure> (.sk) o, si se fija, .sk-tlf.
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
function KlippVideo({ fil, videoRef, lyd, veksle, posisjon, className = '' }) {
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

/** Iconos del botón «Pause»/«Spill av». */
function PauseIkon({ pauset }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      {pauset
        ? <path d="M4.5 2.8v10.4a.6.6 0 0 0 .9.5l8.2-5.2a.6.6 0 0 0 0-1L5.4 2.3a.6.6 0 0 0-.9.5z" />
        : <path d="M4 2.5h2.6v11H4zM9.4 2.5H12v11H9.4z" />}
    </svg>
  )
}

/** Móvil realista en CSS: solo dibujo (aria-hidden), el vídeo va dentro. */
function Telefon({ children }) {
  return (
    <div className="sk-tlf">
      <div className="sk-ramme">
        <span className="sk-tlf-knapper" aria-hidden="true"><i /><i /><i /><i /></span>
        <div className="sk-skjerm">
          <span className="sk-tlf-status" aria-hidden="true"><span className="sk-tlf-oy" /></span>
          {children}
          <span className="sk-tlf-hjem" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

/** Botón de sonido. Mide video_play solo al activar el sonido. */
function LydKnapp({ fil, lyd, veksle, className = '', etikett = 'Hør med lyd', av = 'Slå av lyden' }) {
  // `fil` es el clip que suena (lydFil si lo hay): es el que se mide.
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

/** Marco vertical (móvil realista por defecto): vídeo + botones debajo, fuera de la imagen. */
export default function StilleKlipp({ fil, lydFil, etikett, pause = false, mork = false, mobil = true, posisjon, className = '', children }) {
  const lydKlipp = lydFil || fil
  const { videoRef, lyd, veksle, pauset, vekslePause, auto } = useStilleKlipp({ lydSrc: lydFil ? lydFil.mp4 : undefined })
  const lydKnapp = <LydKnapp fil={lydKlipp} lyd={lyd} veksle={veksle} etikett={etikett} />
  const video = <KlippVideo fil={fil} videoRef={videoRef} lyd={lyd} veksle={veksle} posisjon={posisjon} />
  return (
    <figure className={['sk', mobil ? 'sk-mobil' : '', mork ? 'sk-mork' : '', className].filter(Boolean).join(' ')}>
      {mobil ? <Telefon>{video}</Telefon> : <div className="sk-ramme">{video}</div>}
      {pause ? (
        <div className="sk-knapper">
          {lydKnapp}
          {auto && !lyd ? (
            <button type="button" className="sk-pause" onClick={vekslePause}>
              <PauseIkon pauset={pauset} />
              <span>{pauset ? 'Spill av' : 'Pause'}</span>
              <span className="sr-only">{pauset ? ' klippet uten lyd' : ' klippet'}</span>
            </button>
          ) : null}
        </div>
      ) : lydKnapp}
      {children ? <figcaption className="sk-tekst">{children}</figcaption> : null}
    </figure>
  )
}
