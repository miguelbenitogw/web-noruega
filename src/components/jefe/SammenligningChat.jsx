import { useEffect, useId, useRef, useState } from 'react'
import { slug } from '../../lib/clickTracking'
import { MOMENTER } from './sammenligningMomenter'

/**
 * Comparación vikar / fast en MÓVIL (≤767 px): tres chats, uno por momento
 * (Før første vakt / De første månedene / Over tid). Idea: la diferencia
 * contada como una conversación. Cada fila de SAMMENLIGNING es un área
 * (separador centrado, como la fecha de un chat), una burbuja gris a la
 * izquierda (vikar) y una navy a la derecha (fijo). Solo se usan los textos
 * de los datos. Estilos: src/styles/movil-v4-sider.css.
 *
 * - Un solo chat pintado: los otros llevan `hidden` (display:none), así que
 *   nunca hay dos momentos visibles a la vez, ni a mitad de un cambio. El
 *   texto de todos sigue en el DOM (y el HTML estático del prerender trae la
 *   tabla completa desde los datos).
 * - Pestañas ARIA (tablist/tab/tabpanel): flechas, Inicio y Fin.
 * - La primera vez que el chat entra en pantalla, sus burbujas llegan una
 *   tras otra; con prefers-reduced-motion salen todas a la vez. Al cambiar de
 *   chat, el nuevo se ve completo enseguida.
 * - Medición: data-track="compare_moment" en cada pestaña (clickTracking.js).
 */
const PAUSE = 650
const TODAS = Number.POSITIVE_INFINITY

const roligBevegelse = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function SammenligningChat({ data }) {
  const [steg, setSteg] = useState(0)
  // Burbujas ya «llegadas» del chat activo (TODAS = sin animación pendiente).
  const [vist, setVist] = useState(() => (roligBevegelse() ? TODAS : 0))
  const ref = useRef(null)
  const faner = useRef([])
  const tidtaker = useRef(0)
  const id = useId()

  useEffect(() => {
    const el = ref.current
    if (!el || vist === TODAS) return undefined
    const total = MOMENTER[0].rader.length * 2
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      let n = 0
      const tikk = () => {
        n += 1
        setVist(n >= total ? TODAS : n)
        if (n < total) tidtaker.current = window.setTimeout(tikk, PAUSE)
      }
      tidtaker.current = window.setTimeout(tikk, 250)
    }, { threshold: 0.25 })
    io.observe(el)
    return () => { io.disconnect(); window.clearTimeout(tidtaker.current) }
    // Solo al montar: la animación ocurre una vez.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const velg = (s) => {
    window.clearTimeout(tidtaker.current)
    setVist(TODAS)
    setSteg(s)
  }

  const tast = (i) => (e) => {
    const n = MOMENTER.length
    const mål = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key]
    if (mål === undefined) return
    e.preventDefault()
    const s = (mål + n) % n
    velg(s)
    faner.current[s]?.focus()
  }

  const rad = (omrade) => data.rader.find((r) => r.omrade === omrade)

  return (
    <div className="sml-chat" ref={ref}>
      <div className="sml-intro"><h2>{data.tittel}</h2></div>
      <div className="sml-chat-faner" role="tablist" aria-label={data.tittel}>
        {MOMENTER.map((m, i) => (
          <button
            key={m.navn}
            ref={(b) => { faner.current[i] = b }}
            type="button"
            role="tab"
            id={`${id}-fane-${i}`}
            aria-selected={i === steg}
            aria-controls={`${id}-chat-${i}`}
            tabIndex={i === steg ? 0 : -1}
            onClick={() => velg(i)}
            onKeyDown={tast(i)}
            data-track="compare_moment"
            data-track-when="open"
            data-track-label={slug(m.navn)}
          >
            {m.navn}
          </button>
        ))}
      </div>
      <div className="sml-chat-skjerm">
        {MOMENTER.map((m, i) => (
          <div
            key={m.navn}
            className="sml-chat-logg"
            role="tabpanel"
            id={`${id}-chat-${i}`}
            aria-labelledby={`${id}-fane-${i}`}
            hidden={i !== steg}
          >
            <p className="sml-chat-topp" aria-hidden="true">{m.navn}</p>
            <ol>
              {m.rader.map(rad).map((r, j) => {
                const iVent = i === steg && vist !== TODAS
                const kommer = (k) => (iVent && k >= vist ? ' kommer' : '')
                return (
                  <li key={r.omrade} className="sml-chat-runde">
                    <h3 className={`sml-chat-dato${kommer(j * 2)}`}>{r.omrade}</h3>
                    <div className={`sml-chat-boble vikar${kommer(j * 2)}`}>
                      {j === 0 ? <span className="sml-chat-fra">{data.kolVikar}</span> : <span className="sr-only">{data.kolVikar}: </span>}
                      <p>{r.vikar}</p>
                    </div>
                    <div className={`sml-chat-boble gw${kommer(j * 2 + 1)}`}>
                      {j === 0 ? <span className="sml-chat-fra">{data.kolGw}</span> : <span className="sr-only">{data.kolGw}: </span>}
                      <p>{r.gw}</p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        ))}
      </div>
    </div>
  )
}
