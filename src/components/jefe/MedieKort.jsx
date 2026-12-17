import MedieLogo from './MedieLogo'
import { UtPil } from './Ikoner'
import { medieSporing } from '../../lib/clickTracking'

/**
 * Tarjeta de prensa de /nyheter (filtro «I media»): medio, etiqueta de pago o
 * de anunciante, municipio y fecha, titular y enlace externo con flecha en
 * diagonal. Mismo marcado y clases que la sección «I media» de la portada
 * (HomePage.jsx), así hereda sus estilos de escritorio y de móvil.
 */
export default function MedieKort({ sak, nyFane }) {
  return (
    <article className="medie-kort">
      <div className="medie-topp">
        <MedieLogo medie={sak.medie} />
        {sak.merke ? <span className="medie-merke">{sak.merke}</span> : null}
      </div>
      <p className="medie-meta">
        <span className="medie-kommune" translate="no">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          {sak.kommune}
        </span>
        {` · ${sak.dato}`}
      </p>
      <h3>
        <a href={sak.href} target="_blank" rel="noopener" {...medieSporing(sak)}>
          {sak.tittel}
          <span className="sr-only">{` ${nyFane}`}</span>
        </a>
      </h3>
      <p>{sak.tekst}</p>
      <a className="lenkepil" href={sak.href} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true" {...medieSporing(sak)}>
        {sak.lenketekst}
        <UtPil />
      </a>
    </article>
  )
}
