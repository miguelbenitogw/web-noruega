import { useEffect } from 'react'
import '../../styles/jefe.css'
import '../../styles/jefe-movil.css'
import '../../styles/legacy-movil.css'
import JefeHeader from './JefeHeader'
import JefeFooter from './JefeFooter'
import JefeKontakt from './JefeKontakt'
import { MobilKontaktbar } from './Mobil'

/**
 * Marco de las páginas con el diseño del jefe.
 *
 * Todo cuelga de un único <div class="gwk …"> que abarca la página entera, como
 * en los HTML originales: así el header sticky se queda pegado arriba mientras
 * se recorre la página y las variables de color llegan a todo.
 *
 * `scope`  → clases de ámbito de src/styles/jefe.css: 'p-home', o 'p-sub' más
 *            las que necesite la página ('p-b2', 'p-tal', 'p-art', …).
 * `kontakt`→ false para no pintar el bloque de contacto final; un objeto para
 *            sustituir sus textos.
 */
export default function JefeLayout({ scope = 'p-sub', forside = false, aktiv, kontakt = true, children }) {
  useScrollTilAnker()

  return (
    <div className={`gwk ${scope}`}>
      <JefeHeader forside={forside} aktiv={aktiv} />
      <main id="main-content">
        {children}
        {kontakt ? <JefeKontakt {...(typeof kontakt === 'object' ? { innhold: kontakt } : {})} /> : null}
      </main>
      <JefeFooter />
      {aktiv !== '/kontakt' ? <MobilKontaktbar /> : null}
    </div>
  )
}

/**
 * Marco para las páginas antiguas (Spansk i Alicante, legales, artículo…):
 * solo cabecera y pie del jefe alrededor de su contenido de siempre.
 * `display:contents` hace que el wrapper no genere caja: el header sigue
 * siendo sticky respecto a la página y el contenido antiguo no hereda nada
 * del CSS del jefe.
 */
export function JefeRamme({ children }) {
  useScrollTilAnker()
  return (
    <>
      <div className="gwk p-sub" style={{ display: 'contents' }}>
        <JefeHeader />
      </div>
      <main id="main-content">{children}</main>
      <div className="gwk p-sub" style={{ display: 'contents' }}>
        <JefeFooter />
        {/* Dock de contacto de móvil, como en las páginas del jefe. El
            envoltorio no tiene caja y no puede llevar su padding-bottom:
            lo pone mv-dock-plass (src/styles/legacy-movil.css). */}
        <div className="mv-dock-plass" aria-hidden="true" />
        <MobilKontaktbar />
      </div>
    </>
  )
}

/**
 * Al llegar desde otra página a /ruta#ancla, el navegador busca el ancla antes
 * de que React la pinte y no la encuentra. Se repite el salto ya montada.
 */
function useScrollTilAnker() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return undefined
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView()
    }, 60)
    return () => window.clearTimeout(t)
  }, [])
}
