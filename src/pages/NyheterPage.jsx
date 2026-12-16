import '../styles/jefe-nyheter.css'
import { useState } from 'react'
import JefeLayout from '../components/jefe/JefeLayout'
import { useNewsCollection } from '../hooks/useNews'
import {
  HERO, FILTER, KORT, UTDRAG, TITTEL, MINIATYR, MINIATYR_RESERVE, MINIATYR_COVER,
} from '../data/jefe/nyheter'

/**
 * /nyheter: design/jefe/artikler.html. Las tarjetas salen de los .md
 * (useNewsCollection, ya ordenados); los textos fijos, de src/data/jefe/nyheter.js.
 */

const miniatyr = (artikkel) => {
  if (MINIATYR[artikkel.slug]) return MINIATYR[artikkel.slug]
  if (artikkel.coverImage && artikkel.coverImage.startsWith('/')) {
    return { src: artikkel.coverImage, ...MINIATYR_COVER }
  }
  return MINIATYR_RESERVE
}

export default function NyheterPage() {
  const { articles } = useNewsCollection()
  const [valgt, setValgt] = useState(FILTER.alle)

  const ekstra = articles
    .map((a) => a.tag)
    .filter((tag, i, liste) => tag && !FILTER.kategorier.includes(tag) && liste.indexOf(tag) === i)
  const kategorier = [FILTER.alle, ...FILTER.kategorier, ...ekstra]

  return (
    <JefeLayout scope="p-sub p-b2 p-art" aktiv="/nyheter">
      <section className="sidehero">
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
          <p className="ingress">{HERO.ingress}</p>
        </div>
      </section>

      <section>
        <div className="wrap stack">
          <div className="filtre" role="group" aria-label={FILTER.label}>
            {kategorier.map((kat) => (
              <button
                key={kat}
                type="button"
                className={valgt === kat ? 'filter aktiv' : 'filter'}
                data-kat={kat}
                onClick={() => setValgt(kat)}
              >
                {kat}
              </button>
            ))}
          </div>
          <div className="art-rutenett">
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
                    <img className="foto" src={bilde.src} srcSet={bilde.srcSet} sizes={stor ? '(max-width: 980px) 100vw, 560px' : '(max-width: 980px) 100vw, 370px'} width={bilde.width} height={bilde.height} loading="lazy" alt="" />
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
          </div>
        </div>
      </section>
    </JefeLayout>
  )
}
