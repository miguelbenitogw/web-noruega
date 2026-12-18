import StilleKlipp from './StilleKlipp'
import { KLIPP } from '../../data/jefe/videoklipp'
import { HOR_SELV, TALL, LAERE } from '../../data/jefe/sykepleierne'
import '../../styles/laere-varianter.css'

/**
 * TEMPORAL (mockups, dic. 2026): alternativas para la sección de los clips
 * «Se hvordan de lærer» de /sykepleierne, seleccionables con ?laere=a|b|c|d.
 * Sin parámetro, la página queda como hoy. Cuando se elija una, se borra
 * este archivo y laere-varianter.css y se deja solo la elegida.
 *   a  cada clip dentro de su paso de #veien (en SykepleiernePage.jsx)
 *   b  «Klasserommet»: dos móviles centrados + franja de datos (Klasserommet)
 *   c  «Fra klasserommet til samtalen»: tres móviles 1-2-3 (FraKlassen),
 *      sustituye a #hor-selv
 *   d  sin sección
 */
export function useLaereVariant() {
  if (typeof window === 'undefined') return ''
  const v = new URLSearchParams(window.location.search).get('laere')
  return ['a', 'b', 'c', 'd'].includes(v) ? v : ''
}

function Linje({ fil, nr }) {
  return (
    <>
      {nr ? <span className="lv-nr" aria-hidden="true">{nr}</span> : null}
      <span className="lv-linje">
        {fil.tekst}
        <span className="lv-tid">{fil.varighet}</span>
      </span>
    </>
  )
}

/** C · tres móviles numerados, de la clase a la conversación. */
export function FraKlassen() {
  const d = LAERE.c
  const klipp = [KLIPP.helsenorskKlassen, KLIPP.samtaleassistent, KLIPP.hvordanErNorsken]
  return (
    <section className="lv-c" id="hor-selv" aria-labelledby="lv-c-tittel">
      <div className="wrap">
        <div className="lv-hode">
          <p className="kicker">{d.kicker}</p>
          <h2 id="lv-c-tittel">{d.tittel}</h2>
          <p>{d.ingress}</p>
        </div>
        <ol className="lv-rad">
          {klipp.map((fil, i) => (
            <li key={fil.slug}>
              <StilleKlipp fil={fil} className="lv-klipp">
                <Linje fil={fil} nr={i + 1} />
              </StilleKlipp>
            </li>
          ))}
        </ol>
        <p className="lv-lenke">
          {HOR_SELV.lenkeFor}
          {' '}
          <a href={HOR_SELV.lenke.href}>{HOR_SELV.lenke.tekst}</a>
        </p>
      </div>
    </section>
  )
}

/** B · «Klasserommet»: dos móviles en el centro y la franja de datos. */
export function Klasserommet() {
  const d = LAERE.b
  const klipp = [KLIPP.helsenorskKlassen, KLIPP.samtaleassistent]
  const tall = ['650+ timer', 'B1+ / B2', 'Helsenorsk'].map((t) => TALL.punkter.find((p) => p.tittel === t))
  return (
    <section className="lv-b" aria-labelledby="lv-b-tittel">
      <div className="wrap">
        <div className="lv-hode">
          <p className="kicker">{d.kicker}</p>
          <h2 id="lv-b-tittel">{d.tittel}</h2>
          <p>{d.ingress}</p>
        </div>
        <ul className="lv-rad">
          {klipp.map((fil) => (
            <li key={fil.slug}>
              <StilleKlipp fil={fil} className="lv-klipp" mork>
                <Linje fil={fil} />
              </StilleKlipp>
            </li>
          ))}
        </ul>
        <ul className="lv-franje" aria-label={TALL.label}>
          {tall.map((p) => (
            <li key={p.tittel}>
              <b>{p.tittel}</b>
              <span>{p.tekst}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** A · el clip dentro del paso: sustituye a la foto del nodo. */
export function StegKlipp({ fil }) {
  return <StilleKlipp fil={fil} className="lv-klipp lv-steg" mork />
}
