import { BUNN } from '../../data/jefe/felles'
import { openConsentBanner } from '../../lib/analytics'
// Móvil (≤767 px) del pie, del bloque «Kontakt» y de las páginas de RESTEN
// (nyheter, artículos, om-oss, helsenorsk, legales, 404). El pie sale en
// todas las páginas, así que la hoja llega a todas (y solo pesa en móvil).
import '../../styles/movil-v4-resten.css'

/**
 * Pie del diseño del jefe (.bunn).
 *
 * Lo del diseño: el lema y la línea de copyright (ahora con el nombre legal y
 * el org.nr.). Añadido: Om oss y Kontakt en medio y, en letra pequeña a todo
 * el ancho (la clase .fotokreditt del propio CSS del jefe), los enlaces
 * legales, «Endre samtykke» (reabre el aviso de cookies) y la ISO atribuida
 * a Global Working Recruitment S.L.
 *
 * Los « · » van en <span class="sep" aria-hidden>: en escritorio se ven igual;
 * en móvil se ocultan y los enlaces legales pasan a una rejilla de 2 columnas.
 */
export default function JefeFooter() {
  return (
    <footer className="bunn">
      <div className="wrap">
        <span className="lema">{BUNN.lema}</span>
        <span className="bunn-lenker">
          {BUNN.lenker.map((l, i) => (
            <span key={l.href}>
              {i > 0 ? <span className="sep" aria-hidden="true">{' · '}</span> : null}
              <a href={l.href}>{l.label}</a>
            </span>
          ))}
        </span>
        <span className="bunn-copy">
          {BUNN.copyright}
          <a href={BUNN.nettsted.href}>{BUNN.nettsted.label}</a>
        </span>
        <span className="fotokreditt">
          {BUNN.juridisk.map((l, i) => (
            <span key={l.href}>
              {i > 0 ? <span className="sep" aria-hidden="true">{' · '}</span> : null}
              <a href={l.href}>{l.label}</a>
            </span>
          ))}
          <span className="sep" aria-hidden="true">{' · '}</span>
          <button type="button" className="tekstknapp" onClick={openConsentBanner}>{BUNN.samtykke}</button>
          <span className="sep" aria-hidden="true">{' · '}</span>
          <span className="bunn-iso">{BUNN.iso}</span>
        </span>
      </div>
    </footer>
  )
}
