import { useCallback, useEffect, useId, useRef, useState } from 'react'
import '../../styles/video-lightbox.css'

/**
 * Miniatura vertical de un YouTube Short que abre el vídeo en un modal.
 *
 * Patrón facade: hasta el clic solo se pide la miniatura (i.ytimg.com, permitido
 * en img-src de la CSP). El iframe de youtube-nocookie.com (frame-src en
 * vercel.json) se monta al abrir y se desmonta al cerrar, así el vídeo se para.
 *
 * El modal es un <dialog> nativo abierto con showModal(): el resto de la página
 * queda inerte (el foco no sale del diálogo), Escape lo cierra (evento cancel)
 * y el foco vuelve al botón de la miniatura. También cierra al pulsar el fondo.
 *
 * Estilos: src/styles/video-lightbox.css (clases vl-*). Sirve dentro y fuera
 * de las páginas del jefe: los tokens de .gwk llevan valor de respaldo.
 *
 * Vídeo propio (prop `fil`, p. ej. KLIPP de src/data/jefe/videoklipp.js): en vez
 * del iframe se monta un <video> local (controls, playsinline, preload="none",
 * póster y pista de subtítulos). Nada se descarga hasta abrir el modal; al
 * abrirlo arranca porque el clic del usuario es la orden de reproducir (nunca
 * se reproduce solo al cargar la página). Al cerrar se desmonta y se para.
 * `variant="kompakt"`: miniatura pequeña con el rótulo al lado, para meterla
 * dentro de una tarjeta o un paso sin abrir hueco.
 */

const miniatyr = (id) => `https://i.ytimg.com/vi/${id}/oardefault.jpg`
const embed = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`

function Spill() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M6.5 4.2v11.6a.6.6 0 0 0 .92.5l9-5.8a.6.6 0 0 0 0-1L7.42 3.7a.6.6 0 0 0-.92.5z" fill="currentColor" />
    </svg>
  )
}

function Kryss() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M5 5l10 10M15 5L5 15" />
    </svg>
  )
}

/**
 * @param {string} [id]      ID del vídeo de YouTube (si no hay `fil`).
 * @param {string} tittel    Título completo: nombre del diálogo y del iframe.
 * @param {string} etikett   Rótulo corto sobre la miniatura («Se video»).
 * @param {string} [tekst]   Título corto visible bajo el rótulo.
 * @param {string} [lukk]    Texto accesible del botón de cerrar.
 * @param {string} [className] Clases extra (p. ej. `vl-mork` sobre fondo oscuro).
 * @param {{src:string,srcSet?:string}} [bilde] Miniatura local (webp) en vez de
 *   la de YouTube: oardefault.jpg de un Short pesa hasta 380 KB (1080×1920).
 * @param {{slug:string,mp4:string,vtt?:string,poster:{src:string,srcSet?:string},varighet?:string}} [fil]
 *   Vídeo propio servido desde nuestro dominio (ver arriba).
 * @param {'kompakt'} [variant] Miniatura pequeña en fila.
 */
export default function VideoLightbox({ id, tittel, etikett = 'Se video', tekst, lukk = 'Lukk video', className = '', bilde, fil, variant }) {
  const [apen, setApen] = useState(false)
  const dialogRef = useRef(null)
  const knappRef = useRef(null)
  const lukkRef = useRef(null)
  const videoRef = useRef(null)
  const tittelId = useId()
  const miniBilde = fil ? fil.poster : bilde

  const lukkDialog = useCallback(() => {
    dialogRef.current?.close()
  }, [])

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return undefined
    if (apen && !d.open) {
      d.showModal()
      lukkRef.current?.focus()
      // Vídeo propio: el clic en la miniatura ya es la orden de reproducir.
      // Si el navegador lo bloquea, quedan los controles a la vista.
      videoRef.current?.play?.()?.catch?.(() => {})
    }
    if (!apen) return undefined
    const html = document.documentElement
    const forrige = html.style.overflow
    html.style.overflow = 'hidden'
    return () => { html.style.overflow = forrige }
  }, [apen])

  // `close` llega tanto del botón como de Escape (cancel → close) y del fondo.
  const vedLukk = () => {
    setApen(false)
    knappRef.current?.focus()
  }

  // Clic fuera del recuadro: el objetivo es el propio <dialog> (su ::backdrop).
  const vedKlikk = (e) => {
    if (e.target === dialogRef.current) lukkDialog()
  }

  // Foco atrapado: el diálogo solo tiene dos paradas, el botón de cerrar y el
  // reproductor. Tab y Mayús+Tab saltan entre ellas sin salir al navegador
  // (sin esto, Chrome se salta el iframe mientras carga y el foco se escapa).
  // Dentro del iframe las teclas son de YouTube: ahí Escape no llega a la página.
  const vedTast = (e) => {
    if (e.key !== 'Tab') return
    const fokuserbare = [...(dialogRef.current?.querySelectorAll('button, iframe, video') || [])]
    if (fokuserbare.length < 2) {
      e.preventDefault()
      return
    }
    const i = fokuserbare.indexOf(document.activeElement)
    const neste = e.shiftKey ? i - 1 : i + 1
    e.preventDefault()
    fokuserbare[(neste + fokuserbare.length) % fokuserbare.length].focus()
  }

  return (
    <div className={`vl ${variant ? `vl-${variant}` : ''} ${className}`.replace(/\s+/g, ' ').trim()}>
      <button
        ref={knappRef}
        type="button"
        className="vl-knapp"
        aria-haspopup="dialog"
        onClick={() => setApen(true)}
        data-track="video_play"
        data-track-video-id={fil ? fil.slug : id}
        data-track-label={fil ? fil.slug : undefined}
      >
        <span className="vl-bilde">
          <img src={miniBilde?.src || miniatyr(id)} srcSet={miniBilde?.srcSet} sizes={miniBilde?.srcSet ? (variant === 'kompakt' ? '72px' : '(min-width: 768px) 280px, 200px') : undefined} width="720" height="1280" alt="" loading="lazy" decoding="async" />
          <span className="vl-spill"><Spill /></span>
          {fil?.varighet ? <span className="vl-tid" aria-hidden="true">{fil.varighet}</span> : null}
        </span>
        <span className="vl-tekst">
          <span className="vl-etikett">{etikett}</span>
          {tekst ? <span className="vl-tittel">{tekst}</span> : null}
          <span className="sr-only">{`: ${tittel}${fil?.varighet ? ` (${fil.varighet})` : ''}`}</span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="vl-dialog"
        aria-labelledby={tittelId}
        onClose={vedLukk}
        onClick={vedKlikk}
        onKeyDown={vedTast}
      >
        <div className="vl-boks">
          <div className="vl-topp">
            <h2 id={tittelId} className="vl-dialog-tittel">{tittel}</h2>
            <button ref={lukkRef} type="button" className="vl-lukk" onClick={lukkDialog} aria-label={lukk}>
              <Kryss />
            </button>
          </div>
          <div className="vl-ramme">
            {apen && fil ? (
              <video
                ref={videoRef}
                src={fil.mp4}
                poster={fil.poster.src}
                controls
                playsInline
                preload="none"
                aria-label={tittel}
              >
                {fil.vtt ? <track kind="captions" src={fil.vtt} srcLang="nb" label="Norsk (bokmål)" /> : null}
              </video>
            ) : null}
            {apen && !fil ? (
              <iframe
                src={embed(id)}
                title={tittel}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : null}
          </div>
        </div>
      </dialog>
    </div>
  )
}
