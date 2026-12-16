import JefeLayout from '../components/jefe/JefeLayout'
import {
  HERO, TALL, TUR, FUNKSJONER, SLIK, FORDELER, KONTAKT_TAL,
} from '../data/jefe/talentportalen'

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
        <a key={b.label} className={`knapp knapp-${b.stil}`} href={b.href}>{b.label}</a>
      ))}
    </div>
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

function Tur() {
  return (
    <section className="tur" id="omvisning">
      {/* Dos columnas en escritorio (captura a la izquierda, texto a la derecha);
          en móvil, primero el texto y debajo la captura. El orden del DOM es el
          de móvil: la captura se adelanta con `order` solo en escritorio. */}
      <div className="wrap tur-rad">
        <div className="tur-tekst">
          <div className="hode">
            <p className="kicker">{TUR.kicker}</p>
            <h2>{TUR.tittel}</h2>
            <p>{TUR.tekst}</p>
          </div>
          <div className="knapper">
            <a className="knapp knapp-oransje" href={TUR.href}>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
              {TUR.knapp}
            </a>
          </div>
        </div>
        {/* La captura también abre la omvisning; fuera del tabulador porque el
            botón de al lado ya es la parada de teclado. */}
        <a className="tur-ramme" href={TUR.href} tabIndex={-1}>
          <img
            src={TUR.bilde.src}
            width={TUR.bilde.width}
            height={TUR.bilde.height}
            alt={TUR.bilde.alt}
            loading="lazy"
          />
          <span className="tur-spill" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          </span>
        </a>
      </div>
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
          <Knapper liste={FORDELER.knapper} />
        </div>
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
      </div>
    </section>
  )
}
