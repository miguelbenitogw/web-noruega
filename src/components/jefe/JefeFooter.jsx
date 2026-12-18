import { BUNN, LOGO, VISITTKORT } from '../../data/jefe/felles'
import { openConsentBanner } from '../../lib/analytics'
import logoFarge from '../../assets/logo-horizontal.webp'
import '../../styles/jefe-bunn.css'
// Móvil (≤767 px) del bloque «Kontakt» y de las páginas de RESTEN (nyheter,
// artículos, om-oss, helsenorsk, legales, 404). El pie sale en todas las
// páginas, así que la hoja llega a todas (y solo pesa en móvil).
import '../../styles/movil-v4-resten.css'

/**
 * TEMPORAL — variante del pie para que el usuario elija: ?footer=b pinta el
 * pie claro (#F1F4FA); sin parámetro (o ?footer=a), el navy profundo.
 * Cuando se decida, quitar esto, la rama `.bunn-lys` del CSS y el logo en color.
 */
function variant() {
  if (typeof window === 'undefined') return 'a'
  return new URLSearchParams(window.location.search).get('footer') === 'b' ? 'b' : 'a'
}

/**
 * Pie del diseño del jefe (footer.bunn; el seguimiento de clics lo reconoce
 * por esa clase → nav_click con location «footer»).
 *
 * Dos pisos:
 *  1. Rejilla: marca (logo, lema y quiénes somos) · Sider · Kontakt · Kontorer.
 *  2. Barra fina: © + org.nr. y la ISO como texto (sin sello TÜV) a la
 *     izquierda; a la derecha los enlaces legales y «Endre samtykke», que
 *     reabre el aviso de cookies.
 * Separación con gap (nada de « · » sueltos); subrayado solo al pasar o enfocar.
 * Datos: BUNN y VISITTKORT de felles.js (los mismos de la tarjeta de visita).
 */
export default function JefeFooter() {
  const lys = variant() === 'b'
  const v = VISITTKORT
  return (
    <footer className={`bunn${lys ? ' bunn-lys' : ''}`}>
      <div className="wrap">
        <div className="bunn-rutenett">
          <div className="bunn-merke">
            <a className="bunn-logo" href="/" aria-label={LOGO.altUndersider}>
              {lys
                ? <img src={logoFarge} width="1000" height="262" alt="" loading="lazy" decoding="async" />
                : <img src={LOGO.src} width={LOGO.width} height={LOGO.height} alt="" loading="lazy" decoding="async" />}
            </a>
            <p className="bunn-lema">{BUNN.lema}</p>
            <p className="bunn-om">{BUNN.omOss}</p>
          </div>

          <nav className="bunn-kol bunn-sider" aria-label={BUNN.navSider}>
            <h2 className="bunn-tittel">{BUNN.titler.sider}</h2>
            <ul>
              {BUNN.lenker.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="bunn-kol">
            <h2 className="bunn-tittel">{BUNN.titler.kontakt}</h2>
            <ul>
              <li><a className="bunn-tel" href={v.telefon.href}>{v.telefon.label}</a></li>
              <li><a href={v.epost.href}>{v.epost.label}</a></li>
            </ul>
          </div>

          <div className="bunn-kol">
            <h2 className="bunn-tittel">{BUNN.titler.kontorer}</h2>
            <address className="bunn-kontorer">
              <p>
                <strong>Oslo</strong>
                {v.adresse.map((linje) => <span key={linje}>{linje}</span>)}
              </p>
              <p>
                <strong>{v.kontor2.sted}</strong>
                <span>{v.kontor2.adresse}</span>
              </p>
            </address>
          </div>
        </div>

        <div className="bunn-bunnlinje">
          <div className="bunn-firma">
            <p>
              <span>{BUNN.copyright}</span>
              <span>{BUNN.orgnr}</span>
            </p>
            <p className="bunn-iso">{BUNN.iso}</p>
          </div>
          <nav className="bunn-juridisk" aria-label={BUNN.navJuridisk}>
            <ul>
              {BUNN.juridisk.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
              <li><button type="button" className="tekstknapp" onClick={openConsentBanner}>{BUNN.samtykke}</button></li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
