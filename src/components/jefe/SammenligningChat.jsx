import { useEffect, useId, useRef, useState } from 'react'
import { slug } from '../../lib/clickTracking'
import { MOMENTER } from './sammenligningMomenter'

/**
 * Comparación vikar / fast en MÓVIL (≤767 px): tres chats, uno por momento
 * (Før første vakt / De første månedene / Over tid). Idea: la diferencia
 * contada como una conversación. Cada fila de SAMMENLIGNING es un área
 * (separador centrado, como la fecha de un chat), una burbuja gris a la
 * izquierda (vikar) y una navy a la derecha (fijo). Quién es quién va una
 * vez, en la leyenda de arriba. Solo se usan los textos de los datos.
 * Estilos: src/styles/movil-v4-sider.css.
 *
 * - Un solo chat pintado: los otros llevan `hidden` (display:none), así que
 *   nunca hay dos momentos visibles a la vez, ni a mitad de un cambio. El
 *   texto de todos sigue en el DOM (y el HTML estático del prerender trae la
 *   tabla completa desde los datos).
 * - Pestañas ARIA (tablist/tab/tabpanel): flechas, Inicio y Fin.
 * - Las burbujas llegan una tras otra, con un «…» breve antes de cada una:
 *   la primera vez que la sección entra en pantalla y cada vez que se elige
 *   un chat (≤ 3 s en total). Elegir otro a mitad corta la secuencia y
 *   arranca la nueva. Las burbujas que aún no han llegado ocupan su sitio
 *   (invisibles), así que el alto no salta. Con prefers-reduced-motion,
 *   todo de golpe.
 * - Medición: data-track="compare_moment" en cada pestaña (clickTracking.js).
 */
const MAKS_TOTAL = 7000 // ms para el chat más largo
const STEG = 800 // ms entre burbujas como mucho
const SKRIV = 0.55 // parte de cada paso con el «…» a la vista
const TODAS = Number.POSITIVE_INFINITY

const roligBevegelse = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function SammenligningChat({ data }) {
  const [steg, setSteg] = useState(0)
  // Burbujas ya llegadas del chat activo (TODAS = sin animación pendiente) y
  // si la siguiente se está «escribiendo».
  const [vist, setVist] = useState(() => (roligBevegelse() ? TODAS : 0))
  const [skriver, setSkriver] = useState(false)
  const ref = useRef(null)
  const faner = useRef([])
  const tidtakere = useRef([])
  const id = useId()

  const stopp = () => { tidtakere.current.forEach(window.clearTimeout); tidtakere.current = [] }

  const spill = (s) => {
    stopp()
    if (roligBevegelse()) { setVist(TODAS); setSkriver(false); return }
    const total = MOMENTER[s].rader.length * 2
    const pause = Math.min(STEG, MAKS_TOTAL / total)
    setVist(0)
    setSkriver(false)
    for (let k = 0; k < total; k += 1) {
      tidtakere.current.push(window.setTimeout(() => setSkriver(true), k * pause))
      tidtakere.current.push(window.setTimeout(() => {
        setSkriver(false)
        setVist(k + 1 >= total ? TODAS : k + 1)
      }, k * pause + pause * SKRIV))
    }
  }

  // La primera vez que se ve la sección, el chat activo se «escribe».
  useEffect(() => {
    const el = ref.current
    if (!el || roligBevegelse()) return undefined
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      spill(0)
    }, { threshold: 0.25 })
    io.observe(el)
    return () => { io.disconnect(); stopp() }
    // Solo al montar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const velg = (s) => {
    setSteg(s)
    spill(s)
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

  // Estado de la burbuja k del chat activo: '' (llegada), ' skriver' (con
  // el «…») o ' kommer' (aún no).
  const tilstand = (k) => {
    if (vist === TODAS || k < vist) return ''
    return k === vist && skriver ? ' skriver' : ' kommer'
  }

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
        <p className="sml-chat-hvem" aria-hidden="true">
          <span className="vikar">{data.etikettVikar}</span>
          <span className="gw">{data.etikettGw}</span>
        </p>
        {MOMENTER.map((m, i) => (
          <div
            key={m.navn}
            className="sml-chat-logg"
            role="tabpanel"
            id={`${id}-chat-${i}`}
            aria-labelledby={`${id}-fane-${i}`}
            hidden={i !== steg}
          >
            <ol>
              {m.rader.map(rad).map((r, j) => {
                const v = i === steg ? tilstand(j * 2) : ''
                const g = i === steg ? tilstand(j * 2 + 1) : ''
                return (
                  <li key={r.omrade} className="sml-chat-runde">
                    <h3 className={`sml-chat-dato${v === ' kommer' ? ' kommer' : ''}`}>{r.omrade}</h3>
                    <div className={`sml-chat-boble vikar${v}`}>
                      <p><span className="sr-only">{data.etikettVikar}: </span>{r.vikar}</p>
                    </div>
                    <div className={`sml-chat-boble gw${g}`}>
                      <p><span className="sr-only">{data.etikettGw}: </span>{r.gw}</p>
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
