import { useCallback, useEffect, useRef, useState } from 'react'
import { autoTillatt, videoSporing } from './video-felles'
import '../../styles/video-system.css'

/**
 * Patrón A del sistema de vídeo: «destacado». Marco vertical grande dentro de
 * la página que se reproduce SIN SONIDO y en bucle mientras se ve. Solo para
 * clips con los subtítulos quemados en la imagen (todos los de videoklipp.js):
 * sin sonido se entienden igual.
 *
 *   - Hasta acercarse (≈1 pantalla) solo hay un <img loading="lazy"> con el
 *     póster; el <video> se monta después con preload="none" y no baja nada
 *     hasta que empieza a reproducirse.
 *   - Se reproduce con la mitad del marco a la vista y se pausa al salir (o al
 *     cambiar de pestaña). Nunca con sonido.
 *   - prefers-reduced-motion o «Ahorro de datos»: no arranca solo; se queda el
 *     póster y el botón.
 *   - «Se med lyd»: vuelve al principio, con sonido y controles del navegador
 *     (es la acción que se mide: video_play). Con `forhandsvisning`, el bucle
 *     mudo es ese clip corto y «Se med lyd» pone `fil` (la película entera).
 *   - «Pause»/«Spill av»: parar el bucle (WCAG 2.2.2, movimiento de más de 5 s).
 *
 * @param {object} fil              Clip de videoklipp.js que se ve con sonido.
 * @param {object} [forhandsvisning] Clip corto para el bucle mudo (por defecto `fil`).
 * @param {string} [tekst]          Título visible bajo el marco.
 * @param {string} [lydEtikett]     Rótulo del botón de sonido.
 * @param {boolean} [mork]          Textos y botones claros sobre navy.
 */
export default function VideoFremhevet({ fil, forhandsvisning, tekst, lydEtikett = 'Se med lyd', mork = false, className = '' }) {
  const stille = forhandsvisning || fil
  const rammeRef = useRef(null)
  const videoRef = useRef(null)
  const [naer, setNaer] = useState(() => typeof window !== 'undefined' && typeof IntersectionObserver === 'undefined')
  const [lyd, setLyd] = useState(false)
  const [spiller, setSpiller] = useState(false)
  const [auto, setAuto] = useState(false)
  const [pauset, setPauset] = useState(false)
  // Estado que leen los observadores sin volver a crearlos.
  const tilstand = useRef({ synlig: false, iSikte: false, pauset: false, lyd: false, auto: false })

  const styr = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    const t = tilstand.current
    const skjult = typeof document !== 'undefined' && document.hidden
    if (t.lyd) {
      if (!t.iSikte || skjult) v.pause()
      return
    }
    if (t.synlig && t.auto && !t.pauset && !skjult) {
      v.muted = true
      v.play()?.catch?.(() => {})
    } else {
      v.pause()
    }
  }, [])

  // Movimiento reducido / ahorro de datos (y si cambia mientras se está en la página).
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const sett = () => {
      tilstand.current.auto = autoTillatt()
      setAuto(tilstand.current.auto)
      styr()
    }
    sett()
    mq?.addEventListener?.('change', sett)
    return () => mq?.removeEventListener?.('change', sett)
  }, [styr])

  // Montar el <video> al acercarse; reproducir/pausar según lo que se ve.
  useEffect(() => {
    const el = rammeRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const naerObs = new IntersectionObserver((e) => {
      if (e.some((x) => x.isIntersecting)) { setNaer(true); naerObs.disconnect() }
    }, { rootMargin: '600px 0px' })
    const synObs = new IntersectionObserver((e) => {
      const x = e[e.length - 1]
      tilstand.current.synlig = x.intersectionRatio >= 0.5
      tilstand.current.iSikte = x.isIntersecting
      styr()
    }, { threshold: [0, 0.5, 1] })
    naerObs.observe(el)
    synObs.observe(el)
    const vedSynlighet = () => styr()
    document.addEventListener('visibilitychange', vedSynlighet)
    return () => {
      naerObs.disconnect()
      synObs.disconnect()
      document.removeEventListener('visibilitychange', vedSynlighet)
    }
  }, [styr])

  // Recién montado el <video>: fuente del bucle mudo (src a mano para que
  // React no la reinicie al cambiar de modo) y primera decisión.
  useEffect(() => {
    const v = videoRef.current
    if (!naer || !v) return
    v.muted = true
    v.src = stille.mp4
    styr()
  }, [naer, stille.mp4, styr])

  const seMedLyd = () => {
    const v = videoRef.current
    if (!v) return
    tilstand.current.lyd = true
    setLyd(true)
    if (forhandsvisning && v.getAttribute('src') !== fil.mp4) v.src = fil.mp4
    v.loop = false
    v.muted = false
    try { v.currentTime = 0 } catch { /* sin metadatos todavía */ }
    v.play()?.catch?.(() => {})
    v.focus()
  }

  const pauseEllerSpill = () => {
    const t = tilstand.current
    t.pauset = !t.pauset
    setPauset(t.pauset)
    styr()
  }

  const aktiv = lyd ? fil : stille
  const klasser = ['gv-frem', mork ? 'gv-mork' : '', lyd ? 'gv-frem-lyd' : '', spiller ? 'gv-frem-spiller' : '', className].filter(Boolean).join(' ')

  return (
    <figure className={klasser}>
      <div ref={rammeRef} className="gv-frem-ramme">
        <img
          className="gv-frem-plakat"
          src={stille.poster.src}
          srcSet={stille.poster.srcSet}
          sizes="(min-width: 768px) 320px, 70vw"
          width="720"
          height="1280"
          alt=""
          loading="lazy"
          decoding="async"
        />
        {naer ? (
          <video
            ref={videoRef}
            className="gv-frem-video"
            poster={stille.poster.src}
            muted
            loop={!lyd}
            playsInline
            preload="none"
            controls={lyd}
            tabIndex={lyd ? 0 : -1}
            aria-label={fil.tittel}
            onPlaying={() => setSpiller(true)}
            onPause={() => setSpiller(false)}
          >
            <track key={aktiv.slug} kind="captions" src={aktiv.vtt} srcLang="nb" label="Norsk (bokmål)" />
          </video>
        ) : null}
        {/* Un clic en el marco = «Se med lyd» (para el ratón; el teclado usa el botón). */}
        {!lyd ? <span className="gv-frem-flate" aria-hidden="true" onClick={seMedLyd} /> : null}
      </div>
      <figcaption className="gv-frem-under">
        <span className="gv-frem-tittel">
          {tekst || fil.tekst}
          {fil.varighet ? <span className="gv-frem-tid">{fil.varighet}</span> : null}
        </span>
        {!lyd ? (
          <span className="gv-frem-knapper">
            <button type="button" className="gv-lyd" onClick={seMedLyd} {...videoSporing(fil.slug)}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.5 7.5h3l4-3.5v12l-4-3.5h-3z" fill="currentColor" stroke="none" />
                <path d="M13.5 7.2a4 4 0 0 1 0 5.6M15.8 5a7 7 0 0 1 0 10" />
              </svg>
              {lydEtikett}
              <span className="gv-sr">{`: ${fil.tittel}${fil.varighet ? ` (${fil.varighet})` : ''}`}</span>
            </button>
            {auto ? (
              <button type="button" className="gv-pause" onClick={pauseEllerSpill}>
                {pauset ? 'Spill av' : 'Pause'}
                <span className="gv-sr">{pauset ? ' klippet uten lyd' : ' klippet'}</span>
              </button>
            ) : null}
          </span>
        ) : null}
      </figcaption>
    </figure>
  )
}
