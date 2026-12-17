/**
 * analytics.js — Google Analytics SOLO con consentimiento.
 *
 * DECISIÓN (16-12-2026, aprobada por el cliente)
 * Antes la medición arrancaba siempre con el consentimiento denegado (Consent Mode v2) y
 * mandaba «cookieless pings» a Google aunque el visitante no hubiera aceptado nada. Ahora:
 *
 *   · Sin aceptar → no se carga el script de Google ni se manda NADA. Ni pings anónimos.
 *   · Al aceptar  → se carga gtag y se concede SOLO analytics_storage. Los permisos de
 *     publicidad (ad_storage, ad_user_data, ad_personalization) se quedan denegados:
 *     esta web no hace publicidad.
 *   · Al retirar  → («Endre samtykke» en el pie) se deniega analytics_storage, se borran
 *     las cookies _ga y no se vuelve a cargar nada en las siguientes visitas.
 *
 * Contrapartida conocida: Analytics vuelve a ver solo a quien acepta, una fracción de las
 * visitas. Para saber cuánta gente entra de verdad, la fuente es Search Console.
 *
 * EL ORDEN DE initAnalytics() IMPORTA: el `consent default` va a la cola ANTES de cargar
 * el script de Google; si fuera después, el script arrancaría creyendo tener permiso.
 */

const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID

/** Dónde se recuerda la decisión del visitante. Compartido con CookieConsent.jsx. */
export const CONSENT_STORAGE_KEY = 'gw-cookies'

/** Evento que vuelve a abrir el aviso de cookies (botón «Endre samtykke» del pie). */
export const OPEN_CONSENT_EVENT = 'gw:apne-samtykke'

/** Evento que avisa de que la decisión ha cambiado (lo escucha /cookies para mostrar el estado). */
export const CONSENT_CHANGED_EVENT = 'gw:samtykke-endret'

export function openConsentBanner() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))
}

let analyticsInitialized = false
let lastTrackedPagePath = ''

function isAnalyticsConfigured() {
  return typeof MEASUREMENT_ID === 'string' && MEASUREMENT_ID.trim().length > 0
}

function getCurrentPagePath() {
  return `${window.location.pathname}${window.location.search}`
}

function getDefaultEventContext() {
  return {
    page_path: getCurrentPagePath(),
    page_location: window.location.href,
    page_title: document.title,
  }
}

/**
 * Lee la decisión guardada. Devuelve `'accepted'`, `'declined'` o `null` si aún no decidió.
 *
 * El acceso va en try/catch porque en navegación privada, o con el almacenamiento del sitio
 * bloqueado, `localStorage` no lanza `undefined`: lanza una excepción. Sin esto, la web
 * entera se cae en blanco para ese visitante, y por medir.
 */
export function getStoredConsent() {
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY)
  } catch {
    return null
  }
}

function storeConsent(value) {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, value)
  } catch {
    // Si no se puede guardar, la decisión vale solo para esta visita. Es peor experiencia
    // (volverá a preguntar) pero nunca es un fallo de privacidad.
  }
}

function ensureGtagBootstrap() {
  if (window.gtag) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
}

function ensureGtagScript() {
  const scriptId = 'ga4-script'
  if (document.getElementById(scriptId)) return

  const script = document.createElement('script')
  script.id = scriptId
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`
  document.head.appendChild(script)
}

/**
 * Arranca la medición, SOLO si el visitante ya aceptó. Se puede llamar tantas veces como
 * se quiera: solo hace algo la primera. Devuelve `false` si no hay ID configurado o si no
 * hay consentimiento (y entonces no se carga ni se manda nada).
 */
export function initAnalytics() {
  if (!isAnalyticsConfigured()) return false
  if (analyticsInitialized) return true
  if (getStoredConsent() !== 'accepted') return false

  // 1. La cola primero: todo lo que se encole aquí lo leerá el script al cargar.
  ensureGtagBootstrap()

  // 2. Por defecto, todo denegado, y ANTES de cargar el script.
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
  })

  // 3. El visitante aceptó: se concede solo la medición. La publicidad sigue denegada.
  window.gtag('consent', 'update', { analytics_storage: 'granted' })

  // 4. Ahora sí, el script.
  ensureGtagScript()

  // 5. `send_page_view: false`: las vistas se mandan a mano desde `trackPageView`
  //    (web de una sola página).
  window.gtag('config', MEASUREMENT_ID, {
    anonymize_ip: true,
    send_page_view: false,
  })

  analyticsInitialized = true
  return true
}

/** Borra las cookies de Google Analytics (_ga, _ga_XXXX) de este dominio y del padre. */
function clearAnalyticsCookies() {
  const names = document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_ga/.test(n))
  const host = window.location.hostname
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`]
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`
    }
  }
}

/**
 * Guarda la decisión del visitante. Aceptar carga Analytics y cuenta la página actual;
 * rechazar (o retirar un consentimiento anterior) deniega la medición y borra las cookies.
 */
export function setAnalyticsConsent(granted) {
  storeConsent(granted ? 'accepted' : 'declined')
  window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT))

  if (granted) {
    if (!initAnalytics()) return false
    trackPageView(getCurrentPagePath())
    return true
  }

  if (window.gtag) {
    window.gtag('consent', 'update', { analytics_storage: 'denied' })
  }
  // Retirar el «sí» en mitad de la visita: el script ya cargado se queda en la página,
  // pero desde aquí no se le manda ni un evento más (sin esto, trackEvent seguiría
  // enviando pings sin cookies hasta que el visitante recargara).
  analyticsInitialized = false
  lastTrackedPagePath = ''
  clearAnalyticsCookies()
  return true
}

/**
 * Manda un evento a GA4. Devuelve `true` si se envió y `false` si no (sin
 * consentimiento o sin ID configurado), para quien necesite reintentar luego.
 * Convención: nombres y parámetros en snake_case; nada de datos personales.
 */
export function trackEvent(eventName, params = {}) {
  if (!analyticsInitialized || !window.gtag || !isAnalyticsConfigured()) return false
  const payload = {
    ...getDefaultEventContext(),
    ...params,
    ...(import.meta.env.DEV ? { debug_mode: true } : {}),
  }
  window.gtag('event', eventName, payload)
  return true
}

export function trackPageView(path) {
  if (!analyticsInitialized || !window.gtag || !isAnalyticsConfigured()) return false
  if (typeof path !== 'string' || !path.trim()) return false
  // Evita contar dos veces la misma página: el efecto de ruta se dispara más de una vez en
  // React, y sin esto la primera vista de cada visita saldría duplicada.
  if (path === lastTrackedPagePath) return false

  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: `${window.location.origin}${path}`,
    page_title: document.title,
    ...(import.meta.env.DEV ? { debug_mode: true } : {}),
  })
  lastTrackedPagePath = path
  return true
}

export function getAnalyticsMeasurementId() {
  return MEASUREMENT_ID || ''
}
