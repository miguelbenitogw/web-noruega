import { BUNN } from '../../data/jefe/felles'
import { openConsentBanner } from '../../lib/analytics'

/**
 * Pie del diseño del jefe (.bunn).
 *
 * Lo del diseño: el lema y la línea de copyright (ahora con el nombre legal y
 * el org.nr.). Añadido: Om oss y Kontakt en medio y, en letra pequeña a todo
 * el ancho (la clase .fotokreditt del propio CSS del jefe), los enlaces
 * legales, «Endre samtykke» (reabre el aviso de cookies) y la ISO atribuida
 * a Global Working Recruitment S.L.
 */
export default function JefeFooter() {
  return (
    <footer className="bunn">
      <div className="wrap">
        <span className="lema">{BUNN.lema}</span>
        <span className="bunn-lenker">
          {BUNN.lenker.map((l, i) => (
            <span key={l.href}>
              {i > 0 ? ' · ' : ''}
              <a href={l.href}>{l.label}</a>
            </span>
          ))}
        </span>
        <span>
          {BUNN.copyright}
          <a href={BUNN.nettsted.href}>{BUNN.nettsted.label}</a>
        </span>
        <span className="fotokreditt">
          {BUNN.juridisk.map((l, i) => (
            <span key={l.href}>
              {i > 0 ? ' · ' : ''}
              <a href={l.href}>{l.label}</a>
            </span>
          ))}
          {' · '}
          <button type="button" className="tekstknapp" onClick={openConsentBanner}>{BUNN.samtykke}</button>
          {' · '}
          {BUNN.iso}
        </span>
      </div>
    </footer>
  )
}
