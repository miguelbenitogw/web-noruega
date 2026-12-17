import { useEffect, useId, useRef, useState } from 'react'
import { slug } from '../../lib/clickTracking'

/**
 * Comparación vikar / fast de /vikar-eller-fast-sykepleier: línea del
 * tiempo con tres momentos, en escritorio y en móvil. Idea: «el fijo se queda, el vikar se
 * va», contada en el tiempo. Cada momento enseña sus filas: vikar a la
 * izquierda, fijo en el panel navy. Estilos: src/styles/jefe-vikar.css.
 * Móvil (src/styles/movil-v4-sider.css): mismo marcado; el deslizador se
 * oculta y los tres botones hacen de pasos táctiles sobre una línea; las
 * filas se apilan (vikar en gris, fijo en navy).
 *
 * - Los nombres de los momentos son palabras que ya usa la página; el reparto
 *   de filas es editorial y solo usa los textos de SAMMENLIGNING.rader.
 * - Todas las filas están siempre en el DOM (las de otros momentos, ocultas
 *   con visibility). El HTML estático (scripts/prerender-meta.mjs) trae la
 *   tabla completa desde los datos, sin depender de esto.
 * - Avanza solo UNA vez, al entrar en pantalla, y se para en cuanto el
 *   usuario toca algo. Con prefers-reduced-motion no avanza ni anima.
 * - Medición: los botones llevan data-track="compare_moment" (clickTracking.js).
 */
const MOMENTER = [
  { navn: 'Før første vakt', rader: ['Ansettelse', 'Språk', 'Oppfølging'] },
  { navn: 'De første månedene', rader: ['Pasientene', 'Arbeidsmiljø', 'Bosted', 'Hvis det ikke fungerer'] },
  { navn: 'Over tid', rader: ['Pasientsikkerhet', 'Kompetanse', 'Turnusplanlegging', 'Kostnad over tid'] },
]
const PAUSE_FORST = 3200
const PAUSE = 3600

const roligBevegelse = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function SammenligningTidslinje({ data }) {
  const [steg, setSteg] = useState(0)
  const rort = useRef(false)
  const ref = useRef(null)
  const id = useId()

  // Avance automático: una sola vez, al ver la sección por primera vez.
  useEffect(() => {
    const el = ref.current
    if (!el || roligBevegelse()) return undefined
    let tidtaker
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      let s = 0
      const tikk = () => {
        if (rort.current || s >= MOMENTER.length - 1) return
        s += 1
        setSteg(s)
        tidtaker = window.setTimeout(tikk, PAUSE)
      }
      tidtaker = window.setTimeout(tikk, PAUSE_FORST)
    }, { threshold: 0.3 })
    io.observe(el)
    return () => { io.disconnect(); window.clearTimeout(tidtaker) }
  }, [])

  const velg = (s) => { rort.current = true; setSteg(s) }
  const rad = (omrade) => data.rader.find((r) => r.omrade === omrade)

  return (
    <div className="sml-tid" ref={ref} style={{ '--steg': steg }}>
      <div className="sml-intro"><h2>{data.tittel}</h2></div>
      <div className="sml-tid-styring">
        <input
          type="range"
          min={0}
          max={MOMENTER.length - 1}
          step={1}
          value={steg}
          onChange={(e) => velg(Number(e.target.value))}
          onPointerDown={() => { rort.current = true }}
          aria-label={data.tittel}
          aria-valuetext={MOMENTER[steg].navn}
          aria-controls={id}
        />
        <ol className="sml-tid-punkter">
          {MOMENTER.map((m, i) => (
            <li key={m.navn} className={i <= steg ? 'naadd' : undefined}>
              <button
                type="button"
                aria-pressed={i === steg}
                aria-controls={id}
                onClick={() => velg(i)}
                data-track="compare_moment"
                data-track-when="open"
                data-track-label={slug(m.navn)}
              >
                {m.navn}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="sml-tid-baner" id={id}>
        <div className="sml-tid-hode vikar">{data.kolVikar}</div>
        <div className="sml-tid-hode gw">{data.kolGw}</div>
        <div className="sml-tid-stabel">
          {MOMENTER.map((m, i) => (
            <div key={m.navn} className={`sml-tid-steg${i === steg ? ' aktiv' : ''}`} aria-hidden={i !== steg}>
              {m.rader.map(rad).map((r) => (
                <div className="sml-tid-rad" key={r.omrade}>
                  <div className="vikar">
                    <span className="sml-tid-omrade">{r.omrade}</span>
                    <p><span className="sr-only">{data.etikettVikar}: </span>{r.vikar}</p>
                  </div>
                  <div className="gw">
                    <span className="sml-tid-omrade">{r.omrade}</span>
                    <p><span className="sr-only">{data.etikettGw}: </span>{r.gw}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
