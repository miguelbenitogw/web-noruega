import '../styles/jefe-nyheter.css'
import { useEffect, useState } from 'react'
import JefeLayout from '../components/jefe/JefeLayout'
import MedieKort from '../components/jefe/MedieKort'
import { EnSetning, VisAlle, setningerFra } from '../components/jefe/Mobil'
import { useNewsCollection } from '../hooks/useNews'
import {
  HERO, FILTER, MEDIE, KORT, UTDRAG, TITTEL, MINIATYR, MINIATYR_RESERVE, MINIATYR_COVER,
} from '../data/jefe/nyheter'
import { MEDIA } from '../data/jefe/forside'

/**
 * /nyheter: design/jefe/artikler.html. Las tarjetas salen de los .md
 * (useNewsCollection, ya ordenados); los textos fijos, de src/data/jefe/nyheter.js.
 *
 * Artículos y prensa en una sola página: el filtro «I media» (la etiqueta que
 * ya llevan los .md de prensa) muestra esos artículos y, debajo, las piezas de
 * los medios (MEDIA de la portada). En «Alle» se ve todo. /nyheter#media abre
 * la página con ese filtro puesto; elegir otro filtro quita el ancla.
 */

const erMedieAnker = () => window.location.hash === `#${MEDIE.anker}`

// Las imágenes og (1200×630, 100-175 KB) tienen una variante webp de 480 px
// (public/assets/media/og-*-480.webp) para la miniatura de 92 px del móvil.
// Va en un <source media> para que el escritorio siga pidiendo la de siempre.
const OG_JPG = /^\/assets\/media\/(og-[\w-]+)\.jpg$/

const miniatyr = (artikkel) => {
  if (MINIATYR[artikkel.slug]) return MINIATYR[artikkel.slug]
  if (artikkel.coverImage && artikkel.coverImage.startsWith('/')) {
    const og = artikkel.coverImage.match(OG_JPG)
    return { src: artikkel.coverImage, mobil: og ? `/assets/media/${og[1]}-480.webp` : undefined, ...MINIATYR_COVER }
  }
  return MINIATYR_RESERVE
}

export default function NyheterPage() {
  const { articles } = useNewsCollection()
  const [valgt, setValgt] = useState(() => (
    typeof window !== 'undefined' && erMedieAnker() ? MEDIE.filter : FILTER.alle
  ))

  // Un clic en «I media» del menú estando ya en /nyheter solo cambia el hash.
  useEffect(() => {
    const onHash = () => { if (erMedieAnker()) setValgt(MEDIE.filter) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // En móvil la fila de filtros se desplaza en horizontal: al llegar con
  // #media, «I media» quedaría fuera de la vista aunque esté marcado.
  useEffect(() => {
    const rad = document.querySelector('.p-art .filtre')
    const knapp = rad?.querySelector('.filter.aktiv')
    if (!rad || !knapp || rad.scrollWidth <= rad.clientWidth) return
    const venstre = knapp.offsetLeft - rad.offsetLeft
    if (venstre < rad.scrollLeft || venstre + knapp.offsetWidth > rad.scrollLeft + rad.clientWidth) {
      rad.scrollLeft = venstre - 20
    }
  }, [valgt])

  const velg = (kat) => {
    setValgt(kat)
    const { pathname, search } = window.location
    const hash = kat === MEDIE.filter ? `#${MEDIE.anker}` : ''
    window.history.replaceState(window.history.state, '', `${pathname}${search}${hash}`)
  }

  const ekstra = articles
    .map((a) => a.tag)
    .filter((tag, i, liste) => tag && tag !== MEDIE.filter && !FILTER.kategorier.includes(tag) && liste.indexOf(tag) === i)
  // «I media» siempre está (hay prensa aunque no haya ningún .md con esa etiqueta).
  const kategorier = [FILTER.alle, ...FILTER.kategorier, MEDIE.filter, ...ekstra]
  const visMedia = valgt === FILTER.alle || valgt === MEDIE.filter
  const ingenArtikler = !articles.some((a) => valgt === FILTER.alle || a.tag === valgt)

  return (
    <JefeLayout scope="p-sub p-b2 p-art" aktiv="/nyheter">
      <section className="sidehero hero-skjerm">
        <div className="bg">
          <img
            className="foto"
            src={HERO.bilde.src}
            width={HERO.bilde.width}
            height={HERO.bilde.height}
            alt=""
            style={{ objectPosition: HERO.bilde.objectPosition }}
          />
        </div>
        <div className="wrap">
          <h1>
            {HERO.tittel}
            {' '}
            <span>{HERO.tittelUthevet}</span>
          </h1>
          <p className="ingress"><EnSetning tekst={HERO.ingress} skrivebord={1} /></p>
        </div>
      </section>

      <section>
        <div className="wrap stack" id="media">
          <div className="filtre" role="group" aria-label={FILTER.label}>
            {kategorier.map((kat) => (
              <button
                key={kat}
                type="button"
                className={valgt === kat ? 'filter aktiv' : 'filter'}
                data-kat={kat}
                aria-pressed={valgt === kat}
                onClick={() => velg(kat)}
                data-track="news_filter"
                data-track-when="open"
                data-track-filter={kat}
              >
                {kat}
              </button>
            ))}
          </div>
          <VisAlle className="art-rutenett" hidden={ingenArtikler} vis={KORT.mobilAntall} antall={articles.length} aktiv={valgt === FILTER.alle}>
            {articles.map((a, i) => {
              const stor = i < KORT.antallStore
              const bilde = miniatyr(a)
              return (
                <a
                  key={a.slug}
                  className={stor ? 'art-kort stor' : 'art-kort'}
                  href={`/nyheter/${a.slug}`}
                  data-kat={a.tag}
                  hidden={!(valgt === FILTER.alle || a.tag === valgt)}
                >
                  <div className="art-bilde">
                    {/* En móvil solo la primera tarjeta va a todo el ancho; las demás son miniaturas de 92 px. */}
                    {bilde.mobil && i > 0 ? (
                      <picture>
                        <source media="(max-width: 767px)" srcSet={bilde.mobil} type="image/webp" />
                        <img className="foto" src={bilde.src} sizes={stor ? '(max-width: 980px) 100vw, 560px' : '(max-width: 980px) 100vw, 370px'} width={bilde.width} height={bilde.height} loading="lazy" alt="" style={bilde.pos ? { objectPosition: bilde.pos } : undefined} />
                      </picture>
                    ) : (
                      <img className="foto" src={bilde.src} srcSet={bilde.srcSet} sizes={stor ? '(max-width: 980px) 100vw, 560px' : '(max-width: 980px) 100vw, 370px'} width={bilde.width} height={bilde.height} loading="lazy" alt="" style={bilde.pos ? { objectPosition: bilde.pos } : undefined} />
                    )}
                  </div>
                  <div className="art-tekst">
                    <p className="art-meta">
                      <span className="tag">{a.tag}</span>
                      {`${a.dateLabel} · ${a.readTime} ${KORT.lesetid}`}
                    </p>
                    <h3>{TITTEL[a.slug] || a.title}</h3>
                    <p>{UTDRAG[a.slug] || a.excerpt}</p>
                    <span className="les">{stor ? KORT.lesStor : KORT.lesMer}</span>
                  </div>
                </a>
              )
            })}
          </VisAlle>
          <div className="medie-blokk" hidden={!visMedia}>
            <h2>{MEDIA.tittel}</h2>
            {/* Escritorio: la segunda frase de la entradilla del hero vive aquí */}
            <p className="medie-ingress kun-skrivebord">{setningerFra(HERO.ingress, 1)}</p>
            <div className="medie-rad">
              {MEDIA.saker.map((s) => (
                <MedieKort key={s.href} sak={s} nyFane={MEDIE.nyFane} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </JefeLayout>
  )
}
