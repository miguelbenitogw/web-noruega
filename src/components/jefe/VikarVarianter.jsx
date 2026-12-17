/**
 * TEMPORAL — SOLO VISTA PREVIA. Borrar cuando se elija una opción.
 *
 * Variantes de escritorio de /vikar-eller-fast-sykepleier, seleccionables
 * por la URL:
 *   ?tabell=a   interruptor vikar / fast que transforma la lista fila a fila
 *   ?tabell=b   revelado fila a fila al hacer scroll, con barra que se llena
 *   ?tabell=c   línea del tiempo con deslizador (før første vakt → over tid)
 *   ?distrikt=1|2  «En sykepleier som bor i kommunen» con fotos nuevas
 * Sin parámetro, o en móvil (< 768 px), la página sale exactamente como hoy.
 * Todo el texto de las filas está siempre en el DOM; con
 * prefers-reduced-motion no hay animaciones ni avance automático.
 * Estilos: src/styles/jefe-vikar-varianter.css; hook: src/hooks/useVariant.js
 * (ambos también temporales).
 */
import { useEffect, useId, useRef, useState } from 'react'
import { Hake, Strek, Lenkepil } from './Ikoner'
import '../../styles/jefe-vikar-varianter.css'

const roligBevegelse = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Llama a `fn` una vez cuando `ref` entra en pantalla (fracción `terskel`). */
function useForsteGangSynlig(ref, fn, terskel = 0.35) {
  const fnRef = useRef(fn)
  useEffect(() => { fnRef.current = fn })
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        io.disconnect()
        fnRef.current()
      }
    }, { threshold: terskel })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, terskel])
}

/* ------------------------------------------------------------------ */
/* Comparación                                                          */
/* ------------------------------------------------------------------ */

export function SammenligningVariant({ v, data }) {
  return (
    <section className={`full sammenligning vv-sml vv-sml-${v}`}>
      <div className="wrap">
        {v === 'a' ? <Bryter data={data} /> : null}
        {v === 'b' ? <Rulle data={data} /> : null}
        {v === 'c' ? <Tidslinje data={data} /> : null}
      </div>
    </section>
  )
}

/**
 * a · Interruptor grande. La misma lista muestra el lado elegido; al pasar a
 * «fast» las filas se encienden en navy una tras otra. Al entrar en pantalla
 * arranca en vikar y cambia solo a fast una vez (si no hay reduced-motion).
 */
function Bryter({ data }) {
  const [side, setSide] = useState(() => (roligBevegelse() ? 'gw' : 'vikar'))
  const rorte = useRef(false)
  const ref = useRef(null)
  const listeId = useId()
  useForsteGangSynlig(ref, () => {
    if (roligBevegelse()) return
    window.setTimeout(() => { if (!rorte.current) setSide('gw') }, 1100)
  }, 0.3)
  const velg = (s) => { rorte.current = true; setSide(s) }
  return (
    <div className={`vv-bryter er-${side}`} ref={ref}>
      <div className="sml-intro"><h2>{data.tittel}</h2></div>
      <div className="vv-bryter-knapper" role="group" aria-label={data.tittel} aria-controls={listeId}>
        <button type="button" aria-pressed={side === 'vikar'} onClick={() => velg('vikar')}>{data.kolVikar}</button>
        <button type="button" aria-pressed={side === 'gw'} onClick={() => velg('gw')}>{data.kolGw}</button>
        <span className="vv-bryter-glid" aria-hidden="true" />
      </div>
      <ul className="vv-bryter-liste" id={listeId}>
        {data.rader.map((r, i) => (
          <li key={r.omrade} style={{ '--i': i }}>
            <span className="vv-omrade">{r.omrade}</span>
            <span className="vv-lag">
              <span className="vikar" aria-hidden={side !== 'vikar'}>
                <Strek stroke="currentColor" />
                <span><span className="sr-only">{data.etikettVikar}: </span>{r.vikar}</span>
              </span>
              <span className="gw" aria-hidden={side !== 'gw'}>
                <Hake stroke="currentColor" />
                <span><span className="sr-only">{data.etikettGw}: </span>{r.gw}</span>
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * b · Revelado con el scroll. Cada fila enseña primero el vikar; al llegar a
 * la zona de lectura se apaga y aparece el fijo debajo. A la izquierda, fija,
 * una barra de 11 tramos se llena a favor del fijo.
 */
function Rulle({ data }) {
  const n = data.rader.length
  const [vist, setVist] = useState(() => (roligBevegelse() ? new Set(data.rader.map((_, i) => i)) : new Set()))
  const liste = useRef(null)
  useEffect(() => {
    if (roligBevegelse() || !liste.current) return undefined
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.isIntersecting) {
          const i = Number(e.target.dataset.i)
          setVist((s) => (s.has(i) ? s : new Set(s).add(i)))
          io.unobserve(e.target)
        }
      })
    }, { rootMargin: '0px 0px -40% 0px' })
    liste.current.querySelectorAll('li').forEach((li) => io.observe(li))
    return () => io.disconnect()
  }, [])
  const antall = vist.size
  return (
    <div className="vv-rulle">
      <aside className="vv-rulle-side">
        <h2>{data.tittel}</h2>
        <div className="vv-rulle-tegn">
          <p className="vikar"><Strek stroke="currentColor" />{data.kolVikar}</p>
          <p className="gw"><Hake stroke="currentColor" />{data.kolGw}</p>
        </div>
        <div
          className="vv-rulle-maal"
          role="progressbar"
          aria-label={data.kolGw}
          aria-valuemin={0}
          aria-valuemax={n}
          aria-valuenow={antall}
          aria-valuetext={`${antall} av ${n}`}
        >
          <div className="vv-rulle-spor" aria-hidden="true">
            {data.rader.map((r, i) => <span key={r.omrade} className={vist.has(i) ? 'fylt' : ''} />)}
          </div>
          <b aria-hidden="true">{antall} av {n}</b>
        </div>
      </aside>
      <ol className="vv-rulle-liste" ref={liste}>
        {data.rader.map((r, i) => (
          <li key={r.omrade} data-i={i} className={vist.has(i) ? 'vist' : ''}>
            <span className="vv-omrade">{r.omrade}</span>
            <p className="vikar"><span className="sr-only">{data.etikettVikar}: </span>{r.vikar}</p>
            <p className="gw"><span className="sr-only">{data.etikettGw}: </span>{r.gw}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

/**
 * c · Línea del tiempo. Tres momentos con palabras que ya están en la
 * página («før første vakt», «de første månedene», «over tid») y las filas
 * repartidas entre ellos. El deslizador (o los tres botones) cambia el
 * momento; avanza solo una vez al entrar en pantalla.
 */
const STEG = [
  { navn: 'Før første vakt', rader: ['Ansettelse', 'Språk', 'Oppfølging'] },
  { navn: 'De første månedene', rader: ['Pasientene', 'Arbeidsmiljø', 'Bosted', 'Hvis det ikke fungerer'] },
  { navn: 'Over tid', rader: ['Pasientsikkerhet', 'Kompetanse', 'Turnusplanlegging', 'Kostnad over tid'] },
]

function Tidslinje({ data }) {
  const [steg, setSteg] = useState(0)
  const rorte = useRef(false)
  const ref = useRef(null)
  const id = useId()
  const finn = (o) => data.rader.find((r) => r.omrade === o)
  useForsteGangSynlig(ref, () => {
    if (roligBevegelse()) return
    let s = 0
    const tikk = () => {
      if (rorte.current || s >= STEG.length - 1) return
      s += 1
      setSteg(s)
      window.setTimeout(tikk, 3600)
    }
    window.setTimeout(tikk, 3200)
  }, 0.3)
  const velg = (s) => { rorte.current = true; setSteg(s) }
  return (
    <div className="vv-tid" ref={ref} style={{ '--steg': steg }}>
      <div className="sml-intro"><h2>{data.tittel}</h2></div>
      <div className="vv-tid-styring">
        <input
          type="range"
          min={0}
          max={STEG.length - 1}
          step={1}
          value={steg}
          onChange={(e) => velg(Number(e.target.value))}
          aria-label={data.tittel}
          aria-valuetext={STEG[steg].navn}
          aria-controls={id}
        />
        <div className="vv-tid-spor" aria-hidden="true"><span /></div>
        <ol className="vv-tid-punkter">
          {STEG.map((s, i) => (
            <li key={s.navn} className={i <= steg ? 'naadd' : ''}>
              <button type="button" aria-pressed={i === steg} onClick={() => velg(i)}>{s.navn}</button>
            </li>
          ))}
        </ol>
      </div>
      <div className="vv-tid-baner" id={id}>
        <div className="vv-tid-hode vikar">{data.kolVikar}</div>
        <div className="vv-tid-hode gw">{data.kolGw}</div>
        <div className="vv-tid-stabel">
          {STEG.map((s, i) => (
            <div key={s.navn} className={`vv-tid-steg ${i === steg ? 'aktiv' : ''}`} aria-hidden={i !== steg}>
              {s.rader.map(finn).map((r) => (
                <div className="vv-tid-rad" key={r.omrade}>
                  <div className="vikar">
                    <span className="vv-omrade">{r.omrade}</span>
                    <p><span className="sr-only">{data.etikettVikar}: </span>{r.vikar}</p>
                  </div>
                  <div className="gw">
                    <span className="vv-omrade">{r.omrade}</span>
                    <p><span className="sr-only">{data.etikettGw}: </span>{r.gw}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Distrito                                                             */
/* ------------------------------------------------------------------ */

const M = '/assets/media/'
const FOTO = {
  flagg: { src: `${M}gwk-no-sykehjem-flagg-1080.webp`, srcSet: `${M}gwk-no-sykehjem-flagg-640.webp 640w, ${M}gwk-no-sykehjem-flagg-1080.webp 1080w`, width: 1080, height: 1440, alt: 'To sykepleiere fra Global Working på et sykehjem i Norge, med det norske flagget', pos: '50% 45%' },
  sno: { src: `${M}gwk-no-sno-uniform-1080.webp`, srcSet: `${M}gwk-no-sno-uniform-640.webp 640w, ${M}gwk-no-sno-uniform-1080.webp 1080w`, width: 1080, height: 1350, alt: 'Sykepleier i uniform ute i snøen', pos: '40% 50%' },
  par: { src: `${M}gwk-no-fjord-par-640.webp`, srcSet: `${M}gwk-no-fjord-par-640.webp 640w`, width: 640, height: 480, alt: 'To sykepleiere på tur ved en fjord', pos: '75% 60%' },
  utsikt: { src: `${M}gwk-no-utsikt-1080.webp`, srcSet: `${M}gwk-no-utsikt-640.webp 640w, ${M}gwk-no-utsikt-1080.webp 1080w`, width: 1080, height: 810, alt: 'Sykepleier på et utsiktspunkt over en bygd', pos: '60% 50%' },
  fjell: { src: `${M}gwk-no-vinter-fjell-1080.webp`, srcSet: `${M}gwk-no-vinter-fjell-640.webp 640w, ${M}gwk-no-vinter-fjell-1080.webp 1080w`, width: 1080, height: 810, alt: 'Sykepleier på tur i vinterfjellet', pos: '40% 40%' },
}

function Foto({ f, className, sizes }) {
  return (
    <img className={`foto ${className || ''}`.trim()} src={f.src} srcSet={f.srcSet} sizes={sizes} width={f.width} height={f.height} alt={f.alt} loading="lazy" style={{ objectPosition: f.pos }} />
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
        {v === '1' ? (
          <div className="vv-dist-par">
            <Foto f={FOTO.flagg} className="a" sizes="330px" />
            <Foto f={FOTO.sno} className="b" sizes="250px" />
          </div>
        ) : (
          <div className="vv-dist-mosaikk">
            <Foto f={FOTO.flagg} className="a" sizes="280px" />
            <Foto f={FOTO.par} className="b" sizes="240px" />
            <Foto f={FOTO.utsikt} className="c" sizes="240px" />
            <Foto f={FOTO.fjell} className="d" sizes="240px" />
          </div>
        )}
      </div>
    </section>
  )
}
