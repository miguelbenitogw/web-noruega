/**
 * Fila de puntos clave al pie del hero, tras un filete fino (cifras o
 * beneficios: título + una frase). La usan RammeHero (portada, /sykepleierne)
 * y los heros de pantalla de las subpáginas (.hero-skjerm, jefe.css §7.14).
 *
 * Props:
 *   label    aria-label de la lista
 *   punkter  [{ tittel, tekst, kort?, kilde? }]
 *   kunSkrivebord  true cuando en móvil la misma información ya va en su
 *                  franja de siempre debajo del hero: la fila se oculta en
 *                  móvil (.kun-skrivebord) y la franja en escritorio (.kun-mobil).
 */
export default function HeroPunkter({ label, punkter, kunSkrivebord = false }) {
  return (
    <div className={`wrap sp-tall-wrap hero-pie${kunSkrivebord ? ' kun-skrivebord' : ''}`}>
      <ul className="sp-tall" aria-label={label} data-antall={punkter.length}>
        {punkter.map((p) => (
          <li key={p.tittel}>
            <strong>{p.tittel}</strong>
            <span className="lang">{p.tekst}</span>
            {p.kort ? <span className="tall-kort" aria-hidden="true">{p.kort}</span> : null}
            {p.kilde ? <small>{p.kilde}</small> : null}
          </li>
        ))}
      </ul>
    </div>
  )
}
