import { useCallback, useEffect, useId, useRef } from 'react'
import { ytEmbed } from './video-felles'

/**
 * Modal de vídeo del sistema de vídeo (VideoKort, VideoPar). Mismo patrón que
 * VideoLightbox: <dialog> nativo con showModal() (el resto de la página queda
 * inerte), Escape cierra (cancel → close), clic en el fondo cierra, el foco va
 * al botón de cerrar y vuelve al botón que lo abrió.
 *
 * Contenido: un <video> propio (controles, playsinline, póster, pista .vtt) o,
 * si es de YouTube, el iframe de youtube-nocookie.com. Los dos se montan solo
 * con el modal abierto: antes del clic no se pide nada, y al cerrar se paran.
 *
 * @param {boolean} apen
 * @param {() => void} vedLukk     Se llama al cerrarse (botón, Escape o fondo).
 * @param {{current: HTMLElement|null}} tilbakeRef  Recibe el foco al cerrar.
 * @param {string} tittel          Nombre del diálogo y del reproductor.
 * @param {object} [fil]           Clip propio (KLIPP/FILM de videoklipp.js).
 * @param {string} [youtube]       ID de YouTube si no hay `fil`.
 * @param {string} [lukk]          Texto accesible del botón de cerrar.
 */
export default function VideoDialog({ apen, vedLukk, tilbakeRef, tittel, fil, youtube, lukk = 'Lukk video' }) {
  const dialogRef = useRef(null)
  const lukkRef = useRef(null)
  const videoRef = useRef(null)
  const tittelId = useId()

  const lukkDialog = useCallback(() => dialogRef.current?.close(), [])

  useEffect(() => {
    const d = dialogRef.current
    if (!d || !apen) return undefined
    if (!d.open) {
      d.showModal()
      lukkRef.current?.focus()
      // El clic del usuario es la orden de reproducir (con sonido). Si el
      // navegador lo bloquea, quedan los controles a la vista.
      videoRef.current?.play?.()?.catch?.(() => {})
    }
    const html = document.documentElement
    const forrige = html.style.overflow
    html.style.overflow = 'hidden'
    return () => { html.style.overflow = forrige }
  }, [apen])

  const vedClose = () => {
    vedLukk()
    tilbakeRef?.current?.focus()
  }

  const vedKlikk = (e) => {
    if (e.target === dialogRef.current) lukkDialog()
  }

  // Foco atrapado entre el botón de cerrar y el reproductor.
  const vedTast = (e) => {
    if (e.key !== 'Tab') return
    const fokuserbare = [...(dialogRef.current?.querySelectorAll('button, iframe, video') || [])]
    e.preventDefault()
    if (fokuserbare.length < 2) return
    const i = fokuserbare.indexOf(document.activeElement)
    const neste = e.shiftKey ? i - 1 : i + 1
    fokuserbare[(neste + fokuserbare.length) % fokuserbare.length].focus()
  }

  return (
    <dialog
      ref={dialogRef}
      className="gv-dialog"
      aria-labelledby={tittelId}
      onClose={vedClose}
      onClick={vedKlikk}
      onKeyDown={vedTast}
    >
      <div className="gv-boks">
        <div className="gv-topp">
          <h2 id={tittelId} className="gv-dialog-tittel">{tittel}</h2>
          <button ref={lukkRef} type="button" className="gv-lukk" onClick={lukkDialog} aria-label={lukk}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
        </div>
        <div className="gv-spiller">
          {apen && fil ? (
            <video ref={videoRef} src={fil.mp4} poster={fil.poster.src} controls playsInline preload="none" aria-label={tittel}>
              {fil.vtt ? <track kind="captions" src={fil.vtt} srcLang="nb" label="Norsk (bokmål)" /> : null}
            </video>
          ) : null}
          {apen && !fil && youtube ? (
            <iframe
              src={ytEmbed(youtube)}
              title={tittel}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : null}
        </div>
      </div>
    </dialog>
  )
}
