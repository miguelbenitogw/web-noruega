import React, { Suspense, useEffect, useState } from 'react'
import './index.css'
import { JefeRamme } from './components/jefe/JefeLayout'
import CookieConsent from './components/CookieConsent'
import { initAnalytics, trackPageView } from './lib/analytics'
import { installInteractionTracking } from './lib/clickTracking'
import { setDefaultSEO, setNotFoundSEO, setSectionSEO } from './lib/seo'
import { resolveRouteContext } from './lib/contentRuntime'

// Pages
// HomePage es eager (es la landing → LCP rápido). El resto va en chunks
// aparte con React.lazy, así el bundle inicial solo trae la home.
import HomePage from './pages/HomePage'

// Como React.lazy, pero con preload(): main.jsx carga el trozo de la página
// actual ANTES del primer render, y entonces se pinta el componente directo,
// sin pasar por Suspense ni por un fallback vacío (era parte del parpadeo).
function lazyPage(factory) {
  let Modul = null
  const Lazy = React.lazy(() => factory().then((m) => { Modul = m.default; return m }))
  function Side(props) {
    return Modul ? <Modul {...props} /> : <Lazy {...props} />
  }
  Side.preload = () => factory().then((m) => { Modul = m.default })
  return Side
}
const RekrutteringPage = lazyPage(() => import('./pages/RekrutteringPage'))
const VikarEllerFastPage = lazyPage(() => import('./pages/VikarEllerFastPage'))
const SykepleiernePage = lazyPage(() => import('./pages/SykepleiernePage'))
const NyheterPage = lazyPage(() => import('./pages/NyheterPage'))
const TalentportalenPage = lazyPage(() => import('./pages/TalentportalenPage'))
const OmOssPage = lazyPage(() => import('./pages/OmOssPage'))
const KontaktPage = lazyPage(() => import('./pages/KontaktPage'))
const SpanskAlicantePage = lazyPage(() => import('./pages/SpanskAlicantePage'))
const SpanskAlicanteHvorforPage = lazyPage(() => import('./pages/SpanskAlicanteHvorforPage'))
const LivetSomStudentPage = lazyPage(() => import('./pages/LivetSomStudentPage'))
const HelsenorskPage = lazyPage(() => import('./pages/HelsenorskPage'))
const PersonvernPage = lazyPage(() => import('./pages/PersonvernPage'))
const KvalitetspolicyPage = lazyPage(() => import('./pages/KvalitetspolicyPage'))
const VilkarPage = lazyPage(() => import('./pages/VilkarPage'))
const CookiesPage = lazyPage(() => import('./pages/CookiesPage'))
const TilgjengelighetPage = lazyPage(() => import('./pages/TilgjengelighetPage'))
const IkkeFunnetPage = lazyPage(() => import('./pages/IkkeFunnetPage'))
const NewsArticlePage = lazyPage(() => import('./pages/NewsArticlePage'))

// Páginas con el diseño del jefe: pintan su propio marco (JefeLayout) con
// cabecera, contacto y pie. Las legales también (LegalDocument), y la 404.
// El resto —artículos, Spansk i Alicante— lleva solo la cabecera y el pie
// nuevos alrededor de su contenido de siempre.
const JEFE_ROUTES = new Set([
  'home', 'vikar-eller-fast', 'sykepleierne', 'talentportalen', 'nyheter', 'om-oss', 'kontakt',
  'personvern', 'kvalitetspolicy', 'vilkar', 'cookies', 'tilgjengelighet',
])

// Qué componente pinta cada ruta (lo usan el render y la precarga de main.jsx).
function sideFor({ newsSlug, sectionRoute }) {
  if (newsSlug) return NewsArticlePage
  switch (sectionRoute) {
      case 'home':                                 return HomePage
      case 'rekruttering':                         return RekrutteringPage
      case 'vikar-eller-fast':                     return VikarEllerFastPage
      case 'sykepleierne':                         return SykepleiernePage
      case 'nyheter':                              return NyheterPage
      case 'talentportalen':                       return TalentportalenPage
      case 'om-oss':                               return OmOssPage
      case 'kontakt':                              return KontaktPage
      case 'spansk-i-alicante':                    return SpanskAlicantePage
      case 'spansk-i-alicante-hvorfor':            return SpanskAlicanteHvorforPage
      case 'spansk-i-alicante-livet-som-student':  return LivetSomStudentPage
      case 'spansk-i-alicante-helsenorsk':         return HelsenorskPage
      case 'personvern':                           return PersonvernPage
      case 'kvalitetspolicy':                      return KvalitetspolicyPage
      case 'vilkar':                               return VilkarPage
      case 'cookies':                              return CookiesPage
      case 'tilgjengelighet':                      return TilgjengelighetPage
      default:                                     return IkkeFunnetPage
  }
}

/** Carga el trozo de la página de `pathname` antes del primer render. */
export function forhandslastSide(pathname) {
  const Side = sideFor(resolveRouteContext(pathname))
  return Side.preload ? Side.preload() : Promise.resolve()
}

const getCurrentPath = () => `${window.location.pathname}${window.location.search}`

export default function App() {
  const [currentPath, setCurrentPath] = useState(getCurrentPath)
  const currentPathname = currentPath.split('?')[0]
  const routeContext = resolveRouteContext(currentPathname)
  const { newsSlug, sectionRoute } = routeContext

  // Analytics solo arranca si el visitante ya aceptó las cookies (ver la cabecera de
  // lib/analytics.js); sin aceptar no se carga nada ni se manda nada a Google.
  // Una página preparada por las Speculation Rules (index.html) no cuenta como
  // visita hasta que el usuario llega a verla.
  useEffect(() => {
    const contar = () => {
      if (initAnalytics()) trackPageView(currentPath)
    }
    if (document.prerendering) {
      document.addEventListener('prerenderingchange', contar, { once: true })
      return () => document.removeEventListener('prerenderingchange', contar)
    }
    contar()
    return undefined
  }, [currentPath])

  // Clics, formularios y secciones vistas: una sola escucha delegada para toda la
  // web (lib/clickTracking.js). Sin consentimiento, trackEvent no manda nada.
  useEffect(() => installInteractionTracking(), [])

  useEffect(() => {
    const onPopState = () => setCurrentPath(getCurrentPath())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (newsSlug) return

    if (sectionRoute === 'home') {
      setDefaultSEO()
      return
    }

    if (sectionRoute) {
      setSectionSEO(sectionRoute)
      return
    }

    setNotFoundSEO(currentPathname)
  }, [currentPathname, newsSlug, sectionRoute])

  const renderPage = () => {
    const Side = sideFor(routeContext)
    return newsSlug ? <Side slug={newsSlug} /> : <Side />
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-navy focus:text-white focus:rounded-pill"
      >
        Hopp til hovedinnhold
      </a>
      <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
        {(JEFE_ROUTES.has(sectionRoute) || !sectionRoute) && !newsSlug
          ? renderPage()
          : <JefeRamme>{renderPage()}</JefeRamme>}
      </Suspense>
      <CookieConsent />
    </>
  )
}
