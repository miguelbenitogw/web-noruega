import JefeLayout from '../components/jefe/JefeLayout'
import { Tekst } from '../components/jefe/Tekst'
import { Fold } from '../components/jefe/Mobil'
import VideoLightbox from '../components/jefe/VideoLightbox'
import '../styles/jefe-sykepleierne.css'
import {
  HERO, TALL, HVORFOR, VEIEN, SPRAK, HVERDAG, TP,
} from '../data/jefe/sykepleierne'

/**
 * /sykepleierne: design/jefe/sykepleierne.html, sección a sección.
 * Los textos viven en src/data/jefe/sykepleierne.js.
 */

// `posSmal`: encuadre para la miniatura estrecha de la ruta en móvil (96 px de
// ancho), donde el encuadre de escritorio dejaba fuera a las personas.
const pos = (p, smal) => (p || smal ? { ...(p ? { objectPosition: p } : {}), ...(smal ? { '--pos-smal': smal } : {}) } : undefined)

function Foto({ b }) {
  return (
    <img
      className="foto"
      src={b.src}
      width={b.width}
      height={b.height}
      alt={b.alt}
      loading="lazy"
      style={pos(b.pos, b.posSmal)}
    />
  )
}

export default function SykepleiernePage() {
  return (
    <JefeLayout scope="p-sub p-b2" aktiv="/sykepleierne">
      <Hero />
      <Tall />
      <Hvorfor />
      <Veien />
      <Sprak />
      <SprakHverdag />
      <Hverdag />
      <Talentportal />
    </JefeLayout>
  )
}

function Hero() {
  return (
    <section className="sp-hero">
      <div className="bg">
        <img className="foto" src={HERO.bilde.src} width={HERO.bilde.width} height={HERO.bilde.height} alt="" />
      </div>
      <div className="wrap">
        <div className="sp-hero-tekst">
          <p className="brodsmule">
            <a href={HERO.brodsmule.lenke.href}>{HERO.brodsmule.lenke.label}</a>
            {' › '}
            {HERO.brodsmule.aktuell}
          </p>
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
          <div className="knapper">
            {HERO.knapper.map((k) => (
              <a key={k.href} className={`knapp ${k.klasse}`} href={k.href}>{k.label}</a>
            ))}
          </div>
        </div>
        <div className="hero-foto">
          <div className="ramme">
            <img
              className="foto"
              src={HERO.foto.src}
              width={HERO.foto.width}
              height={HERO.foto.height}
              alt={HERO.foto.alt}
              style={pos(HERO.foto.objectPosition)}
            />
          </div>
          <div className="merke">
            <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
              <circle cx="17" cy="17" r="17" fill="#DB532E" />
              <path d="M10 17.5l4.5 4.5L24 12.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>
              <b>{HERO.merke.tittel}</b>
              {HERO.merke.tekst}
            </span>
          </div>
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

function Hode({ d }) {
  return (
    <div className="hode">
      {d.kicker ? <p className="kicker">{d.kicker}</p> : null}
      <h2>{d.tittel}</h2>
      <p><Tekst deler={d.ingress} /></p>
    </div>
  )
}

// Tamaño de cada pieza del mosaico, en el orden de HVORFOR.grunner.
// La rejilla y los tamaños de letra viven en src/styles/jefe-sykepleierne.css.
const BIT = ['bit-xl', 'bit-l', '', 'bit-l', '', '']

function Hvorfor() {
  return (
    <section id={HVORFOR.id}>
      <div className="wrap stack">
        <Hode d={HVORFOR} />
        <ul className="mosaikk">
          {HVORFOR.grunner.map((g, i) => (
            <li className={`bit ${BIT[i] || ''}`.trim()} key={g.tittel}>
              <img
                src={g.bilde.src}
                srcSet={g.bilde.srcSet}
                sizes={g.bilde.srcSet ? '(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw' : undefined}
                width={g.bilde.width}
                height={g.bilde.height}
                alt={g.bilde.alt}
                loading="lazy"
                decoding="async"
                style={pos(g.bilde.pos)}
              />
              {g.sted ? <span className="bit-sted">{g.sted}</span> : null}
              <div className="bit-tekst">
                <h3>{g.tittel}</h3>
                <p>{g.tekst}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Veien() {
  return (
    <section className="vei" id={VEIEN.id}>
      <div className="wrap stack">
        <Hode d={VEIEN} />
        <ol className="stegrute">
          {VEIEN.steg.map((s, i) => (
            <li key={s.tittel}>
              <div className="sb">
                <Foto b={s.bilde} />
                <span className="nr">{i + 1}</span>
              </div>
              <div className="st">
                {s.merkelapp && <span className="merkelapp">{s.merkelapp}</span>}
                <h3>{s.tittel}</h3>
                <p><Tekst deler={s.tekst} /></p>
              </div>
            </li>
          ))}
          <li className="cta-kort">
            <h3>{VEIEN.cta.tittel}</h3>
            <p>{VEIEN.cta.tekst}</p>
            <a className="knapp knapp-oransje" href={VEIEN.cta.knapp.href}>{VEIEN.cta.knapp.label}</a>
          </li>
        </ol>
      </div>
    </section>
  )
}

/**
 * Språk va en dos secciones (antes era un bloque de 1500 px con escala,
 * listas, nota y vídeo): primero la escala B1/B2 con su fuente; después, sobre
 * `kort`, las dos listas y, debajo, la nota con la miniatura del vídeo al lado
 * (VideoLightbox: el vídeo se abre en un modal al hacer clic).
 */
function Sprak() {
  return (
    <section id={SPRAK.id} className="sprak-skala">
      <div className="wrap stack">
        <Hode d={SPRAK} />
        <div className="skala" role="img" aria-label={SPRAK.skalaLabel}>
          {SPRAK.skala.map((n) => (
            <div key={n.nivaa} className={n.her ? 'her dobbel' : undefined}>
              <b>{n.nivaa}</b>
              <small>{n.tekst}</small>
              <em className="timer">{n.timer}</em>
            </div>
          ))}
        </div>
        <p className="skala-kilde"><Tekst deler={SPRAK.kilde} /></p>
      </div>
    </section>
  )
}

function SprakHverdag() {
  const v = SPRAK.video
  return (
    <section className="vei sprak-del">
      <div className="wrap sprak-grid">
        <div className="stack sprak-hoved">
          <div className="to-kol">
            <div className="liste-kort gw">
              <Fold tittel={SPRAK.klarer.tittel} apen>
              <ul>
                {SPRAK.klarer.punkter.map((p) => (
                  <li key={p}>
                    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                      <circle cx="9" cy="9" r="9" fill="#DB532E" />
                      <path d="M5 9.3l2.6 2.6L13 6.5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
              </Fold>
            </div>
            <div className="liste-kort">
              <Fold tittel={SPRAK.tarTid.tittel}>
              <ul>
                {SPRAK.tarTid.punkter.map((p) => (
                  <li key={p}>
                    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                      <circle cx="9" cy="9" r="9" fill="#DCE6F5" />
                      <path d="M7 5.5L10.5 9 7 12.5" fill="none" stroke="#062A6A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
              </Fold>
            </div>
          </div>
          <div className="merknad-rad">
            <p className="merknad">{SPRAK.merknad}</p>
            <VideoLightbox id={v.id} tittel={v.title} etikett={v.etikett} tekst={v.tekst} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Hverdag() {
  return (
    <section id={HVERDAG.id}>
      <div className="wrap stack">
        <Hode d={HVERDAG} />
        <div className="galleri">
          {HVERDAG.bilder.map((b) => (
            <figure key={b.src}>
              <Foto b={b} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Talentportal() {
  return (
    <section className="tp">
      <div className="wrap">
        <div>
          <h2>{TP.tittel}</h2>
          <p>{TP.tekst}</p>
        </div>
        <a className="knapp knapp-oransje" href={TP.knapp.href}>{TP.knapp.label}</a>
      </div>
    </section>
  )
}
