/**
 * TEMPORAL — SOLO VISTA PREVIA. Borrar cuando se elija una opción.
 *
 * Variantes de escritorio de /vikar-eller-fast-sykepleier, seleccionables
 * por la URL:
 *   ?tabell=1|2|3    comparación vikar / fast
 *   ?kostnad=1|2     sección del coste (cifra protagonista)
 *   ?distrikt=1|2    «En sykepleier som bor i kommunen» (fotos con personas)
 * Sin parámetro, o en móvil (< 768 px), la página sale exactamente como hoy.
 * Estilos: src/styles/jefe-vikar-varianter.css; hook: src/hooks/useVariant.js
 * (ambos también temporales).
 */
import { Lenkepil } from './Ikoner'
import '../../styles/jefe-vikar-varianter.css'

/**
 * Parte el texto de la columna fija en titular + resto, por su propio corte
 * natural (« – » o «, med »). Sin texto nuevo: solo se pone en mayúscula la
 * primera letra del resto.
 */
function del(t) {
  const m = t.match(/^(.+?)(?: – |, )(.+)$/)
  if (!m) return { h: t, rest: '' }
  return { h: m[1], rest: m[2].charAt(0).toUpperCase() + m[2].slice(1) }
}

/* ------------------------------------------------------------------ */
/* Comparación                                                          */
/* ------------------------------------------------------------------ */

export function SammenligningVariant({ v, data }) {
  const rader = data.rader.map((r) => ({ ...r, deler: del(r.gw) }))
  return (
    <section className={`full sammenligning vv-sml vv-sml-${v}`}>
      <div className="wrap">
        <div className="sml-intro">
          <h2>{data.tittel}</h2>
        </div>
        {v === 1 ? <Kort data={data} rader={rader} /> : null}
        {v === 2 ? <Dommer data={data} rader={rader} /> : null}
        {v === 3 ? <Speil data={data} rader={rader} /> : null}
      </div>
    </section>
  )
}

/** 1 · Dos tarjetas enfrentadas: la de Global Working navy, más alta y al frente. */
function Kort({ data, rader }) {
  return (
    <div className="vv-duell" role="table" aria-label={data.tittel}>
      <div className="vv-duell-bg vikar" aria-hidden="true" />
      <div className="vv-duell-bg gw" aria-hidden="true" />
      <div className="vv-duell-hode vikar" role="columnheader">{data.kolVikar}</div>
      <div className="vv-duell-hode gw" role="columnheader">{data.kolGw}</div>
      {rader.map((r, i) => (
        <div className="vv-duell-rad" role="row" key={r.omrade}>
          <div className="vikar" role="cell" style={{ gridRow: i + 2 }}>
            <span className="vv-omrade">{r.omrade}</span>
            <p>{r.vikar}</p>
          </div>
          <div className="gw" role="cell" style={{ gridRow: i + 2 }}>
            <span className="vv-omrade">{r.omrade}</span>
            <p>{r.gw}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/** 2 · Veredicto por fila: titular corto en negrita + detalle, y el vikar debajo, apagado. */
function Dommer({ data, rader }) {
  return (
    <ol className="vv-dom">
      {rader.map((r) => (
        <li key={r.omrade}>
          <span className="vv-omrade">{r.omrade}</span>
          <h3>{r.deler.h}</h3>
          {r.deler.rest ? <p className="vv-gw">{r.deler.rest}</p> : null}
          <p className="vv-vikar">
            <span>{data.etikettVikar}:</span> {r.vikar}
          </p>
        </li>
      ))}
    </ol>
  )
}

/** 3 · Espejo: el criterio en el eje central, el vikar a la izquierda apagado y el fijo a la derecha en banda navy. */
function Speil({ data, rader }) {
  return (
    <div className="vv-speil">
      <div className="vv-speil-hode">
        <div className="vikar">
          <b>{data.kolVikar}</b>
        </div>
        <div className="akse" aria-hidden="true" />
        <div className="gw">
          <b>{data.kolGw}</b>
        </div>
      </div>
      <dl>
        {rader.map((r) => (
          <div className="vv-speil-rad" key={r.omrade}>
            <dd className="vikar">{r.vikar}</dd>
            <dt><span>{r.omrade}</span></dt>
            <dd className="gw">
              <b>{r.deler.h}</b>
              {r.deler.rest ? <span>{r.deler.rest}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Coste                                                                */
/* ------------------------------------------------------------------ */

/** «121 000 kroner» → { tall: '121 000', enhet: 'kroner' } */
function delTall(s) {
  const m = s.match(/^([\d\s ]+)\s(.+)$/)
  return m ? { tall: m[1].trim(), enhet: m[2] } : { tall: s, enhet: '' }
}

export function KostnadVariant({ v, data }) {
  const f = data.faktum
  const { tall, enhet } = delTall(f.tall)
  // «181 000» no se parte en dos líneas
  const faktumTekst = f.tekst.replace(/(\d) (\d)/g, '$1\u00a0$2')
  const tekst = (
    <>
      {data.avsnitt.map((a) => <p key={a}>{a}</p>)}
      <p><strong>{data.uthevet}</strong></p>
    </>
  )
  if (v === 1) {
    return (
      <section className="vv-kost vv-kost-1" id={data.id}>
        <div className="wrap">
          <figure className="vv-kost-tall">
            <b>{tall}<span> {enhet}</span></b>
            <figcaption>
              {faktumTekst}
              <small>{f.kilde}</small>
            </figcaption>
          </figure>
          <div className="vv-kost-tekst">
            <h2>{data.tittel}</h2>
            <div>{tekst}</div>
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className="vv-kost vv-kost-2" id={data.id}>
      <div className="vv-kost-panel">
        <figure className="vv-kost-tall">
          <b>{tall}<span>{enhet}</span></b>
          <figcaption>
            {faktumTekst}
            <small>{f.kilde}</small>
          </figcaption>
        </figure>
      </div>
      <div className="vv-kost-tekst">
        <h2>{data.tittel}</h2>
        {tekst}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Distrito                                                             */
/* ------------------------------------------------------------------ */

const M = '/assets/media/'
const FOTO = {
  nordlys: { src: `${M}gwk-syk-nordlys-675.webp`, width: 675, height: 900, alt: 'Sykepleiere fra Global Working under nordlyset', pos: '50% 62%' },
  trehus: { src: `${M}gwk-syk-trehus-fjord-420.webp`, width: 420, height: 560, alt: 'Sykepleier fra Global Working foran tradisjonelle trehus og en fjord', pos: '50% 55%' },
  fjelltur: { src: `${M}gwk-syk-fjelltur-fjord-525.webp`, width: 525, height: 700, alt: 'Sykepleier på fjelltur over en fjord', pos: '50% 70%' },
}

function Foto({ f, className }) {
  return (
    <img className={`foto ${className || ''}`.trim()} src={f.src} width={f.width} height={f.height} alt={f.alt} loading="lazy" style={{ objectPosition: f.pos }} />
  )
}

export function DistriktVariant({ v, data }) {
  return (
    <section className={`tema vv-dist vv-dist-${v}`}>
      <div className="wrap">
        <div className="tema-tekst">
          <h2>{data.tittel}</h2>
          {data.avsnitt.map((a) => <p key={a}>{a}</p>)}
          <ul className="vv-kommuner">
            {data.kommuner.map((k) => <li key={k}>{k}</li>)}
          </ul>
          <Lenkepil href={data.lenke.href}>{data.lenke.label}</Lenkepil>
        </div>
        {v === 1 ? (
          <div className="vv-dist-bilde">
            <Foto f={FOTO.nordlys} />
          </div>
        ) : (
          <div className="vv-dist-mosaikk">
            <Foto f={FOTO.nordlys} className="a" />
            <Foto f={FOTO.trehus} className="b" />
            <Foto f={FOTO.fjelltur} className="c" />
          </div>
        )}
      </div>
    </section>
  )
}

