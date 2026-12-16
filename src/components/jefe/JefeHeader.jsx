import { useEffect, useState } from 'react'
import { LOGO, MENY_FORSIDE, MENY_UNDERSIDER, MENY_KONTAKT } from '../../data/jefe/felles'

/**
 * Cabecera del diseño del jefe (.topp). Misma composición en todas las
 * páginas: logo, enlaces y el botón «Kontakt» al final.
 *
 * `forside` → menú de la portada (con sus anclas); si no, el de las subpáginas.
 * `aktiv`   → href del enlace de la página actual: se marca con aria-current.
 *
 * Por debajo de 768 px el menú se pliega tras un botón de 44×44 (la cabecera
 * queda en 64 px; antes, con el menú partido en filas, la cabecera sticky medía
 * 204 px a 390×844). El panel se cierra al elegir un enlace, con Escape y al
 * volver a ancho de escritorio.
 *
 * «Kontakt» va en contorno (knapp-linje): el único botón naranja del primer
 * pantallazo es el CTA del hero.
 */
export default function JefeHeader({ forside = false, aktiv }) {
  const lenker = forside ? MENY_FORSIDE : MENY_UNDERSIDER
  const [apen, setApen] = useState(false)

  useEffect(() => {
    if (!apen) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setApen(false) }
    const mq = window.matchMedia('(min-width: 768px)')
    const onMq = () => { if (mq.matches) setApen(false) }
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    document.documentElement.classList.add('gwk-meny-apen')
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
      document.documentElement.classList.remove('gwk-meny-apen')
    }
  }, [apen])

  const lukk = () => setApen(false)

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
        <button
          type="button"
          className="meny-knapp"
          aria-expanded={apen}
          aria-controls="hovedmeny"
          aria-label={apen ? 'Lukk menyen' : 'Åpne menyen'}
          onClick={() => setApen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {apen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <nav id="hovedmeny" className={apen ? 'meny apen' : 'meny'} aria-label="Hovedmeny">
          {lenker.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={lukk}
              {...(l.href === aktiv ? { 'aria-current': 'page' } : {})}
            >
              {l.label}
            </a>
          ))}
          <a
            className="knapp knapp-linje"
            href={MENY_KONTAKT.href}
            onClick={lukk}
            {...(MENY_KONTAKT.href === aktiv ? { 'aria-current': 'page' } : {})}
          >
            {MENY_KONTAKT.label}
          </a>
        </nav>
      </div>
    </header>
  )
}
