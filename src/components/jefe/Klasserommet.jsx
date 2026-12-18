import StilleKlipp from './StilleKlipp'
import { KLASSEROMMET, VEIEN, TALL } from '../../data/jefe/sykepleierne'
import '../../styles/klasserommet.css'

/**
 * «Klasserommet» (/sykepleierne #klasserommet), justo debajo de «Slik
 * forbereder vi»: título y una frase centrados, los clips de los pasos
 * Helsenorsk y Norsk arbeidsliv en dos móviles lado a lado (StilleKlipp: en
 * silencio y en bucle mientras se ven, «Hør med lyd» para el sonido) y una
 * franja con tres cifras de TALL. Navy en escritorio; en móvil, gris claro
 * (allí la ruta ya es navy). Estilos: src/styles/klasserommet.css (kr-*).
 */
const KLIPP = VEIEN.steg.filter((s) => s.klipp).map((s) => s.klipp)
const TALL_UTVALG = KLASSEROMMET.tall.map((t) => TALL.punkter.find((p) => p.tittel === t)).filter(Boolean)

export default function Klasserommet() {
  const d = KLASSEROMMET
  return (
    <section className="kr" id={d.id} aria-labelledby="kr-tittel">
      <div className="wrap">
        <div className="kr-hode">
          <p className="kicker">{d.kicker}</p>
          <h2 id="kr-tittel">{d.tittel}</h2>
          <p>{d.ingress}</p>
        </div>
        <ul className="kr-klipp">
          {KLIPP.map((fil) => (
            <li key={fil.slug}>
              <StilleKlipp fil={fil} className="kr-mobil" mork>
                <span className="kr-linje">
                  {fil.tekst}
                  <span className="kr-tid">{fil.varighet}</span>
                </span>
              </StilleKlipp>
            </li>
          ))}
        </ul>
        <ul className="kr-tall" aria-label={TALL.label}>
          {TALL_UTVALG.map((p) => (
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
