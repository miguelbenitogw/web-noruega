import { useEffect, useRef, useState } from 'react'
import { LOGO, MENY_FORSIDE, MENY_UNDERSIDER, MENY_KONTAKT } from '../../data/jefe/felles'

/**
 * Cabecera del diseño del jefe (.topp). Misma composición en todas las
 * páginas: logo, enlaces y el botón «Kontakt» al final.
 *
 * `forside` → menú de la portada (con sus anclas); si no, el de las subpáginas.
 * `aktiv`   → href del enlace de la página actual: se marca con aria-current.
 *
 * Por debajo de 1024 px el menú se pliega tras un botón de 44×44 (la cabecera
 * queda en 64 px en móvil y 70 px en tableta; antes, con el menú partido en
 * filas, medía 134-204 px). El panel se cierra al elegir un enlace, con Escape
 * (el foco vuelve al botón) y al volver a ancho de escritorio. Mientras está
 * abierto, el resto de la página (main, pie y barra inferior) queda `inert` y
 * el tabulador da la vuelta entre el botón y los enlaces: no sale del menú.
 *
 * «Kontakt» va en contorno (knapp-linje): el único botón naranja del primer
 * pantallazo es el CTA del hero.
 */
export default function JefeHeader({ forside = false, aktiv }) {
  const lenker = forside ? MENY_FORSIDE : MENY_UNDERSIDER
  const [apen, setApen] = useState(false)
  const knappRef = useRef(null)
  const toppRef = useRef(null)

  useEffect(() => {
    if (!apen) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setApen(false)
        knappRef.current?.focus()
        return
      }
      if (e.key !== 'Tab') return
      // Foco atrapado: botón del menú + enlaces del panel, en bucle.
      const ledd = [knappRef.current, ...(toppRef.current?.querySelectorAll('.meny a') || [])].filter(Boolean)
      const forste = ledd[0]
      const siste = ledd[ledd.length - 1]
      if (!ledd.includes(document.activeElement)) { e.preventDefault(); forste.focus() }
      else if (e.shiftKey && document.activeElement === forste) { e.preventDefault(); siste.focus() }
      else if (!e.shiftKey && document.activeElement === siste) { e.preventDefault(); forste.focus() }
    }
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = () => { if (mq.matches) setApen(false) }
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    document.documentElement.classList.add('gwk-meny-apen')
    const topp = toppRef.current
    const resten = topp?.parentElement ? [...topp.parentElement.children].filter((el) => el !== topp) : []
    resten.forEach((el) => { el.inert = true })
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
      document.documentElement.classList.remove('gwk-meny-apen')
      resten.forEach((el) => { el.inert = false })
    }
  }, [apen])

  const lukk = () => setApen(false)

  return (
    <header className="topp" ref={toppRef}>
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
          ref={knappRef}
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
