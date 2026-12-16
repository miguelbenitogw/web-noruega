import { useEffect, useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import JefeLayout from '../components/jefe/JefeLayout'
import MedieLogo from '../components/jefe/MedieLogo'
import { KnappPil, Lenkepil, Hake, Strek } from '../components/jefe/Ikoner'
import { Tekst } from '../components/jefe/Tekst'
import { LesMer, SmlBytte } from '../components/jefe/Mobil'
import { HERO, TALL, BIDRAG, KART, VIKAR_ELLER_FAST, SPORSMAL, SPORSMAL_KNAPP, MEDIA } from '../data/jefe/forside'
import '../styles/jefe-sporsmal.css'
import '../styles/jefe-kart.css'
import { KART_OMRISS, KART_KOMMUNER, KART_NAVNELAPPER } from '../data/jefe/kart'

/**
 * Portada: design/jefe/global-working-kommuner_7.html, sección a sección.
 * Los textos viven en src/data/jefe/forside.js.
 */

const chipStroke = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: '#fff', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }

const CHIP_IKONER = [
  <svg key="0" {...chipStroke}><path d="M3 21V9l9-6 9 6v12" /><path d="M10 21v-5h4v5M12 9v4M10 11h4" /></svg>,
  <svg key="1" {...chipStroke}><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M12 17s-3-1.8-3-3.6a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8C15 15.2 12 17 12 17z" /></svg>,
  <svg key="2" {...chipStroke}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M12 7v6M9 10h6M9 17h6" /></svg>,
  <svg key="3" {...chipStroke}><path d="M3 20l6-10 4 6 3-4 5 8z" /></svg>,
]

const tdIkon = { flex: 'none', marginTop: 3 }

export default function HomePage() {
  return (
    <JefeLayout scope="p-home" forside>
      <Hero />
      <Tall />
      <Bidrag />
      <Kart />
      <VikarEllerFast />
      <Sporsmal />
      <Media />
    </JefeLayout>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bilde">
        <img
          className="foto"
          src={HERO.bilde.src}
          srcSet={HERO.bilde.srcSet}
          // En móvil el hero es vertical y la foto 16:9 se recorta a lo alto:
          // el ancho pintado equivale a ~1,7 veces la altura de la pantalla.
          sizes="(max-width: 767px) 170vh, 100vw"
          width={HERO.bilde.width}
          height={HERO.bilde.height}
          alt={HERO.bilde.alt}
          fetchPriority="high"
        />
      </div>
      <div className="wrap">
        <div className="hero-rad">
          <div className="hero-tekst">
            <p className="kicker">{HERO.kicker}</p>
            <h1>
              <span className="linje" style={{ color: '#fff', display: 'inline' }}>{HERO.tittelLinje}</span>{' '}
              <span>{HERO.tittelUthevet}</span>
            </h1>
            <p className="ingress">
              {HERO.ingress}
              <br />
              <span>{HERO.ingressUthevet}</span>
            </p>
            <div className="knapper">
              <a className="knapp knapp-oransje" href={HERO.knappHoved.href}>
                {HERO.knappHoved.label}
                <KnappPil />
              </a>
              <a className="knapp knapp-linje" href={HERO.knappLinje.href}>{HERO.knappLinje.label}</a>
            </div>
          </div>
        </div>
        <div className="chips" aria-label={HERO.chipsLabel}>
          {HERO.chips.map((c, i) => (
            <span key={c} className="chip">{CHIP_IKONER[i]}{c}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Tall() {
  return (
    <section className="tall" aria-label={TALL.label}>
      <div className="wrap">
        <ul>
          {TALL.punkter.map((p) => (
            <li key={p.tall}>
              <strong>{p.tall}</strong>
              {p.tekst}
              {p.kilde ? <small>{p.kilde}</small> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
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
        <div className="problem-fakta">
          {BIDRAG.fakta.map((f) => (
            <div key={f.tall} className="faktum">
              <b>{f.tall}</b>
              {f.tekst}
              <small><Tekst deler={f.kilde} /></small>
            </div>
          ))}
        </div>
      </div>
    </section>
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
    <section className={`kart${klasse}`} id="kart" ref={ref}>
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
    <section className="sammenligning" id="vikar-eller-fast">
      <div className="wrap sml-wrap">
        <div className="sml-intro">
          <h2>{v.tittel}</h2>
          <p>{v.tekst}</p>
        </div>
        <SmlBytte gw={v.kolonner.gwKort} vikar={v.kolonner.vikar} vis={3} antall={v.rader.length}>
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
        </SmlBytte>
        <a className="knapp knapp-oransje lenkeknapp" href={v.knapp.href}>
          {v.knapp.label} <KnappPil />
        </a>
      </div>
    </section>
  )
}

/**
 * Seis preguntas. Escritorio: mosaico de fotos a sangre (7/5, 5/7, 7/5) con la
 * pregunta sobre un degradado navy; al abrir, la pieza se tiñe de navy y
 * muestra la respuesta. Móvil: rejilla de 2 columnas de tarjetas (foto
 * cuadrada + pregunta); la abierta ocupa el ancho completo. Estilos en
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
      const r = el.getBoundingClientRect()
      const topp = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
      // Solo si la tarjeta abierta no queda entera a la vista.
      if (r.top < topp || r.bottom > window.innerHeight) {
        el.scrollIntoView({ behavior: roligt ? 'auto' : 'smooth', block: 'start' })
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
        </div>
        <div className="spm-mosaikk">
          {SPORSMAL.kort.map((k, i) => {
            const erApen = apen === i
            const svarId = `${baseId}-svar-${i}`
            const bred = i % 4 === 0 || i % 4 === 3
            return (
              <article
                key={k.tag}
                ref={(el) => { kortRef.current[i] = el }}
                className={`spm-flis ${bred ? 'spm-bred' : 'spm-smal'}${erApen ? ' er-apen' : ''}`}
                style={{ viewTransitionName: `spm-flis-${i}` }}
              >
                <h3 className="spm-h">
                  <button type="button" className="spm-knapp" aria-expanded={erApen} aria-controls={svarId} onClick={() => veksle(i)}>
                    <img
                      className="spm-foto"
                      src={k.bilde.src}
                      srcSet={k.bilde.srcSet}
                      sizes={bred
                        ? '(min-width: 1180px) 660px, (min-width: 768px) 58vw, 100vw'
                        : '(min-width: 1180px) 470px, (min-width: 768px) 42vw, 100vw'}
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
              <h3><a href={s.href} target="_blank" rel="noopener">{s.tittel}</a></h3>
              <p>{s.tekst}</p>
              <Lenkepil href={s.href} target="_blank" rel="noopener">{s.lenketekst}</Lenkepil>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
