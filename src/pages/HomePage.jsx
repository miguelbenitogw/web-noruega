import JefeLayout from '../components/jefe/JefeLayout'
import MedieLogo from '../components/jefe/MedieLogo'
import { KnappPil, Lenkepil, Hake, Strek } from '../components/jefe/Ikoner'
import { Tekst } from '../components/jefe/Tekst'
import { LesMer, Fold, SmlBytte } from '../components/jefe/Mobil'
import { HERO, TALL, BIDRAG, KART, VIKAR_ELLER_FAST, SPORSMAL, MEDIA } from '../data/jefe/forside'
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

const bekStroke = { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none', stroke: '#215CA5', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }

const BEK_IKONER = {
  klode: <svg {...bekStroke}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>,
  boble: <svg {...bekStroke}><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8M8 12h5" /></svg>,
  hus: <svg {...bekStroke}><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-5h4v5" /></svg>,
  mynt: <svg {...bekStroke}><circle cx="12" cy="12" r="9" /><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6.5v11" /></svg>,
  dokument: <svg {...bekStroke}><path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5M10 13h6M10 17h6" /></svg>,
  klokke: <svg {...bekStroke}><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5M10 2h4" /></svg>,
}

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
          sizes="100vw"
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

function Kart() {
  return (
    <section className="kart" id="kart">
      <div className="wrap">
        <div className="kart-tekst">
          <p className="kicker">{KART.kicker}</p>
          <h2>{KART.tittel}</h2>
          <p>{KART.tekst}</p>
          <div className="kart-tall">
            {KART.tall.map((t) => (
              <div key={t.tall}><b>{t.tall}</b><span>{t.tekst}</span></div>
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
              <circle key={k.navn} cx={k.cx} cy={k.cy} r={k.r} fill="#DB532E" fillOpacity=".82" stroke="#FFFFFF" strokeWidth="1.5">
                <title>{`${k.navn}: ${k.antall} ${k.antall === 1 ? 'sykepleier' : 'sykepleiere'}`}</title>
              </circle>
            ))}
            {KART_NAVNELAPPER.map((n) => (
              <g key={n.navn}>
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
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
        <div className="sml-intro">
          <p className="kicker">{v.kicker}</p>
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

function Sporsmal() {
  return (
    <section className="bekymringer" id="spm">
      <div className="wrap">
        <div className="hode">
          <p className="kicker">{SPORSMAL.kicker}</p>
          <h2>{SPORSMAL.tittel}</h2>
        </div>
        <div className="bek-rad">
          {SPORSMAL.kort.map((k) => (
            <article key={k.tag} className="bek-kort">
              <div className="bek-topp">
                <span className="bek-ikon">{BEK_IKONER[k.ikon]}</span>
                <span className="bek-tag">{k.tag}</span>
              </div>
              <Fold tittel={k.tittel}>
                <p><Tekst deler={k.tekst} /></p>
                {k.lenke ? <Lenkepil href={k.lenke.href}>{k.lenke.label}</Lenkepil> : null}
              </Fold>
            </article>
          ))}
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
          <p className="kicker">{MEDIA.kicker}</p>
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
