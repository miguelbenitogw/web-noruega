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
 *   prioritet true en la portada: la foto es el LCP en móvil
 */
export default function RammeHero({
  bakgrunn, kicker, tittel, tittelUthevet, ingress, ingressUthevet, knapper, foto, merke, tall, prioritet = false,
}) {
  return (
    <section className="sp-hero hero-ramme">
      <div className="bg">
        <img
          className="foto"
          src={bakgrunn.src}
          srcSet={bakgrunn.srcSet}
          width={bakgrunn.width}
          height={bakgrunn.height}
          alt=""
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
        <div className="hero-foto">
          <div className="ramme">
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
          </div>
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
        </div>
      </div>
      <div className="wrap sp-tall-wrap">
        <ul className="sp-tall" aria-label={tall.label}>
          {tall.punkter.map((p) => (
            <li key={p.tittel}>
              <strong>{p.tittel}</strong>
              <span>{p.tekst}</span>
              {p.kilde ? <small>{p.kilde}</small> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
