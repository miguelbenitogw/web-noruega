/**
 * clickTracking.js — medición de interacciones con UNA sola escucha delegada.
 *
 * En vez de llenar los componentes de onClick, se instala un listener de `click`
 * en `document` (fase de captura) que mira qué se ha pulsado y decide el evento.
 * Plan completo y guía de GA4: docs/analytics/plan-de-medicion.md.
 *
 * Reglas, por orden (gana la primera que encaja):
 *   1. Elemento con `data-track="evento"` → ese evento. Sus parámetros salen de
 *      los demás `data-track-*` del propio elemento (`data-track-video-id` →
 *      `video_id`). `data-track-when="open"` = solo cuenta al ABRIR (si el
 *      elemento tiene aria-expanded/aria-pressed/aria-selected="true" antes del clic, no cuenta).
 *   2. `mailto:` → click_email · `tel:` → click_phone (sin la dirección ni el número).
 *   3. Enlace al portal (talentportal.globalworking.net) → portal_access_click.
 *   4. Cabecera: botón «Kontakt» → cta_click; resto de enlaces → nav_click
 *      (location `header` o `mobile_menu` si el panel móvil está abierto).
 *   5. Pie → nav_click (location `footer`).
 *   6. <summary> de un <details> cerrado → faq_open (la pregunta como texto).
 *   7. Botón o enlace con clase `.knapp` o `.lenkepil` → cta_click.
 *   Lo demás no se mide aquí (los enlaces salientes los cuenta la «medición
 *   mejorada» de GA4 como `click` con outbound=true).
 *
 * `location`: el `data-track-location` más cercano; si no hay, «hero» en los
 * heros, el `data-track-view` o el id de la <section> o, en último caso, su
 * título (h2) en snake_case.
 *
 * La fase de captura importa: se lee el estado ANTES de que React lo cambie
 * (aria-expanded, details.open, el panel del menú abierto).
 *
 * Privacidad: nunca se mandan e-mails, teléfonos, nombres ni textos del
 * formulario; solo rótulos de botones, preguntas del FAQ e ids de sección.
 * trackEvent() ya no hace nada sin consentimiento.
 */
import { trackEvent } from './analytics'

const PORTAL_HOST = 'talentportal.globalworking.net'
const HERO_KLASSER = ['sp-hero', 'sidehero', 'kt-hero', 'hero-ramme']
const MAKS = 100
const SEKSJON_HENDELSER = new Set(['les_mer_open', 'vis_alle_click'])

/** Atributos de medición de un enlace de prensa: media_click {outlet, kommune}. */
export const medieSporing = (sak) => ({
  'data-track': 'media_click',
  'data-track-outlet': sak.medie,
  'data-track-kommune': sak.kommune,
})

/** «Be om tilgang» → «be_om_tilgang». Quita acentos y æøå; máx. 50 caracteres. */
export function slug(tekst) {
  return String(tekst || '')
    .toLowerCase()
    .replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/å/g, 'a')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 50)
    .replace(/_+$/, '')
}

const tekstAv = (el) => (el?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, MAKS)

/** Dónde está el elemento: ver la cabecera del archivo. */
export function plassering(el) {
  const merket = el.closest('[data-track-location]')
  if (merket) return merket.dataset.trackLocation
  if (el.closest('header.topp')) return 'header'
  if (el.closest('footer.bunn')) return 'footer'
  const seksjon = el.closest('section')
  if (!seksjon) return 'page'
  if (HERO_KLASSER.some((k) => seksjon.classList.contains(k))) return 'hero'
  if (seksjon.dataset.trackView) return seksjon.dataset.trackView
  if (seksjon.id) return seksjon.id
  return slug(tekstAv(seksjon.querySelector('h2'))) || 'page'
}

/** data-track-video-id="x" → { video_id: 'x' } (sin track ni track_when). */
function parametreFra(el) {
  const ut = {}
  for (const [k, v] of Object.entries(el.dataset)) {
    if (!k.startsWith('track') || k === 'track' || k === 'trackWhen') continue
    const navn = k.slice(5).replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`).replace(/^_/, '')
    if (navn) ut[navn] = String(v).slice(0, MAKS)
  }
  return ut
}

const erApen = (el) => el.getAttribute('aria-expanded') === 'true' || el.getAttribute('aria-pressed') === 'true' || el.getAttribute('aria-selected') === 'true'

const lenkeMal = (a) => {
  try {
    const u = new URL(a.href, window.location.href)
    return u.origin === window.location.origin ? `${u.pathname}${u.hash}` : u.hostname
  } catch {
    return ''
  }
}

/**
 * Traduce un clic en { navn, parametre } o null si no se mide.
 * Exportada para poder probarla sin navegador de por medio.
 */
export function hendelseFor(mal) {
  if (!(mal instanceof Element)) return null
  const el = mal.closest('[data-track], a[href], button, summary')
  if (!el) return null

  // 1. Marcado explícito.
  if (el.dataset.track) {
    if (el.dataset.trackWhen === 'open' && erApen(el)) return null
    const parametre = parametreFra(el)
    // Los pliegues miden QUÉ sección se abre (`section`); el resto, desde dónde (`location`).
    const felt = SEKSJON_HENDELSER.has(el.dataset.track) ? 'section' : 'location'
    if (!parametre[felt]) parametre[felt] = plassering(el)
    if (el.dataset.track === 'faq_open' && !parametre.question) parametre.question = tekstAv(el)
    return { navn: el.dataset.track, parametre }
  }

  const location = plassering(el)
  const href = el.tagName === 'A' ? (el.getAttribute('href') || '') : ''

  // 2. E-post y teléfono: nunca la dirección ni el número.
  if (/^mailto:/i.test(href)) return { navn: 'click_email', parametre: { location } }
  if (/^tel:/i.test(href)) return { navn: 'click_phone', parametre: { location } }

  // 3. El portal de verdad.
  if (href && el.hostname === PORTAL_HOST) {
    return { navn: 'portal_access_click', parametre: { location, cta: slug(tekstAv(el)) || 'logg_inn' } }
  }

  const knapp = el.matches('.knapp, .lenkepil') && el.getAttribute('type') !== 'submit'

  // 4. Cabecera.
  const topp = el.closest('header.topp')
  if (topp && el.tagName === 'A') {
    if (knapp) return { navn: 'cta_click', parametre: { location: 'header', cta: slug(tekstAv(el)), link_url: lenkeMal(el) } }
    const mobilmeny = Boolean(el.closest('.meny.apen'))
    const label = el.classList.contains('logo') ? 'logo' : slug(tekstAv(el))
    return { navn: 'nav_click', parametre: { location: mobilmeny ? 'mobile_menu' : 'header', label, link_url: lenkeMal(el) } }
  }

  // 5. Pie.
  if (el.closest('footer.bunn') && el.tagName === 'A') {
    return { navn: 'nav_click', parametre: { location: 'footer', label: slug(tekstAv(el)), link_url: lenkeMal(el) } }
  }

  // 6. Preguntas frecuentes en <details>.
  if (el.tagName === 'SUMMARY') {
    if (el.parentElement?.open) return null
    return { navn: 'faq_open', parametre: { location, question: tekstAv(el) } }
  }

  // 7. Botones de llamada a la acción.
  if (knapp) {
    return { navn: 'cta_click', parametre: { location, cta: slug(tekstAv(el)), ...(href ? { link_url: lenkeMal(el) } : {}) } }
  }

  return null
}

function vedKlikk(e) {
  const h = hendelseFor(e.target)
  if (h) trackEvent(h.navn, h.parametre)
}

/** Primer foco dentro de un <form data-track-form="x"> → form_start, una vez por página. */
const startetSkjema = new Set()
function vedFokus(e) {
  const form = e.target instanceof Element ? e.target.closest('form[data-track-form]') : null
  if (!form) return
  const navn = form.dataset.trackForm
  if (startetSkjema.has(navn)) return
  if (trackEvent('form_start', { form_name: navn, location: plassering(form) })) startetSkjema.add(navn)
}

/**
 * section_view: la primera vez que se ve (35 %) cada `[data-track-view="nombre"]`.
 * Una vez por página y sección. Si aún no hay consentimiento, sigue observando:
 * así cuenta si el visitante acepta después.
 */
function observerSeksjoner() {
  if (!('IntersectionObserver' in window)) return () => {}
  const sett = new Set()
  const observert = new WeakSet()
  const io = new IntersectionObserver((liste) => {
    for (const o of liste) {
      if (!o.isIntersecting) continue
      const navn = o.target.dataset.trackView
      if (sett.has(navn)) { io.unobserve(o.target); continue }
      if (trackEvent('section_view', { section: navn })) {
        sett.add(navn)
        io.unobserve(o.target)
      }
    }
  }, { threshold: 0.35 })
  const skann = () => {
    document.querySelectorAll('[data-track-view]').forEach((el) => {
      if (observert.has(el)) return
      observert.add(el)
      io.observe(el)
    })
  }
  skann()
  // Las páginas pintan algunas piezas tras montar (pliegues móviles, etc.).
  let ventende = 0
  const mo = new MutationObserver(() => {
    if (ventende) return
    ventende = requestAnimationFrame(() => { ventende = 0; skann() })
  })
  mo.observe(document.body, { childList: true, subtree: true })
  return () => { io.disconnect(); mo.disconnect(); cancelAnimationFrame(ventende) }
}

/** Se instala una vez (App.jsx). Devuelve la función que lo desinstala. */
export function installInteractionTracking() {
  document.addEventListener('click', vedKlikk, true)
  document.addEventListener('focusin', vedFokus, true)
  const stoppSeksjoner = observerSeksjoner()
  return () => {
    document.removeEventListener('click', vedKlikk, true)
    document.removeEventListener('focusin', vedFokus, true)
    stoppSeksjoner()
  }
}
