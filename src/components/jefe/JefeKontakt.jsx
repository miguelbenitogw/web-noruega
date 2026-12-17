import { KONTAKT, VISITTKORT } from '../../data/jefe/felles'
import logoFarge from '../../assets/logo-horizontal.webp'

/**
 * Bloque «Kontakt» (section.kontakt#kontakt) del final de las páginas del jefe.
 * Por defecto lleva los textos de felles.js; una página puede pasar los suyos
 * (`innhold`) si su diseño trae una variante. La tarjeta de la derecha es
 * siempre la misma: la tarjeta de visita de la empresa.
 */
export default function JefeKontakt({ innhold = KONTAKT }) {
  const k = { ...KONTAKT, ...innhold }
  return (
    <section className="kontakt" id="kontakt" data-track-view="kontakt">
      <div className="wrap">
        <div className="kontakt-tekst">
          <p className="kicker">{k.kicker}</p>
          <h2>{k.tittel}</h2>
          <p>{k.tekst}</p>
          <div className="knapper">
            {k.knapper.map((b) => (
              <a key={b.href} className={`knapp knapp-${b.stil}`} href={b.href} data-track={b.track} data-track-cta={b.cta}>{b.label}</a>
            ))}
          </div>
        </div>
        <div className="visittkort-plass">
          <Visittkort />
        </div>
      </div>
    </section>
  )
}

/** Tarjeta de visita 85 × 55 mm: logo, teléfono y e-post, y el pie legal. */
function Visittkort({ v = VISITTKORT }) {
  return (
    <address className="visittkort" data-track-location="visittkort">
      <img className="vk-logo" src={logoFarge} width="1000" height="262" alt={v.logoAlt} loading="lazy" decoding="async" />
      <div className="vk-kanaler">
        <a className="vk-tel" href={v.telefon.href}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3.5h3.2l1.6 4.2-2.1 1.5a11 11 0 0 0 7.1 7.1l1.5-2.1 4.2 1.6V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5Z" /></svg>
          <span>{v.telefon.label}</span>
        </a>
        <a className="vk-epost" href={v.epost.href}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="1.5" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>
          <span>{v.epost.label}</span>
        </a>
      </div>
      <div className="vk-fot">
        <p className="vk-firma">
          <strong>{v.firma}</strong>
          <span>{v.orgnr}</span>
        </p>
        <p className="vk-adresse">
          {v.adresse.map((linje) => <span key={linje}>{linje}</span>)}
        </p>
      </div>
      <p className="vk-kontor2">
        <span className="vk-nett">{v.nettside}</span>
        <span>Kontor i {v.kontor2.sted}: {v.kontor2.adresse}</span>
      </p>
    </address>
  )
}
