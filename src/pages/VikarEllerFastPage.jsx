import JefeLayout from '../components/jefe/JefeLayout'
import { Hake, Strek } from '../components/jefe/Ikoner'
import { Tekst } from '../components/jefe/Tekst'
import { LesMer, SmlBytte } from '../components/jefe/Mobil'
import {
  HERO, GEVINSTER, BEHOV, SAMMENLIGNING, KONTINUITET, KOSTNAD, DISTRIKT, OPPFOLGING, SPORSMAL,
} from '../data/jefe/vikar-eller-fast'

/**
 * /vikar-eller-fast-sykepleier: design/jefe/vikar-eller-fast-sykepleier.html,
 * sección a sección. Los textos viven en src/data/jefe/vikar-eller-fast.js.
 */

const hakeStil = { flex: 'none', marginTop: 3 }
const kortBg = { background: 'var(--kort)' }

export default function VikarEllerFastPage() {
  return (
    <JefeLayout scope="p-sub" aktiv="/vikar-eller-fast-sykepleier">
      <Hero />
      <Gevinster />
      <Behov />
      <Sammenligning />
      <Kontinuitet />
      <Kostnad />
      <Distrikt />
      <Oppfolging />
      <Sporsmal />
    </JefeLayout>
  )
}

function Hero() {
  return (
    <section className="sidehero">
      <div className="bg">
        <img className="foto" src={HERO.bilde.src} alt="" style={{ objectPosition: HERO.bilde.objectPosition }} />
      </div>
      <div className="wrap">
        <p className="brodsmule">
          <a href={HERO.brodsmule.lenke.href}>{HERO.brodsmule.lenke.label}</a>
          {' › '}
          {HERO.brodsmule.aktuell}
        </p>
        <p className="kicker">{HERO.kicker}</p>
        <h1>
          {HERO.tittel}
          {' '}
          <span>{HERO.tittelUthevet}</span>
        </h1>
        <p className="ingress">{HERO.ingress}</p>
      </div>
    </section>
  )
}

function Gevinster() {
  return (
    <section className="tall gevinster" aria-label={GEVINSTER.label}>
      <div className="wrap">
        <ul>
          {GEVINSTER.punkter.map((p) => (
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

function Behov() {
  return (
    <section className="behov">
      <div className="wrap">
        <div className="rutenett" style={{ alignItems: 'center' }}>
          <div className="hode">
            <p className="kicker">{BEHOV.kicker}</p>
            <h2>{BEHOV.tittel}</h2>
            <p>{BEHOV.tekst}</p>
          </div>
          <div className="behov-kort gw">
            <h3>{BEHOV.kortTittel}</h3>
            <ul>
              {BEHOV.kortPunkter.map((p) => (
                <li key={p}>
                  <Hake strokeWidth="2.6" style={hakeStil} />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Sammenligning() {
  return (
    <section className="full sammenligning">
      <div className="wrap">
        <div className="sml-intro">
          <p className="kicker">{SAMMENLIGNING.kicker}</p>
          <h2>{SAMMENLIGNING.tittel}</h2>
        </div>
        <SmlBytte gw={SAMMENLIGNING.etikettGw} vikar={SAMMENLIGNING.etikettVikar} vis={5} antall={SAMMENLIGNING.rader.length}>
        <div className="sml-boks">
          <table className="sml">
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">{SAMMENLIGNING.kolOmrade}</span></th>
                <th scope="col">{SAMMENLIGNING.kolVikar}</th>
                <th scope="col" className="gw-kol">{SAMMENLIGNING.kolGw}</th>
              </tr>
            </thead>
            <tbody>
              {SAMMENLIGNING.rader.map((r) => (
                <tr key={r.omrade}>
                  <th scope="row">{r.omrade}</th>
                  <td className="vikar-kol" data-label={SAMMENLIGNING.etikettVikar}>
                    <div>
                      <Strek style={hakeStil} />
                      <span>{r.vikar}</span>
                    </div>
                  </td>
                  <td className="gw-kol" data-label={SAMMENLIGNING.etikettGw}>
                    <div>
                      <Hake style={hakeStil} />
                      <span>{r.gw}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </SmlBytte>
      </div>
    </section>
  )
}

function Kontinuitet() {
  const f = KONTINUITET.faktum
  return (
    <section className="tema">
      <div className="wrap">
        <div className="tema-tekst">
          <p className="kicker">{KONTINUITET.kicker}</p>
          <h2>{KONTINUITET.tittel}</h2>
          <LesMer>
            {KONTINUITET.avsnitt.map((a) => <p key={a}>{a}</p>)}
          </LesMer>
        </div>
        <div className="tema-side">
          <div className="faktum">
            <b>{f.tall}</b>
            {f.tekst}
            <small><Tekst deler={f.kilde} /></small>
          </div>
        </div>
      </div>
    </section>
  )
}

function Kostnad() {
  const f = KOSTNAD.faktum
  return (
    <section className="tema" id={KOSTNAD.id} style={kortBg}>
      <div className="wrap">
        <div className="tema-tekst">
          <p className="kicker">{KOSTNAD.kicker}</p>
          <h2>{KOSTNAD.tittel}</h2>
          <LesMer>
            {KOSTNAD.avsnitt.map((a) => <p key={a}>{a}</p>)}
            <p><strong>{KOSTNAD.uthevet}</strong></p>
          </LesMer>
        </div>
        <div className="tema-side">
          <div className="faktum" style={{ background: '#fff' }}>
            <b>{f.tall}</b>
            {f.tekst}
            <small>{f.kilde}</small>
          </div>
        </div>
      </div>
    </section>
  )
}

function Distrikt() {
  return (
    <section className="tema">
      <div className="wrap">
        <div className="tema-tekst">
          <p className="kicker">{DISTRIKT.kicker}</p>
          <h2>{DISTRIKT.tittel}</h2>
          <LesMer>
            {DISTRIKT.avsnitt.map((a) => <p key={a}>{a}</p>)}
          </LesMer>
          <div className="eksempler">
            {DISTRIKT.kommuner.map((k) => <span key={k}>{k}</span>)}
          </div>
          <a className="lenkepil" href={DISTRIKT.lenke.href} style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 500, color: 'var(--navy)' }}>
            <span className="pil">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
            {DISTRIKT.lenke.label}
          </a>
        </div>
        <div className="tema-bilde">
          <img className="foto" src={DISTRIKT.bilde.src} width={1200} height={630} alt={DISTRIKT.bilde.alt} loading="lazy" />
        </div>
      </div>
    </section>
  )
}

function Oppfolging() {
  return (
    <section className="tema" id={OPPFOLGING.id} style={kortBg}>
      <div className="wrap">
        <div className="tema-tekst">
          <p className="kicker">{OPPFOLGING.kicker}</p>
          <h2>{OPPFOLGING.tittel}</h2>
          <p>{OPPFOLGING.ingress}</p>
          <ul className="hake">
            {OPPFOLGING.punkter.map((p) => (
              <li key={p}>
                <Hake strokeWidth="2.6" style={hakeStil} />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="tema-bilde">
          <img
            className="foto"
            src={OPPFOLGING.bilde.src}
            width={OPPFOLGING.bilde.width}
            height={OPPFOLGING.bilde.height}
            alt={OPPFOLGING.bilde.alt}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

function Sporsmal() {
  return (
    <section className="trygghet">
      <div className="wrap">
        <div className="spm" style={{ flexBasis: '100%' }}>
          <p className="kicker">{SPORSMAL.kicker}</p>
          <h2 style={{ marginBottom: 12 }}>{SPORSMAL.tittel}</h2>
          {SPORSMAL.punkter.map((p) => (
            <details key={p.sp}>
              <summary>{p.sp}</summary>
              <p><Tekst deler={p.svar} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
