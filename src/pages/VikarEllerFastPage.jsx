import JefeLayout from '../components/jefe/JefeLayout'
import { Hake, Strek, Lenkepil } from '../components/jefe/Ikoner'
import { KONTAKT } from '../data/jefe/felles'
import { Tekst } from '../components/jefe/Tekst'
import { EnSetning, LesMer, SmlBytte } from '../components/jefe/Mobil'
import {
  HERO, GEVINSTER, BEHOV, SAMMENLIGNING, KONTINUITET, KOSTNAD, DISTRIKT, OPPFOLGING, SPORSMAL,
} from '../data/jefe/vikar-eller-fast'
import '../styles/movil-v4-sider.css'
// TEMPORAL — vista previa de variantes (?tabell=, ?kostnad=, ?distrikt=). Borrar al elegir.
import useVariant from '../hooks/useVariant'
const TABELL = ['a', 'b', 'c']
const DISTRIKT_V = ['1', '2']
import { SammenligningVariant, DistriktVariant } from '../components/jefe/VikarVarianter'

/**
 * /vikar-eller-fast-sykepleier: design/jefe/vikar-eller-fast-sykepleier.html,
 * sección a sección. Los textos viven en src/data/jefe/vikar-eller-fast.js.
 *
 * Acabado: el hero lleva el CTA principal de la página («Send oss en e-post»,
 * el mismo del bloque de contacto, sin texto nuevo) y la serie de cuatro
 * bloques texto + imagen se rompe: Kostnad va en espejo (tema-speil) y
 * Oppfølging con la foto como banda ancha encima (tema-band).
 *
 * Kontinuitet y Kostnad (escritorio): la cifra manda. Panel a sangre con la
 * cifra gigante (.tall-panel, estilos al final de jefe.css): claro en
 * Kontinuitet, navy en Kostnad, en lados opuestos para que no se junten dos
 * bloques oscuros. En móvil no cambia nada.
 */

const HERO_KNAPP = KONTAKT.knapper[0]

const hakeStil = { flex: 'none', marginTop: 3 }
const kortBg = { background: 'var(--kort)' }

export default function VikarEllerFastPage() {
  return (
    <JefeLayout scope="p-sub p-vik" aktiv="/vikar-eller-fast-sykepleier">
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
        <img className="foto" src={HERO.bilde.src} srcSet={HERO.bilde.srcSet} sizes="100vw" alt="" style={{ objectPosition: HERO.bilde.objectPosition }} />
      </div>
      <div className="wrap">
        <h1>
          {HERO.tittel}
          {' '}
          <span>{HERO.tittelUthevet}</span>
        </h1>
        <p className="ingress"><EnSetning tekst={HERO.ingress} vis={1} /></p>
        <div className="knapper">
          <a className="knapp knapp-oransje" href={HERO_KNAPP.href}>{HERO_KNAPP.label}</a>
        </div>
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
  const v = useVariant('tabell', TABELL) // TEMPORAL
  if (v) return <SammenligningVariant v={v} data={SAMMENLIGNING} />
  return (
    <section className="full sammenligning" data-track-view="sammenligning">
      <div className="wrap">
        <div className="sml-intro">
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

/**
 * La cifra del .faktum en trozos (antes / cifra / después). El texto que se
 * lee es el mismo que f.tall; en escritorio el panel (.tall-panel) agranda
 * solo la cifra, en móvil los trozos van seguidos como siempre.
 */
function Tall({ deler: [for_, tall, etter] }) {
  return (
    <b>
      {for_ ? <span className="tall-for">{for_} </span> : null}
      <span className="tall-stor">{tall}</span>
      {etter ? <span className="tall-etter"> {etter}</span> : null}
    </b>
  )
}

function Kontinuitet() {
  const f = KONTINUITET.faktum
  return (
    <section className="tema tall-panel tall-panel-lys">
      <div className="wrap">
        <div className="tema-tekst">
          <h2>{KONTINUITET.tittel}</h2>
          <LesMer>
            {KONTINUITET.avsnitt.map((a) => <p key={a}>{a}</p>)}
          </LesMer>
        </div>
        <div className="tema-side">
          <div className="faktum">
            <Tall deler={f.deler} />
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
    <section className="tema tema-speil tall-panel" id={KOSTNAD.id} style={kortBg}>
      <div className="wrap">
        <div className="tema-tekst">
          <h2>{KOSTNAD.tittel}</h2>
          <LesMer>
            {KOSTNAD.avsnitt.map((a) => <p key={a}>{a}</p>)}
            <p><strong>{KOSTNAD.uthevet}</strong></p>
          </LesMer>
        </div>
        <div className="tema-side">
          <div className="faktum faktum-hvit">
            <Tall deler={f.deler} />
            {f.tekst}
            <small>{f.kilde}</small>
          </div>
        </div>
      </div>
    </section>
  )
}

function Distrikt() {
  const v = useVariant('distrikt', DISTRIKT_V) // TEMPORAL
  if (v) return <DistriktVariant v={v} data={DISTRIKT} />
  return (
    <section className="tema">
      <div className="wrap">
        <div className="tema-tekst">
          <h2>{DISTRIKT.tittel}</h2>
          <LesMer>
            {DISTRIKT.avsnitt.map((a) => <p key={a}>{a}</p>)}
          </LesMer>
          <div className="eksempler">
            {DISTRIKT.kommuner.map((k) => <span key={k}>{k}</span>)}
          </div>
          <Lenkepil href={DISTRIKT.lenke.href}>{DISTRIKT.lenke.label}</Lenkepil>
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
    <section className="tema tema-band" id={OPPFOLGING.id} style={kortBg}>
      <div className="wrap">
        <div className="tema-tekst">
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
            srcSet={OPPFOLGING.bilde.srcSet}
            sizes={OPPFOLGING.bilde.sizes}
            style={{ objectPosition: OPPFOLGING.bilde.objectPosition }}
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
