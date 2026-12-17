import { useRef, useState } from 'react'
import VideoDialog from './VideoDialog'
import { videoSporing } from './video-felles'
import '../../styles/video-system.css'

/**
 * Patrón B del sistema de vídeo: «tarjeta de vídeo». Póster vertical, duración
 * y título; el clic abre el modal (VideoDialog) y ahí se reproduce con sonido.
 * También es el patrón D (YouTube): con `youtube` en vez de `fil` el póster es
 * local y el iframe de youtube-nocookie.com solo se monta al abrir; la
 * tarjeta avisa de que se reproduce desde YouTube.
 *
 * Tamaños (`storrelse`):
 *   - 'kort' (por defecto): tarjeta media, el póster manda.
 *   - 'rad': fila compacta (póster pequeño + texto) para dentro de una
 *     tarjeta de persona o un paso, donde el vídeo es un extra.
 * `mork`: textos claros sobre fondo navy.
 *
 * @param {object} [fil]        Clip propio (KLIPP/FILM de src/data/jefe/videoklipp.js).
 * @param {object} [youtube]    { id, tittel, tekst, poster } (YT de videoklipp.js).
 * @param {string} [etikett]    Rótulo corto sobre el título («Se klipp»).
 * @param {string} [tekst]      Título visible (por defecto el del clip).
 */
export default function VideoKort({ fil, youtube, etikett = 'Se klipp', tekst, storrelse = 'kort', mork = false, className = '' }) {
  const [apen, setApen] = useState(false)
  const knappRef = useRef(null)
  const kilde = fil || youtube
  const videoId = fil ? fil.slug : youtube.id
  const synligTekst = tekst || kilde.tekst
  const plakat = kilde.poster

  const klasser = ['gv-kort', `gv-${storrelse}`, mork ? 'gv-mork' : '', className].filter(Boolean).join(' ')

  return (
    <div className={klasser}>
      <button
        ref={knappRef}
        type="button"
        className="gv-kort-knapp"
        aria-haspopup="dialog"
        onClick={() => setApen(true)}
        {...videoSporing(videoId)}
      >
        <span className="gv-plakat">
          <img
            className="gv-plakat-bilde"
            src={plakat.src}
            srcSet={plakat.srcSet}
            sizes={storrelse === 'rad' ? '88px' : '(min-width: 768px) 260px, 62vw'}
            width="720"
            height="1280"
            alt=""
            loading="lazy"
            decoding="async"
          />
          <span className="gv-plakat-spill" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 1.6v10.8a.5.5 0 0 0 .77.42l8.4-5.4a.5.5 0 0 0 0-.84L3.77 1.18A.5.5 0 0 0 3 1.6z" fill="currentColor" /></svg>
            {kilde.varighet ? <span>{kilde.varighet}</span> : null}
          </span>
        </span>
        <span className="gv-kort-tekst">
          <span className="gv-etikett">{etikett}</span>
          <span className="gv-kort-tittel">{synligTekst}</span>
          {youtube ? <span className="gv-kort-merk">Spilles av fra YouTube</span> : null}
          <span className="gv-sr">{`: ${kilde.tittel}${kilde.varighet ? ` (${kilde.varighet})` : ''}`}</span>
        </span>
      </button>
      <VideoDialog
        apen={apen}
        vedLukk={() => setApen(false)}
        tilbakeRef={knappRef}
        tittel={kilde.tittel}
        fil={fil}
        youtube={youtube?.id}
      />
    </div>
  )
}
