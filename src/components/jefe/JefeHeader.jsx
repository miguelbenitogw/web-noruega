import { LOGO, MENY_FORSIDE, MENY_UNDERSIDER, MENY_KONTAKT } from '../../data/jefe/felles'

/**
 * Cabecera del diseño del jefe (.topp). Misma composición en todas las
 * páginas: logo, enlaces y el botón naranja «Kontakt» al final.
 *
 * `forside` → menú de la portada (con sus anclas); si no, el de las subpáginas.
 * `aktiv`   → href del enlace de la página actual: el diseño lo marca con
 *             aria-current y color #9EC0E8.
 */
export default function JefeHeader({ forside = false, aktiv }) {
  const lenker = forside ? MENY_FORSIDE : MENY_UNDERSIDER

  return (
    <header className="topp">
      <div className="wrap">
        <a className="logo" href="/">
          <img
            src={LOGO.src}
            width={LOGO.width}
            height={LOGO.height}
            alt={forside ? LOGO.altForside : LOGO.altUndersider}
          />
        </a>
        <nav className="meny" aria-label="Hovedmeny">
          {lenker.map((l) => (
            <a
              key={l.href}
              href={l.href}
              {...(l.href === aktiv ? { 'aria-current': 'page', style: { color: '#9EC0E8' } } : {})}
            >
              {l.label}
            </a>
          ))}
          <a
            className="knapp knapp-oransje"
            href={MENY_KONTAKT.href}
            {...(MENY_KONTAKT.href === aktiv ? { 'aria-current': 'page' } : {})}
          >
            {MENY_KONTAKT.label}
          </a>
        </nav>
      </div>
    </header>
  )
}
