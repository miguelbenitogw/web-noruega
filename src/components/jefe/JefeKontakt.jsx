import { KONTAKT } from '../../data/jefe/felles'

/**
 * Bloque «Kontakt» (section.kontakt#kontakt) del final de las páginas del jefe.
 * Por defecto lleva los textos de felles.js; una página puede pasar los suyos
 * (`innhold`) si su diseño trae una variante.
 */
export default function JefeKontakt({ innhold = KONTAKT }) {
  const k = { ...KONTAKT, ...innhold }
  return (
    <section className="kontakt" id="kontakt">
      <div className="wrap">
        <div className="kontakt-tekst">
          <p className="kicker">{k.kicker}</p>
          <h2>{k.tittel}</h2>
          <p>{k.tekst}</p>
          <div className="knapper">
            {k.knapper.map((b) => (
              <a key={b.href} className={`knapp knapp-${b.stil}`} href={b.href}>{b.label}</a>
            ))}
          </div>
        </div>
        <div className="kontakt-info">
          <h3>{k.firma}</h3>
          <span>{k.adresse}</span>
          {k.infoLenker.map((l) => (
            <a key={l.href + l.label} href={l.href}>{l.label}</a>
          ))}
        </div>
      </div>
    </section>
  )
}
