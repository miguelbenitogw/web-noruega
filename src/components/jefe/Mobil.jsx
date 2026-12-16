import { useId, useState } from 'react'
import { MOBIL } from '../../data/jefe/mobil'
import useErMobil from '../../hooks/useErMobil'

/**
 * Piezas que solo cambian algo en móvil (por debajo de 768 px). Estilos:
 * src/styles/jefe-movil.css (clases mv-*).
 *
 * En escritorio cada envoltorio devuelve sus hijos tal cual, sin nodos de más,
 * así que el DOM de escritorio (y el HTML prerenderizado) no cambia. En móvil,
 * tras montar, pliegan el contenido detrás de un <button aria-expanded>.
 */

function Chevron() {
  return (
    <svg className="mv-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

/** Texto largo plegado tras «Les mer» en móvil. */
export function LesMer({ children, etikett = MOBIL.lesMer }) {
  const mobil = useErMobil()
  const [apen, setApen] = useState(false)
  const id = useId()
  if (!mobil) return children
  return (
    <div className="mv-lesmer">
      <button type="button" className="mv-lesmer-knapp" aria-expanded={apen} aria-controls={id} onClick={() => setApen((a) => !a)}>
        {apen ? MOBIL.visMindre : etikett}
        <Chevron />
      </button>
      <div id={id} className="mv-lesmer-inn" hidden={!apen}>{children}</div>
    </div>
  )
}

/**
 * Acordeón de filetes en móvil: el título pasa a ser un botón y el resto se
 * pliega. En escritorio pinta <Tag>{tittel}</Tag> y los hijos, como antes.
 */
export function Fold({ tittel, tag = 'h3', className, apen: start = false, children }) {
  const Tag = tag
  const mobil = useErMobil()
  const [apen, setApen] = useState(start)
  const id = useId()
  if (!mobil) {
    return (
      <>
        <Tag className={className}>{tittel}</Tag>
        {children}
      </>
    )
  }
  return (
    <>
      <Tag className={`mv-fold-tittel ${className || ''}`.trim()}>
        <button type="button" aria-expanded={apen} aria-controls={id} onClick={() => setApen((a) => !a)}>
          <span>{tittel}</span>
          <Chevron />
        </button>
      </Tag>
      <div id={id} className="mv-fold-inn" hidden={!apen}>{children}</div>
    </>
  )
}

/**
 * Tabla «vikar / fast» en móvil: conmutador Fast | Vikar encima y, si se pasa
 * `vis` (3 o 5), solo esas filas hasta pulsar «Vis alle N punkter».
 */
export function SmlBytte({ children, gw, vikar, vis, antall }) {
  const mobil = useErMobil()
  const [visVikar, setVisVikar] = useState(false)
  const [alle, setAlle] = useState(false)
  const id = useId()
  if (!mobil) return children
  const kort = vis && antall > vis
  const klasser = ['mv-sml', visVikar && 'mv-vis-vikar', kort && !alle && `mv-kort-${vis}`].filter(Boolean).join(' ')
  return (
    <div className={klasser} id={id}>
      <div className="mv-seg" role="group" aria-label={MOBIL.sammenlign}>
        <button type="button" aria-pressed={!visVikar} onClick={() => setVisVikar(false)}>{gw}</button>
        <button type="button" aria-pressed={visVikar} onClick={() => setVisVikar(true)}>{vikar}</button>
      </div>
      {children}
      {kort ? (
        <button type="button" className="mv-lesmer-knapp" aria-expanded={alle} aria-controls={id} onClick={() => setAlle((a) => !a)}>
          {alle ? MOBIL.visFaerre : MOBIL.visAlle(antall)}
          <Chevron />
        </button>
      ) : null}
    </div>
  )
}

/** Barra inferior fija con «Ring» y «Send oss en e-post». Oculta en escritorio por CSS. */
export function MobilKontaktbar() {
  const k = MOBIL.kontaktbar
  return (
    <nav className="mv-dock" aria-label={k.label}>
      <a className="mv-dock-ring" href={k.ring.href} aria-label={k.ring.aria}>{k.ring.label}</a>
      <a className="mv-dock-epost" href={k.epost.href}>{k.epost.label}</a>
    </nav>
  )
}
