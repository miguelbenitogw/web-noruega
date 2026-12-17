import { Fragment, useEffect, useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import JefeLayout from '../components/jefe/JefeLayout'
import MedieLogo from '../components/jefe/MedieLogo'
import { medieSporing } from '../lib/clickTracking'
import { KnappPil, Lenkepil, Hake, Strek } from '../components/jefe/Ikoner'
import { Tekst } from '../components/jefe/Tekst'
import { LesMer } from '../components/jefe/Mobil'
import RammeHero from '../components/jefe/RammeHero'
import { HERO, TALL, BIDRAG, KART, VIKAR_ELLER_FAST, SPORSMAL, SPORSMAL_KNAPP, MEDIA } from '../data/jefe/forside'
import '../styles/jefe-sporsmal.css'
import '../styles/jefe-kart.css'
import '../styles/movil-v4-forside.css'
import { KART_OMRISS, KART_KOMMUNER, KART_NAVNELAPPER } from '../data/jefe/kart'

/**
 * Portada: design/jefe/global-working-kommuner_7.html, sección a sección.
 * Los textos viven en src/data/jefe/forside.js.
 */

const tdIkon = { flex: 'none', marginTop: 3 }

export default function HomePage() {
  return (
    <JefeLayout scope="p-home" forside>
      <Hero />
      <Bidrag />
      <Kart />
      <Sporsmal />
      <VikarEllerFast />
      <Media />
    </JefeLayout>
  )
}

// Hero de la portada (RammeHero): en escritorio sin marco (fotoKunMobil) y
// las cuatro cifras de TALL al pie, dentro del hero.
function Hero() {
  return (
    <RammeHero
      foto={HERO.foto}
      fotoEkstra={HERO.fotoEkstra}
      merke={HERO.merke}
      fotoKunMobil
      bakgrunn={HERO.bilde}
      kicker={HERO.kicker}
      tittel={HERO.tittelLinje}
      tittelUthevet={HERO.tittelUthevet}
      ingress={HERO.ingress}
      ingressUthevet={HERO.ingressUthevet}
      knapper={[
        <a key="hoved" className="knapp knapp-oransje" href={HERO.knappHoved.href}>
          {HERO.knappHoved.label}
          <KnappPil />
        </a>,
        <a key="linje" className="knapp knapp-linje" href={HERO.knappLinje.href}>{HERO.knappLinje.label}</a>,
      ]}
      tall={{ label: TALL.label, punkter: TALL.punkter.map((p) => ({ tittel: p.tall, tekst: p.tekst, kilde: p.kilde, kort: p.kort })) }}
      prioritet
    />
  )
}

function Bidrag() {
  return (
    <section className="problem">
      <div className="wrap">
        <div className="problem-tekst">
          <p className="kicker">{BIDRAG.kicker}</p>
          <h2>{BIDRAG.tittel}</h2>
          <p className="bidrag">{BIDRAG.uthevet}</p>
          <LesMer>
            {BIDRAG.avsnitt.map((a) => <p key={a}>{a}</p>)}
            <p><strong>{BIDRAG.avslutning}</strong></p>
          </LesMer>
        </div>
        <BidragTall />
      </div>
    </section>
  )
}

/*
 * Las tres cifras de «Vårt bidrag», con la cifra como protagonista: el número
 * (oppdelt.tall) en grande, el complemento («av kommunene») en medio, la frase
 * a cuerpo y la fuente pequeña. Se lee igual que antes: «81 % av kommunene
 * sier at…» (los trozos llevan sus espacios dentro).
 *
 * El tamaño del número se ajusta a su ancho: --em es el ancho estimado del
 * número en em, y el CSS hace font-size:min(tope, 100cqi / --em), así «81 %»
 * sale enorme y «121 000» cabe entero a 360 px sin salirse de la tarjeta.
 *
 * TEMPORAL — dos variantes para que el cliente elija, solo en la vista previa:
 *   ?bidrag=a (o nada) → A: tarjetas navy en carrusel (en escritorio, un
 *                        panel navy), cifra en blanco; el filete de arriba se
 *                        enciende en la tarjeta que está a la vista.
 *   ?bidrag=b          → B: cifras apiladas a todo el ancho, sin tarjeta; el
 *                        número cuenta hacia arriba al aparecer (no con
 *                        prefers-reduced-motion).
 * Cuando el cliente elija, quitar la otra variante, bidragVariant() y las
 * reglas .bt-a/.bt-b que sobren en jefe.css y movil-v4-forside.css.
 */
// TEMPORAL: selector de variante por la URL (?bidrag=a|b).
const bidragVariant = () => {
  if (typeof window === 'undefined') return 'a'
  return new URLSearchParams(window.location.search).get('bidrag') === 'b' ? 'b' : 'a'
}

// «17 av 100» → [«17», « av » (pequeño), «100»]; «81 %» → [«81», « %» (pequeño)].
const tallStykker = (tall) =>
  tall.split(/(\s*%|\s+av\s+)/).filter(Boolean).map((t) => ({ t, liten: /%|av/.test(t) }))

// Ancho aproximado en em de Poppins 700 con letter-spacing -.04em; lo pequeño va a .42em.
const tallBredde = (stykker) =>
  stykker.reduce((sum, { t, liten }) => sum + [...t].reduce((s, c) => {
    const b = /\d/.test(c) ? 0.53 : /\s/.test(c) ? 0.2 : 0.58
    return s + (liten ? b * 0.42 : b)
  }, 0), 0)

const formaterTall = (n, medMellomrom) =>
  medMellomrom ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(n)

// TEMPORAL (variante B): el primer número cuenta de 0 a su valor al entrar en pantalla.
function TellOpp({ tekst, start }) {
  const maal = Number.parseInt(tekst.replace(/\s/g, ''), 10)
  const [vist, setVist] = useState(() => (kanAnimere() ? 0 : maal))
  useEffect(() => {
    if (!start || !kanAnimere()) return undefined
    let raf
    const t0 = performance.now()
    const steg = (t) => {
      const p = Math.min(1, (t - t0) / 1400)
      setVist(Math.round(maal * (1 - (1 - p) ** 3)))
      if (p < 1) raf = requestAnimationFrame(steg)
    }
    raf = requestAnimationFrame(steg)
    return () => cancelAnimationFrame(raf)
  }, [start, maal])
  return (
    <>
      <span aria-hidden="true">{formaterTall(vist, /\s/.test(tekst))}</span>
      <span className="sr-only">{tekst}</span>
    </>
  )
}

function Faktum({ f, variant, aktiv, synlig }) {
  const d = f.oppdelt
  // Si los trozos no reconstruyen la cifra exacta, se pinta la cifra entera (no inventar texto).
  const ok = d && [d.for, d.tall, d.etter].filter(Boolean).join(' ') === f.tall
  if (!ok) {
    return (
      <div className="faktum">
        <b>{f.tall}</b>
        {f.tekst}
        <small><Tekst deler={f.kilde} /></small>
      </div>
    )
  }
  const stykker = tallStykker(d.tall)
  const tellIndeks = variant === 'b' ? stykker.findIndex((s) => !s.liten && /\d/.test(s.t)) : -1
  return (
    <div className={`faktum${aktiv ? ' er-aktiv' : ''}`} style={{ '--em': tallBredde(stykker).toFixed(2) }}>
      <b className="bt-linje">
        {d.for ? <span className="bt-for">{d.for} </span> : null}
        <span className="bt-stor">
          {stykker.map((s, i) => (
            s.liten
              ? <span key={i} className="bt-liten">{s.t}</span>
              : i === tellIndeks
                ? <TellOpp key={i} tekst={s.t} start={synlig} />
                : <Fragment key={i}>{s.t}</Fragment>
          ))}
        </span>
        {d.etter ? <span className="bt-etter"> {d.etter}</span> : null}
      </b>
      <span className="bt-tekst"> {f.tekst}</span>
      <small><Tekst deler={f.kilde} /></small>
    </div>
  )
}

function BidragTall() {
  const [variant] = useState(bidragVariant)
  const ref = useRef(null)
  const [aktiv, setAktiv] = useState(0)
  const [synlig, setSynlig] = useState(() => BIDRAG.fakta.map(() => false))

  useEffect(() => {
    const boks = ref.current
    if (!boks || typeof IntersectionObserver === 'undefined') return undefined
    const kort = [...boks.children]
    if (variant === 'a') {
      // A: la tarjeta que está a la vista en el carrusel lleva el filete encendido.
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setAktiv(kort.indexOf(e.target))
        })
      }, { root: boks, threshold: 0.6 })
      kort.forEach((k) => io.observe(k))
      return () => io.disconnect()
    }
    // B: cada cifra cuenta una sola vez, cuando entra en pantalla.
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        const i = kort.indexOf(e.target)
        io.unobserve(e.target)
        setSynlig((s) => s.map((v, j) => v || j === i))
      })
    }, { threshold: 0.5 })
    kort.forEach((k) => io.observe(k))
    return () => io.disconnect()
  }, [variant])

  return (
    <div ref={ref} className={`problem-fakta bt bt-${variant}`}>
      {BIDRAG.fakta.map((f, i) => (
        <Faktum key={f.tall} f={f} variant={variant} aktiv={variant === 'a' && i === aktiv} synlig={synlig[i]} />
      ))}
    </div>
  )
}

/*
 * Animación del mapa: los puntos aparecen de norte a sur (por cy) cuando la
 * sección entra en pantalla, una sola vez; las etiquetas, después de su punto;
 * las cifras cuentan de 0 a su valor a la vez. Es solo visual (clases y CSS en
 * src/styles/jefe-kart.css): el DOM tiene siempre los puntos y las cifras
 * finales, y con prefers-reduced-motion (o sin IntersectionObserver) no se anima.
 */
const KART_STEG_MS = 85
const KART_RANG = new Map(
  [...KART_KOMMUNER].sort((a, b) => a.cy - b.cy).map((k, i) => [k.navn, i]),
)
const kartForsinkelse = (navn, y) => {
  if (KART_RANG.has(navn)) return KART_RANG.get(navn) * KART_STEG_MS
  // Etiqueta sin punto del mismo nombre: la del punto más cercano en altura.
  const naermest = KART_KOMMUNER.reduce((a, b) => (Math.abs(b.cy - y) < Math.abs(a.cy - y) ? b : a))
  return KART_RANG.get(naermest.navn) * KART_STEG_MS
}
const KART_TOTAL_MS = (KART_KOMMUNER.length - 1) * KART_STEG_MS + 900

const kanAnimere = () =>
  typeof window !== 'undefined' &&
  'IntersectionObserver' in window &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Teller({ verdi, start }) {
  const maal = Number.parseInt(verdi, 10)
  const [vist, setVist] = useState(() => (kanAnimere() && Number.isFinite(maal) ? 0 : maal))
  useEffect(() => {
    if (!start || !Number.isFinite(maal)) return undefined
    let raf
    const t0 = performance.now()
    const steg = (t) => {
      const p = Math.min(1, (t - t0) / KART_TOTAL_MS)
      setVist(Math.round(maal * (1 - (1 - p) ** 3)))
      if (p < 1) raf = requestAnimationFrame(steg)
    }
    raf = requestAnimationFrame(steg)
    return () => cancelAnimationFrame(raf)
  }, [start, maal])
  if (!Number.isFinite(maal)) return verdi
  return (
    <>
      <span aria-hidden="true">{vist}</span>
      <span className="sr-only">{verdi}</span>
    </>
  )
}

function Kart() {
  const ref = useRef(null)
  // 'vent' = esperando a entrar en pantalla (puntos ocultos), 'spill' = animando, 'ferdig'/null = todo visible
  const [fase, setFase] = useState(() => (kanAnimere() ? 'vent' : null))

  useEffect(() => {
    if (fase !== 'vent' || !ref.current) return undefined
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect()
        setFase('spill')
      }
    }, { threshold: 0.55 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [fase])

  const klasse = fase === 'vent' ? ' kart-vent' : fase === 'spill' ? ' kart-spill' : ''

  return (
    <section className={`kart${klasse}`} id="kart" ref={ref} data-track-view="kart">
      <div className="wrap">
        <div className="kart-tekst">
          <h2>{KART.tittel}</h2>
          <p>{KART.tekst}</p>
          <div className="kart-tall">
            {KART.tall.map((t) => (
              <div key={t.tall}><b><Teller verdi={t.tall} start={fase === 'spill'} /></b><span>{t.tekst}</span></div>
            ))}
          </div>
          <p className="kart-topp"><Tekst deler={KART.topp} /></p>
          <p className="forklaring">
            <i style={{ width: 12, height: 12 }} />
            <i style={{ width: 18, height: 18 }} />
            <i style={{ width: 24, height: 24 }} />
            {KART.forklaring}
          </p>
          <figure className="kart-folk">
            <div className="kart-folk-bilder">
              {KART.folk.bilder.map((b) => (
                <img key={b.src} src={b.src} srcSet={b.srcSet} sizes="(min-width: 768px) 280px, 50vw" width={b.width} height={b.height} alt={b.alt} loading="lazy" decoding="async" style={{ objectPosition: b.pos }} />
              ))}
            </div>
            <figcaption>{KART.folk.tekst}</figcaption>
          </figure>
        </div>
        <figure className="kart-figur">
          <svg className="kart-svg" viewBox="-85 -10 615 677" role="img" aria-labelledby="kart-tittel kart-desc" xmlns="http://www.w3.org/2000/svg">
            <title id="kart-tittel">{KART.svgTittel}</title>
            <desc id="kart-desc">{KART.svgBeskrivelse}</desc>
            <path d={KART_OMRISS} fill="#CFDBEE" stroke="#FFFFFF" strokeWidth="1.2" strokeLinejoin="round" />
            {KART_KOMMUNER.map((k) => (
              <circle key={k.navn} className="kart-punkt" cx={k.cx} cy={k.cy} r={k.r} fill="#DB532E" fillOpacity=".82" stroke="#FFFFFF" strokeWidth="1.5" style={{ '--d': `${KART_RANG.get(k.navn) * KART_STEG_MS}ms` }}>
                <title>{`${k.navn}: ${k.antall} ${k.antall === 1 ? 'sykepleier' : 'sykepleiere'}`}</title>
              </circle>
            ))}
            {KART_NAVNELAPPER.map((n) => (
              <g key={n.navn} className="kart-lapp" style={{ '--d': `${kartForsinkelse(n.navn, n.y) + 500}ms` }}>
                <text x={n.x} y={n.y} textAnchor={n.anchor} fontFamily="Poppins, sans-serif" fontSize="13" fontWeight="600" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinejoin="round" aria-hidden="true">{n.navn}</text>
                <text x={n.x} y={n.y} textAnchor={n.anchor} fontFamily="Poppins, sans-serif" fontSize="13" fontWeight="600" fill="#062A6A">{n.navn}</text>
              </g>
            ))}
          </svg>
        </figure>
      </div>
    </section>
  )
}

function VikarEllerFast() {
  const v = VIKAR_ELLER_FAST
  return (
    <section className="sammenligning" id="vikar-eller-fast" data-track-view="vikar_eller_fast">
      <div className="wrap sml-wrap">
        <div className="sml-intro">
          <h2>{v.tittel}</h2>
          <p>{v.tekst}</p>
        </div>
        {/* Móvil: las dos columnas enfrentadas (movil-v4-forside.css), sin conmutador. */}
        <div className="sml-boks">
          <table className="sml">
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">{v.kolonner.omrade}</span></th>
                <th scope="col">{v.kolonner.vikar}</th>
                <th scope="col" className="gw-kol">{v.kolonner.gw}</th>
              </tr>
            </thead>
            <tbody>
              {v.rader.map((r) => (
                <tr key={r.omrade}>
                  <th scope="row">{r.omrade}</th>
                  <td className="vikar-kol" data-label={v.kolonner.vikar}>
                    <div><Strek style={tdIkon} /><span>{r.vikar}</span></div>
                  </td>
                  <td className="gw-kol" data-label={v.kolonner.gwKort}>
                    <div><Hake style={tdIkon} /><span>{r.gw}</span></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a className="knapp knapp-oransje lenkeknapp" href={v.knapp.href}>
          {v.knapp.label} <KnappPil />
        </a>
      </div>
    </section>
  )
}

/**
 * Seis preguntas, justo después del mapa. Escritorio: mosaico de 3 × 2 piezas
 * iguales y bajas (2 columnas en tableta), con la pregunta sobre un degradado
 * navy; al abrir, la pieza se tiñe de navy y la respuesta se abre en un panel a
 * todo el ancho, debajo de su fila. Móvil: rejilla de 2 columnas de tarjetas
 * (foto cuadrada + pregunta); la abierta ocupa el ancho completo. Estilos en
 * src/styles/jefe-sporsmal.css. Una sola abierta a la vez.
 *
 * La respuesta está siempre en el DOM (plegada con `hidden`), y el HTML
 * prerenderizado la escribe desde SPORSMAL en scripts/prerender-meta.mjs.
 */
function Sporsmal() {
  const [apen, setApen] = useState(null)
  const kortRef = useRef([])
  const baseId = useId()

  const veksle = (i) => {
    const neste = apen === i ? null : i
    const roligt = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const oppdater = () => flushSync(() => setApen(neste))
    // Transición suave del cambio de tamaño (la tarjeta pasa a ancho completo
    // en móvil): View Transitions donde existe; si no, cambio directo.
    const vt = !roligt && document.startViewTransition ? document.startViewTransition(oppdater) : null
    if (!vt) oppdater()
    if (neste === null) return
    const vis = () => {
      const el = kortRef.current[neste]
      if (!el) return
      // En escritorio la pieza abierta es display:contents (no tiene caja): se
      // mide de la pregunta (h3) al final de la respuesta.
      const h = el.querySelector('.spm-h')
      const svar = el.querySelector('.spm-svar')
      const topp = parseFloat(getComputedStyle(h).scrollMarginTop) || 0
      // Solo si la pregunta y su respuesta no quedan enteras a la vista.
      if (h.getBoundingClientRect().top < topp || svar.getBoundingClientRect().bottom > window.innerHeight) {
        h.scrollIntoView({ behavior: roligt ? 'auto' : 'smooth', block: 'start' })
      }
    }
    if (vt) vt.finished.then(vis, vis)
    else vis()
  }

  return (
    <section className="sporsmal" id="spm">
      <div className="wrap">
        <div className="hode">
          <h2>{SPORSMAL.tittel}</h2>
          <p>{SPORSMAL.tekst}</p>
        </div>
        <div className="spm-mosaikk">
          {SPORSMAL.kort.map((k, i) => {
            const erApen = apen === i
            const svarId = `${baseId}-svar-${i}`
            return (
              <article
                key={k.tag}
                ref={(el) => { kortRef.current[i] = el }}
                className={`spm-flis${erApen ? ' er-apen' : ''}`}
                style={{ '--spm-vt': `spm-flis-${i}` }}
              >
                <h3 className="spm-h">
                  <button type="button" className="spm-knapp" aria-expanded={erApen} aria-controls={svarId} onClick={() => veksle(i)} data-track="faq_open" data-track-when="open" data-track-question={k.tittel}>
                    <img
                      className="spm-foto"
                      src={k.bilde.src}
                      srcSet={k.bilde.srcSet}
                      sizes="(min-width: 1180px) 380px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      width={k.bilde.width}
                      height={k.bilde.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: k.bilde.pos }}
                    />
                    <span className="spm-tekst">
                      <span className="spm-tag">{k.tag}</span>
                      <span className="spm-tittel">{k.tittel}</span>
                      <span className="spm-mer" aria-hidden="true">
                        <span className="spm-pm" />
                        {erApen ? SPORSMAL_KNAPP.lukk : SPORSMAL_KNAPP.apne}
                      </span>
                    </span>
                  </button>
                </h3>
                <div id={svarId} className="spm-svar" hidden={!erApen}>
                  <p><Tekst deler={k.tekst} /></p>
                  {k.lenke ? <Lenkepil href={k.lenke.href}>{k.lenke.label}</Lenkepil> : null}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Media() {
  return (
    <section className="media" id="media">
      <div className="wrap">
        <div className="hode">
          <h2>{MEDIA.tittel}</h2>
          <p>{MEDIA.tekst}</p>
        </div>
        {/* Móvil: carrusel deslizable (movil-v4-forside.css), sin «Vis alle». */}
        <div className="medie-rad">
          {MEDIA.saker.map((s) => (
            <article key={s.href} className="medie-kort">
              <div className="medie-topp">
                <MedieLogo medie={s.medie} />
                {s.merke ? <span className="medie-merke">{s.merke}</span> : null}
              </div>
              <p className="medie-meta">
                <span className="medie-kommune" translate="no">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  {s.kommune}
                </span>
                {` · ${s.dato}`}
              </p>
              <h3><a href={s.href} target="_blank" rel="noopener" {...medieSporing(s)}>{s.tittel}</a></h3>
              <p>{s.tekst}</p>
              <Lenkepil href={s.href} target="_blank" rel="noopener" {...medieSporing(s)}>{s.lenketekst}</Lenkepil>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
