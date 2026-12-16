import { BUNN } from '../../data/jefe/felles'

/**
 * Pie del diseño del jefe (.bunn).
 *
 * Lo del diseño: el lema y la línea de copyright. Añadido: Om oss y Kontakt
 * en medio y, en letra pequeña a todo el ancho (la clase .fotokreditt del
 * propio CSS del jefe), los enlaces legales.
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
        </span>
      </div>
    </footer>
  )
}
