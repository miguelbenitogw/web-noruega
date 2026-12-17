import HeroPunkter from './HeroPunkter'
import { KlippVideo, LydKnapp } from './StilleKlipp'
import { useStilleKlipp } from './useStilleKlipp'

/**
 * Hero «con marco» compartido por la portada y /sykepleierne:
 *   - a la izquierda, kicker (opcional), H1 en dos líneas (blanco + naranja),
 *     la entradilla y los botones;
 *   - a la derecha, una foto real en un marco blanco con una tarjeta encima
 *     (check naranja + título + línea);
 *   - de fondo, cielo y montaña con velo navy;
 *   - al pie, dentro del hero, cuatro cifras en fila tras una línea fina.
 * Estilos: .sp-hero (jefe.css §3 y §7.5) y .hero-ramme (jefe.css §7.12);
 * en móvil, jefe-movil.css.
 *
 * Props:
 *   bakgrunn  { src, srcSet?, width, height }       fondo decorativo
 *   kicker    texto sobre el H1 (opcional)
 *   tittel, tittelUthevet                          las dos líneas del H1
 *   ingress, ingressUthevet                        la entradilla
 *   knapper   nodos de los botones
 *   foto      { src, srcSet?, sizes?, width, height, alt, objectPosition? }
 *   merke     { tittel, tekst }                    la tarjeta sobre la foto
 *   tall      { label, punkter: [{ tittel, tekst, kilde? }] }
 *   prioritet true en la portada: la foto (o el fondo, si no hay foto) es el LCP
 *   fotoEkstra [{ src, width, height, objectPosition? }]: fotos que se van
 *   alternando con `foto` en el hero móvil de la portada (fundido suave;
 *   quieto con prefers-reduced-motion). Decorativas: alt vacío.
 *   skjerm    true en las subpáginas: hero de pantalla (.hero-skjerm, jefe.css
 *             §7.14), la misma regla de alto y escala que la portada.
 *   La fila del pie la pinta HeroPunkter.
 *   fotoKunMobil: la foto enmarcada solo se ve en móvil; en escritorio el hero
 *   va como sin foto (.ramme-skjult).
 *   klipp     TEMPORAL (?norsk=1 en /sykepleierne): un KLIPP de videoklipp.js
 *             que sustituye a la foto dentro del mismo marco, en silencio y en
 *             bucle (StilleKlipp.jsx); la tarjeta (`merke`) lleva el botón de
 *             sonido. Clase .hero-klipp (stille-klipp.css).
 *   Sin `foto`: no hay marco; el fondo es la foto y en móvil se ve
 *   arriba como banda. Clase .uten-foto (jefe.css §7.13).
 *
 * Móvil (< 768 px, src/styles/movil-v4-hero.css): en la portada (.p-home) la
 * foto enmarcada llena la primera pantalla y el texto va encima, abajo, sobre
 * un velo navy, con una sola frase (`ingressUthevet`) y las cifras en su
 * versión corta (`kort`). En las subpáginas la foto va a sangre arriba y una
 * tarjeta blanca la pisa con el H1, la frase y los botones.
 */
export default function RammeHero({
  bakgrunn, kicker, tittel, tittelUthevet, ingress, ingressUthevet, knapper, foto, merke, tall, prioritet = false, fotoKunMobil = false, fotoEkstra = [], skjerm = false, klipp,
}) {
  const { videoRef, lyd, veksle } = useStilleKlipp()
  return (
    <section className={['sp-hero hero-ramme', foto ? '' : 'uten-foto', fotoKunMobil ? 'ramme-skjult' : '', skjerm ? 'hero-skjerm' : '', klipp ? 'hero-klipp' : ''].filter(Boolean).join(' ')}>
      <div className="bg">
        <img
          className="foto"
          src={bakgrunn.src}
          srcSet={bakgrunn.srcSet}
          sizes={bakgrunn.srcSet ? bakgrunn.sizes : undefined}
          width={bakgrunn.width}
          height={bakgrunn.height}
          alt={bakgrunn.alt || ''}
          fetchPriority={!foto && prioritet ? 'high' : undefined}
        />
      </div>
      <div className="wrap">
        <div className="sp-hero-tekst">
          {kicker ? <p className="kicker">{kicker}</p> : null}
          <h1>
            {tittel}
            {' '}
            <span>{tittelUthevet}</span>
          </h1>
          <p className="ingress">
            {ingress}
            <br />
            <span>{ingressUthevet}</span>
          </p>
          <div className="knapper">{knapper}</div>
        </div>
        {foto ? (
          <div className="hero-foto">
            <div className="ramme">
              {klipp ? <KlippVideo fil={klipp} videoRef={videoRef} lyd={lyd} veksle={veksle} posisjon="50% 85%" /> : (
              <img
                className="foto"
                src={foto.src}
                srcSet={foto.srcSet}
                sizes={foto.srcSet ? foto.sizes : undefined}
                width={foto.width}
                height={foto.height}
                alt={foto.alt}
                style={foto.objectPosition ? { objectPosition: foto.objectPosition } : undefined}
                fetchPriority={prioritet ? 'high' : undefined}
              />
              )}
              {fotoEkstra.map((f, i) => (
                <img
                  key={f.src}
                  className="foto ekstra"
                  src={f.src}
                  width={f.width}
                  height={f.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: f.objectPosition, animationDelay: `${4 + i * 5.5}s`, animationDuration: `${(fotoEkstra.length + 1) * 5.5}s`, animationName: i === fotoEkstra.length - 1 ? 'mv-hero-bytt-siste' : undefined }}
                />
              ))}
            </div>
            {klipp ? (
              <div className="merke merke-klipp">
                <span>
                  <b>{merke.tittel}</b>
                  <span className="merke-tekst">{merke.tekst}</span>
                </span>
                <LydKnapp fil={klipp} lyd={lyd} veksle={veksle} />
              </div>
            ) : (
            <div className="merke">
              <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
                <circle cx="17" cy="17" r="17" fill="#DB532E" />
                <path d="M10 17.5l4.5 4.5L24 12.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                <b>{merke.tittel}</b>
                {merke.tekst}
              </span>
            </div>
            )}
          </div>
        ) : null}
      </div>
      <HeroPunkter label={tall.label} punkter={tall.punkter} />
    </section>
  )
}
