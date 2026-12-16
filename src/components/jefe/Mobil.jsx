import { useEffect, useId, useRef, useState } from 'react'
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

/**
 * Lista larga recortada en móvil: solo las `vis` primeras piezas y un botón
 * «Vis alle» que muestra el resto (no vuelve a plegar). Pinta el contenedor
 * (`as`, `className`) con los hijos dentro; en escritorio, o con `aktiv`
 * en false, el contenedor sale tal cual, sin clases ni nodos de más.
 * Al abrir, el foco pasa al primer enlace de la primera pieza nueva.
 */
export function VisAlle({ vis, antall, aktiv = true, as: Tag = 'div', className, children, ...rest }) {
  const mobil = useErMobil()
  const [alle, setAlle] = useState(false)
  const ref = useRef(null)
  const id = useId()
  const kort = mobil && aktiv && !alle && antall > vis
  const apne = () => {
    setAlle(true)
    requestAnimationFrame(() => {
      const neste = ref.current?.children[vis]
      const maal = neste?.matches('a') ? neste : neste?.querySelector('a')
      maal?.focus()
    })
  }
  return (
    <>
      <Tag ref={ref} id={kort ? id : undefined} className={kort ? `${className || ''} mv-avkortet`.trim() : className} data-mv-vis={kort ? vis : undefined} {...rest}>
        {children}
      </Tag>
      {kort ? (
        <button type="button" className="mv-lesmer-knapp mv-visalle" aria-expanded="false" aria-controls={id} onClick={apne}>
          {MOBIL.visAlleKort}
          <Chevron />
        </button>
      ) : null}
    </>
  )
}

/**
 * Barra inferior fija con «Ring» y «Send oss en e-post». Oculta en escritorio por CSS.
 *
 * Un solo naranja por pantalla: mientras algún botón naranja del <main> (el CTA
 * del hero, «Start omvisningen», el del bloque de contacto…) está a la vista,
 * la barra se esconde; cuando no queda ninguno, vuelve. Se esconde en vez de
 * pasar los CTA a contorno porque así vale para todas las páginas, la portada
 * incluida, sin tocar sus heros, y quita también el «Send oss en e-post»
 * repetido (hero de vikar y bloque de contacto). Nace oculta para que no
 * asome y se vaya al cargar; sin IntersectionObserver se queda visible.
 */
export function MobilKontaktbar() {
  const k = MOBIL.kontaktbar
  const ref = useRef(null)

  // El atributo se cambia a mano, sin estado de React: el scroll no re-renderiza.
  useEffect(() => {
    const nav = ref.current
    const main = nav?.closest('.gwk')?.querySelector('main')
    if (!nav) return undefined
    if (!main || !('IntersectionObserver' in window)) {
      nav.removeAttribute('data-skjult')
      return undefined
    }
    const synlige = new Set()
    const oppdater = () => {
      synlige.forEach((el) => { if (!el.isConnected) synlige.delete(el) })
      nav.toggleAttribute('data-skjult', synlige.size > 0)
    }
    // El margen de arriba es la cabecera fija: un botón tapado por ella no cuenta.
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? synlige.add(e.target) : synlige.delete(e.target)))
      oppdater()
    }, { rootMargin: '-64px 0px 0px 0px' })
    const observer = () => {
      const knapper = main.querySelectorAll('.knapp-oransje')
      knapper.forEach((el) => io.observe(el))
      if (!knapper.length) oppdater()
    }
    observer()
    // Las piezas móviles (Fold, LesMer…) se vuelven a pintar tras montar.
    const mo = new MutationObserver(observer)
    mo.observe(main, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])

  return (
    <nav ref={ref} className="mv-dock" aria-label={k.label} data-skjult="">
      <a className="mv-dock-ring" href={k.ring.href} aria-label={k.ring.aria}>{k.ring.label}</a>
      <a className="mv-dock-epost" href={k.epost.href}>{k.epost.label}</a>
    </nav>
  )
}
