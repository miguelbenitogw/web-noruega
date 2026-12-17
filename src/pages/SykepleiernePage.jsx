import JefeLayout from '../components/jefe/JefeLayout'
import { Tekst } from '../components/jefe/Tekst'
import { Fold, LesMer } from '../components/jefe/Mobil'
import { useState } from 'react'
import VideoLightbox from '../components/jefe/VideoLightbox'
import StilleKlipp from '../components/jefe/StilleKlipp'
import RammeHero from '../components/jefe/RammeHero'
import { KLIPP } from '../data/jefe/videoklipp'
import '../styles/jefe-sykepleierne.css'
import '../styles/movil-v4-sider.css'
import {
  HERO, TALL, HVORFOR, VEIEN, SPRAK, KONTAKT_SYK, NORSK_KLIPP, LAERER_POSTER,
} from '../data/jefe/sykepleierne'

/**
 * /sykepleierne en cinco bloques:
 *   1. Hero con las cuatro cifras en una fila al pie (RammeHero, el mismo que
 *      la portada).
 *   2. «De kommer for å bli» (#hvorfor): el mosaico.
 *   3. «Slik forbereder vi sykepleierne» (#veien): los 7 pasos seguidos, de
 *      Utvelgelse a Oppstart og oppfølging, en una sola lista.
 *   4. «Hva betyr B1+/B2 i praksis?» (#b1): bloque propio justo debajo, con
 *      fondo blanco: barra A1–C2, listas, vídeo y fuentes.
 *   5. Un solo cierre: el bloque «Kontakt» común con la variante KONTAKT_SYK
 *      (contacto + Talentportalen).
 * Los textos viven en src/data/jefe/sykepleierne.js; los estilos propios, en
 * src/styles/jefe-sykepleierne.css (ámbito .p-syk).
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

// TEMPORAL — propuestas para el clip «Hvordan er norsken?» (KLIPP.hvordanErNorsken),
// solo con ?norsk=1|2|3 en la URL (sin parámetro, la página queda como está):
//   1 = el clip en el marco del hero, 2 = banda «Hør dem selv» tras el hero,
//   3 = la pareja profesora + enfermero, del mismo tamaño, en #b1.
// Al elegir una: dejarla fija, borrar este lector y las otras dos ramas.
const norskForslag = () => {
  if (typeof window === 'undefined') return 0
  const n = Number(new URLSearchParams(window.location.search).get('norsk'))
  return [1, 2, 3].includes(n) ? n : 0
}

export default function SykepleiernePage() {
  const [norsk] = useState(norskForslag)
  return (
    <JefeLayout scope={`p-sub p-b2 p-syk${norsk ? ` norsk-${norsk}` : ''}`} aktiv="/sykepleierne" kontakt={KONTAKT_SYK}>
      <Hero norsk={norsk} />
      {norsk === 2 ? <HorSelv /> : null}
      <Hvorfor />
      <Veien />
      <Sprak norsk={norsk} />
    </JefeLayout>
  )
}

// TEMPORAL (?norsk=2): banda propia con el clip grande en vertical y la cita.
function HorSelv() {
  const d = NORSK_KLIPP.seksjon
  return (
    <section className="hor-selv" id={d.id} aria-labelledby="hor-selv-tittel">
      <div className="wrap hs-grid">
        <StilleKlipp fil={KLIPP.hvordanErNorsken} className="hs-klipp" />
        <div className="hs-tekst">
          <p className="kicker">{d.kicker}</p>
          <h2 id="hor-selv-tittel">{d.tittel}</h2>
          <p className="hs-ingress">{d.ingress}</p>
          <blockquote className="hs-sitat">
            <p>{`«${d.sitat}»`}</p>
            <footer>{d.sitatFra}</footer>
          </blockquote>
          <p className="hs-lenke">
            {d.lenkeFor}
            {' '}
            <a href={d.lenke.href}>{d.lenke.tekst}</a>
          </p>
        </div>
      </div>
    </section>
  )
}

function Hero({ norsk }) {
  return (
    <RammeHero
      bakgrunn={HERO.bilde}
      tittel={HERO.tittel}
      tittelUthevet={HERO.tittelUthevet}
      ingress={HERO.ingress}
      ingressUthevet={HERO.ingressUthevet}
      knapper={HERO.knapper.map((k) => (
        <a key={k.href} className={`knapp ${k.klasse}`} href={k.href}>{k.label}</a>
      ))}
      foto={HERO.foto}
      merke={norsk === 1 ? NORSK_KLIPP.hero : HERO.merke}
      klipp={norsk === 1 ? KLIPP.hvordanErNorsken : undefined}
      tall={TALL}
      skjerm
    />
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

function Steg({ s, nr }) {
  return (
    <li>
      <div className="sb">
        <Foto b={s.bilde} />
        <span className="nr">{nr}</span>
      </div>
      <div className="st">
        {s.merkelapp && <span className="merkelapp">{s.merkelapp}</span>}
        <h3>{s.tittel}</h3>
        <p><Tekst deler={s.tekst} /></p>
        {s.klipp ? (
          <VideoLightbox variant="kompakt" fil={s.klipp} tittel={s.klipp.tittel} etikett="Se klipp" tekst={s.klipp.tekst} />
        ) : null}
      </div>
    </li>
  )
}

// Los 7 pasos en una sola lista: el proceso se lee de corrido. El nivel de
// noruego va después, como bloque propio (Sprak).
function Veien() {
  return (
    <section className="vei" id={VEIEN.id}>
      <div className="wrap stack">
        <Hode d={VEIEN} />
        <ol className="stegrute">
          {VEIEN.steg.map((s, i) => <Steg key={s.tittel} s={s} nr={i + 1} />)}
        </ol>
      </div>
    </section>
  )
}

/**
 * Nivel de noruego, sección propia debajo de «Slik forbereder vi» (#b1, ancla
 * del botón del hero y de las noticias): escala A1–C2 como barra fina
 * (horizontal en escritorio; en móvil, una fila de dos líneas por nivel), dos
 * listas cortas, el vídeo (VideoLightbox: miniatura que abre un modal) y las
 * fuentes en pequeño.
 */
function Sprak({ norsk }) {
  const v = SPRAK.video
  const par = NORSK_KLIPP.par
  return (
    <section className="sprak" id={SPRAK.id}>
      <div className="wrap sprak-panel">
        <div className="sp-hode">
          <h2>{SPRAK.tittel}</h2>
          <p><Tekst deler={SPRAK.ingress} /></p>
        </div>
        {/* TEMPORAL (?norsk=3): los dos vídeos del mismo tamaño, lado a lado. */}
        {norsk === 3 ? (
          <div className="sp-par" role="group" aria-labelledby="sp-par-tittel">
            <h3 id="sp-par-tittel">{par.tittel}</h3>
            <p className="sp-par-ingress">{par.ingress}</p>
            <div className="sp-par-rad">
              <VideoLightbox className="vl-stor" id={v.id} tittel={v.title} bilde={LAERER_POSTER} etikett={par.laerer.etikett} tekst={par.laerer.tekst} />
              <StilleKlipp fil={KLIPP.hvordanErNorsken} className="sk-par">
                <span className="vl-etikett">{par.sykepleier.etikett}</span>
                <span className="vl-tittel">{par.sykepleier.tekst}</span>
              </StilleKlipp>
            </div>
          </div>
        ) : null}
        <ol className="skala-bar" aria-label={SPRAK.skalaLabel}>
          {SPRAK.skala.map((n) => (
            <li key={n.nivaa} className={n.her ? 'her' : undefined}>
              <b>{n.nivaa}</b>
              <span className="beskr">{n.tekst}</span>
              <span className="timer">{n.timer}</span>
            </li>
          ))}
        </ol>
        <div className="sp-lister">
          <div className="sp-liste">
            <Fold tittel={SPRAK.klarer.tittel}>
              <ul>{SPRAK.klarer.punkter.map((p) => <li key={p}>{p}</li>)}</ul>
            </Fold>
          </div>
          <div className="sp-liste sp-liste-tid">
            <Fold tittel={SPRAK.tarTid.tittel}>
              <ul>{SPRAK.tarTid.punkter.map((p) => <li key={p}>{p}</li>)}</ul>
            </Fold>
          </div>
        </div>
        {norsk === 3 ? null : (
          <div className="sp-video">
            {/* TEMPORAL: con ?norsk=1|2, póster local (sin pedir nada a i.ytimg.com). */}
            <VideoLightbox id={v.id} tittel={v.title} etikett={v.etikett} tekst={v.tekst} bilde={norsk ? LAERER_POSTER : undefined} />
            {/* TEMPORAL: con ?norsk=1|2 el clip sale de aquí (va en el hero o en su banda). */}
            {norsk ? null : <VideoLightbox variant="kompakt" fil={KLIPP.hvordanErNorsken} tittel={KLIPP.hvordanErNorsken.tittel} etikett="Se klipp" tekst={KLIPP.hvordanErNorsken.tekst} />}
          </div>
        )}
        {/* En móvil, la nota y las fuentes se pliegan tras «Mer om språknivået»;
            en escritorio LesMer devuelve los dos párrafos tal cual. */}
        <LesMer etikett={SPRAK.lesMer}>
          <p className="sp-merknad">{SPRAK.merknad}</p>
          <p className="sp-kilde"><Tekst deler={SPRAK.kilde} /></p>
        </LesMer>
      </div>
    </section>
  )
}
