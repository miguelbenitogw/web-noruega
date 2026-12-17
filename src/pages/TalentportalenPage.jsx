import { useCallback, useEffect, useId, useRef, useState } from 'react'
import JefeLayout from '../components/jefe/JefeLayout'
import HeroPunkter from '../components/jefe/HeroPunkter'
import { trackEvent } from '../lib/analytics'
import {
  HERO, TALL, TUR, FUNKSJONER, SLIK, FORDELER, KONTAKT_TAL,
} from '../data/jefe/talentportalen'
import '../styles/movil-v4-sider.css'

/**
 * /talentportalen: design/jefe/talentportalen.html, sección a sección.
 * Los textos viven en src/data/jefe/talentportalen.js.
 */

const ikonProps = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: '#215CA5',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
}

const IKONER = {
  sok: (<><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5" /></>),
  kalender: (<><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></>),
  kort: (<><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2.2" /><path d="M6 16c.6-1.3 1.7-2 3-2s2.4.7 3 2M14 10h4M14 13h3" /></>),
  profil: (<><circle cx="12" cy="8" r="3.5" /><path d="M5 20c1-3.5 3.8-5 7-5s6 1.5 7 5" /></>),
  hjerte: (<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />),
  chat: (<><path d="M4 5h16v10H9l-5 4z" /><path d="M8 9h8M8 12h5" /></>),
  graf: (<><path d="M4 19h16" /><path d="M7 15l4-4 3 3 5-6" /><path d="M15 8h4v4" /></>),
  las: (<><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>),
}

export default function TalentportalenPage() {
  return (
    <JefeLayout scope="p-sub p-b2 p-tal" aktiv="/talentportalen" kontakt={KONTAKT_TAL}>
      <Hero />
      <Tall />
      <Tur />
      <Funksjoner />
      <Slik />
      <Fordeler />
    </JefeLayout>
  )
}

function Knapper({ liste }) {
  return (
    <div className="knapper">
      {liste.map((b) => (
        <a key={b.label} className={`knapp knapp-${b.stil}`} href={b.href} data-track={b.track} data-track-cta={b.cta}>{b.label}</a>
      ))}
    </div>
  )
}

function Hero() {
  return (
    <section className="sp-hero hero-skjerm">
      <div className="bg">
        <img className="foto" src={HERO.bilde.src} width={HERO.bilde.width} height={HERO.bilde.height} alt="" />
      </div>
      <div className="wrap">
        <div className="sp-hero-tekst">
          <h1>
            {HERO.tittel}
            {' '}
            <span>{HERO.tittelUthevet}</span>
          </h1>
          <p className="ingress">
            {HERO.ingress}
            <br />
            <span>{HERO.ingressUthevet}</span>
          </p>
          <Knapper liste={HERO.knapper} />
        </div>
        <div className="hero-foto">
          <div className="ramme">
            <img
              className="foto"
              src={HERO.foto.src}
              width={HERO.foto.width}
              height={HERO.foto.height}
              alt={HERO.foto.alt}
              style={{ objectPosition: HERO.foto.objectPosition }}
            />
          </div>
          <div className="merke">
            <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
              <circle cx="17" cy="17" r="17" fill="#DB532E" />
              <path d="M10 17.5l4.5 4.5L24 12.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>
              <b>{HERO.merkeTittel}</b>
              {HERO.merkeTekst}
            </span>
          </div>
        </div>
      </div>
      <HeroPunkter label={TALL.label} punkter={TALL.punkter} kunSkrivebord />
    </section>
  )
}

// En móvil, la franja de siempre; en escritorio los mismos puntos van al pie del hero.
function Tall() {
  return (
    <section className="tall kun-mobil" aria-label={TALL.label}>
      <div className="wrap">
        <ul>
          {TALL.punkter.map((p) => (
            <li key={p.tittel}>
              <strong>{p.tittel}</strong>
              {p.tekst}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// La omvisning es una página HTML animada que se reproduce sola
// (public/tutorial-talent-portal/index.html). Se incrusta en un iframe del mismo
// origen: frame-src 'self' en la CSP de vercel.json.
const reduserBevegelse = () => typeof window !== 'undefined'
  && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function Kryss() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M5 5l10 10M15 5L5 15" />
    </svg>
  )
}

function Tur() {
  // Con movimiento reducido no arranca sola: queda la captura y el botón.
  const [redusert] = useState(reduserBevegelse)
  const [naer, setNaer] = useState(false) // la sección está a ≤ 200 px: se monta el iframe
  const [lastet, setLastet] = useState(false) // el iframe ya pintó: se retira la captura
  const [apen, setApen] = useState(false)
  const rammeRef = useRef(null)
  const innebygdRef = useRef(null)
  const dialogRef = useRef(null)
  const knappRef = useRef(null)
  const lukkRef = useRef(null)
  const tittelId = useId()

  useEffect(() => {
    if (redusert || naer) return undefined
    const el = rammeRef.current
    if (!el || !('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) {
        setNaer(true)
        io.disconnect()
      }
    }, { rootMargin: '200px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [redusert, naer])

  // Modal abierto: la pequeña se pausa (no corren dos a la vez) y el scroll de
  // la página se bloquea. Al cerrar, vuelve a correr la pequeña.
  useEffect(() => {
    const d = dialogRef.current
    if (!d) return undefined
    const melding = (m) => innebygdRef.current?.contentWindow?.postMessage(m, window.location.origin)
    if (!apen) return undefined
    if (!d.open) d.showModal()
    lukkRef.current?.focus()
    melding('gw-tur:pause')
    const html = document.documentElement
    const forrige = html.style.overflow
    html.style.overflow = 'hidden'
    return () => {
      html.style.overflow = forrige
      melding('gw-tur:play')
    }
  }, [apen])

  // Medición del recorrido (la omvisning avisa por postMessage, ver su <script>):
  // tour_progress una vez por capítulo y tour_complete al llegar al último, solo
  // del recorrido que el visitante abrió en grande (la pequeña corre sola en
  // bucle y no dice nada de su interés). El «Be om tilgang» de dentro cuenta
  // venga de cualquiera de las dos.
  const storRef = useRef(null)
  const setteKapitler = useRef(new Set())
  useEffect(() => {
    if (apen) setteKapitler.current = new Set() // cada apertura cuenta de nuevo
  }, [apen])
  useEffect(() => {
    const vedMelding = (e) => {
      if (e.origin !== window.location.origin || !e.data || typeof e.data !== 'object') return
      if (e.data.type === 'gw-tur:cta') {
        trackEvent('portal_access_click', { location: 'omvisning', cta: 'be_om_tilgang' })
        return
      }
      // storRef solo existe con el modal abierto: la pequeña no cuenta.
      if (e.data.type !== 'gw-tur:kapittel' || !storRef.current || e.source !== storRef.current.contentWindow) return
      const { nr, total, navn } = e.data
      const sett = setteKapitler.current
      if (!Number.isInteger(nr) || sett.has(nr)) return
      sett.add(nr)
      trackEvent('tour_progress', { chapter: nr, chapter_name: String(navn || '').slice(0, 60), location: 'omvisning' })
      if (nr === total) trackEvent('tour_complete', { location: 'omvisning' })
    }
    window.addEventListener('message', vedMelding)
    return () => window.removeEventListener('message', vedMelding)
  }, [])

  const lukkDialog = useCallback(() => dialogRef.current?.close(), [])
  // `close` llega del botón, de Escape (cancel → close) y del clic en el fondo.
  const vedLukk = () => {
    setApen(false)
    knappRef.current?.focus()
  }
  const vedKlikk = (e) => {
    if (e.target === dialogRef.current) lukkDialog()
  }
  // La omvisning es del mismo origen: sus teclas no suben a la página, así que
  // se escuchan dentro. Escape cierra; Tab desde su último control (o Mayús+Tab
  // desde el primero) vuelve al botón de cerrar, sin escaparse del diálogo.
  const vedStorLastet = (e) => {
    const doc = e.currentTarget.contentDocument
    if (!doc) return
    doc.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        ev.preventDefault()
        lukkDialog()
        return
      }
      if (ev.key !== 'Tab') return
      const kontroller = [...doc.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])')]
        .filter((el) => !el.disabled && el.getClientRects().length)
      const forste = kontroller[0]
      const siste = kontroller[kontroller.length - 1]
      if ((ev.shiftKey && doc.activeElement === forste) || (!ev.shiftKey && doc.activeElement === siste)) {
        ev.preventDefault()
        lukkRef.current?.focus()
      }
    })
  }
  // Foco atrapado entre el botón de cerrar y el iframe.
  const vedTast = (e) => {
    if (e.key !== 'Tab') return
    const fokuserbare = [...(dialogRef.current?.querySelectorAll('button, iframe') || [])]
    e.preventDefault()
    if (fokuserbare.length < 2) return
    const i = fokuserbare.indexOf(document.activeElement)
    const neste = e.shiftKey ? i - 1 : i + 1
    fokuserbare[(neste + fokuserbare.length) % fokuserbare.length].focus()
  }

  return (
    <section className="tur" id="omvisning" data-track-view="omvisning">
      {/* Dos columnas en escritorio (omvisning a la izquierda, texto a la
          derecha); en móvil, primero el texto y debajo la omvisning. El orden
          del DOM es el de móvil: el marco se adelanta con `order` en escritorio. */}
      <div className="wrap tur-rad">
        <div className="tur-tekst">
          <div className="hode">
            <p className="kicker">{TUR.kicker}</p>
            <h2>{TUR.tittel}</h2>
            <p>{TUR.tekst}</p>
          </div>
          <div className="knapper">
            <button
              ref={knappRef}
              type="button"
              className="knapp knapp-oransje"
              aria-haspopup="dialog"
              onClick={() => setApen(true)}
              data-track="tour_start"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
              {TUR.knapp}
            </button>
          </div>
        </div>
        {/* La omvisning corre sola aquí, a este tamaño. Hasta que el iframe
            pinta se ve la captura del portal, en el mismo sitio. */}
        <div ref={rammeRef} className={`tur-ramme${lastet ? ' lastet' : ''}`}>
          <img
            src={TUR.bilde.src}
            width={TUR.bilde.width}
            height={TUR.bilde.height}
            alt={TUR.bilde.alt}
            loading="lazy"
          />
          {naer && !redusert ? (
            <iframe
              ref={innebygdRef}
              src={TUR.href}
              title={TUR.tittel}
              onLoad={() => setLastet(true)}
            />
          ) : null}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="tur-dialog"
        aria-labelledby={tittelId}
        onClose={vedLukk}
        onClick={vedKlikk}
        onKeyDown={vedTast}
      >
        <div className="tur-boks">
          <div className="tur-topp">
            <h2 id={tittelId}>{TUR.tittel}</h2>
            <button ref={lukkRef} type="button" className="tur-lukk" onClick={lukkDialog} aria-label={TUR.lukk}>
              <Kryss />
            </button>
          </div>
          <div className="tur-stor">
            {apen ? <iframe ref={storRef} src={TUR.href} title={TUR.tittel} allow="fullscreen" onLoad={vedStorLastet} /> : null}
          </div>
        </div>
      </dialog>
    </section>
  )
}

function Funksjoner() {
  return (
    <section id="funksjoner">
      <div className="wrap stack">
        <div className="hode">
          <h2>{FUNKSJONER.tittel}</h2>
        </div>
        <div className="tp-funk">
          {FUNKSJONER.punkter.map((p) => (
            <div className="grunn" key={p.tittel}>
              <span className="ikon"><svg {...ikonProps}>{IKONER[p.ikon]}</svg></span>
              {/* En móvil, tarjeta de un carrusel (movil-v4-sider.css): el
                  texto se ve sin abrir nada. Mismo DOM que en escritorio. */}
              <h3>{p.tittel}</h3>
              <p>{p.tekst}</p>
              {p.status && (
                <div className="statusrad">
                  {p.status.map((s) => (
                    <span className="status" key={s.label}><i style={{ background: s.farge }} />{s.label}</span>
                  ))}
                </div>
              )}
              {p.trinn && (
                <ol className="trinn">
                  {p.trinn.map((t) => <li key={t}>{t}</li>)}
                </ol>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Slik() {
  return (
    <section className="vei" id="slik">
      <div className="wrap stack">
        <div className="hode">
          <h2>{SLIK.tittel}</h2>
        </div>
        <ol className="steg4">
          {SLIK.steg.map((s) => (
            <li key={s.nr}>
              <span className="tall-nr">{s.nr}</span>
              <h3>{s.tittel}</h3>
              <p>{s.tekst}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Fordeler() {
  return (
    <section>
      <div className="wrap fordeler">
        <div className="tekst">
          <div className="hode">
            <h2>{FORDELER.tittel}</h2>
          </div>
          <ul className="hake">
            {FORDELER.punkter.map((p) => (
              <li key={p}>
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <circle cx="9" cy="9" r="9" fill="#215CA5" />
                  <path d="M5 9.3l2.6 2.6L13 6.5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
          <p className="gratis">{FORDELER.gratis}</p>
        </div>
        {/* Captura y, debajo, los dos botones: equilibra las columnas. En móvil
            queda texto → captura → botones, el orden del DOM. */}
        <div className="media">
          <div className="bilde">
          <img
            src={FORDELER.bilde.src}
            width={FORDELER.bilde.width}
            height={FORDELER.bilde.height}
            alt={FORDELER.bilde.alt}
            loading="lazy"
            style={{ display: 'block', width: '100%', height: 'auto' }}
          />
          </div>
          <Knapper liste={FORDELER.knapper} />
        </div>
      </div>
    </section>
  )
}
