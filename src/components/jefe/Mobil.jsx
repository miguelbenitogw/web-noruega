import { Fragment, useId, useRef, useState } from 'react'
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
      <button type="button" className="mv-lesmer-knapp" aria-expanded={apen} aria-controls={id} onClick={() => setApen((a) => !a)} data-track="les_mer_open" data-track-when="open">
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
export function Fold({ tittel, tag = 'h3', className, id: tittelId, apen: start = false, children }) {
  const Tag = tag
  const mobil = useErMobil()
  const [apen, setApen] = useState(start)
  const id = useId()
  if (!mobil) {
    return (
      <>
        <Tag id={tittelId} className={className}>{tittel}</Tag>
        {children}
      </>
    )
  }
  return (
    <>
      <Tag id={tittelId} className={`mv-fold-tittel ${className || ''}`.trim()}>
        <button type="button" aria-expanded={apen} aria-controls={id} onClick={() => setApen((a) => !a)} data-track="les_mer_open" data-track-when="open" data-track-label={typeof tittel === 'string' ? tittel : undefined}>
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
        <button type="button" aria-pressed={!visVikar} onClick={() => setVisVikar(false)} data-track="compare_toggle" data-track-when="open" data-track-choice="fast">{gw}</button>
        <button type="button" aria-pressed={visVikar} onClick={() => setVisVikar(true)} data-track="compare_toggle" data-track-when="open" data-track-choice="vikar">{vikar}</button>
      </div>
      {children}
      {kort ? (
        <button type="button" className="mv-lesmer-knapp" aria-expanded={alle} aria-controls={id} onClick={() => setAlle((a) => !a)} data-track="vis_alle_click" data-track-when="open">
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
        <button type="button" className="mv-lesmer-knapp mv-visalle" aria-expanded="false" aria-controls={id} onClick={apne} data-track="vis_alle_click">
          {MOBIL.visAlleKort}
          <Chevron />
        </button>
      ) : null}
    </>
  )
}

/**
 * Entradilla del hero con una sola frase en móvil: parte `tekst` en frases y
 * envuelve todas menos la `vis` (0 = la primera) en <span class="mv-skjul">,
 * que movil-v4-hero.css oculta por debajo de 768 px. El texto completo sigue
 * en el DOM.
 *
 * Escritorio (opcional, heros de pantalla .hero-skjerm, jefe.css §7.14):
 *   skrivebord  cuántas frases enseña el hero; las demás llevan .sk-skjul
 *               (ocultas desde 768 px) y la página las pinta en su primera
 *               sección (setningerFra).
 *   uthev       índice de la frase que va destacada (.sk-uthevet, azul claro),
 *               como la frase destacada de la portada.
 * Sin estas props, en escritorio el texto sale entero y seguido, igual que antes.
 */
export function EnSetning({ tekst, vis = 0, skrivebord, uthev }) {
  if (typeof tekst !== 'string') return tekst
  const setninger = tekst.split(/(?<=[.!?])\s+/)
  if (setninger.length < 2) return tekst
  return setninger.map((s, i) => {
    const klasser = [i === vis ? '' : 'mv-skjul', skrivebord != null && i >= skrivebord ? 'sk-skjul' : '', i === uthev ? 'sk-uthevet' : ''].filter(Boolean).join(' ')
    return (
      <Fragment key={i}>
        {i > 0 ? ' ' : null}
        {klasser ? <span className={klasser}>{s}</span> : s}
      </Fragment>
    )
  })
}

/** Las frases de `tekst` desde la `fra` (las que EnSetning oculta en escritorio con `skrivebord`). */
export function setningerFra(tekst, fra) {
  return String(tekst || '').split(/(?<=[.!?])\s+/).slice(fra).join(' ')
}
