import { useState, useEffect, useRef } from 'react'
import { getStoredConsent, setAnalyticsConsent, trackEvent, OPEN_CONSENT_EVENT } from '../lib/analytics'
import useContent from '../hooks/useContent'

export default function CookieConsent() {
  const cookie = useContent('cookieConsent')
  const [show, setShow] = useState(false)
  // true cuando lo abre «Endre samtykke»: entonces el foco entra en el aviso (si no, quien
  // navega con teclado o lector de pantalla no se entera de que se ha abierto).
  const [fraKnapp, setFraKnapp] = useState(false)
  const boksRef = useRef(null)
  const tilbakeRef = useRef(null)

  useEffect(() => {
    // Solo se pregunta a quien no haya decidido todavia.
    if (getStoredConsent()) return undefined
    const timer = setTimeout(() => setShow(true), 1500)
    return () => clearTimeout(timer)
  }, [])

  // «Endre samtykke» en el pie vuelve a abrir el aviso para cambiar o retirar la decisión.
  useEffect(() => {
    const open = () => {
      tilbakeRef.current = document.activeElement
      setFraKnapp(true)
      setShow(true)
    }
    window.addEventListener(OPEN_CONSENT_EVENT, open)
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open)
  }, [])

  useEffect(() => {
    if (show && fraKnapp) boksRef.current?.focus()
  }, [show, fraKnapp])

  // Al cerrar tras abrirlo desde un botón, el foco vuelve a ese botón.
  const lukk = () => {
    setShow(false)
    if (fraKnapp) {
      setFraKnapp(false)
      const el = tilbakeRef.current
      if (el && document.contains(el)) window.setTimeout(() => el.focus(), 0)
    }
  }

  // Aceptar carga Analytics (antes no se carga nada) y cuenta la página actual.
  const accept = () => {
    setAnalyticsConsent(true)
    trackEvent('cookie_consent_accept')
    lukk()
  }

  // Rechazar (o retirar un «sí» anterior) deniega la medición y borra las cookies de GA.
  // No se manda ningún evento: quien dice «no» (o retira el «sí») no genera ni un envío
  // más a Google, tampoco uno para contar el rechazo.
  const decline = () => {
    setAnalyticsConsent(false)
    lukk()
  }

  if (!show) return null

  // Solo el aspecto: la logica de consentimiento de arriba no se toca.
  //
  // Antes era una tarjeta blanca con `rounded-2xl` y `shadow-2xl` — la sombra
  // mas fuerte de todo el sitio, en el elemento menos importante. Ahora es una
  // banda navy: el contraste con la pagina basta para despegarla del fondo, sin
  // sombra, y el navy dice «esto es el sistema, no el contenido».
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[70] p-3 sm:p-4 animate-riseIn"
      role="dialog"
      aria-labelledby="samtykke-tittel"
      aria-describedby="samtykke-tekst"
    >
      <div className="container-xl">
        <div ref={boksRef} tabIndex={-1} className="outline-none bg-navy border border-white/10 rounded-panel px-5 py-5 sm:px-7 sm:py-6
                        flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <div className="flex-1">
            <p id="samtykke-tittel" className="font-heading text-body-sm font-semibold text-white">{cookie.title}</p>
            <p id="samtykke-tekst" className="mt-1.5 max-w-measure text-[0.875rem] leading-[1.6] text-primary-200">
              {cookie.description}{' '}
              {cookie.moreHref ? (
                <a href={cookie.moreHref} className="text-white underline decoration-primary-400 underline-offset-4 hover:decoration-white">
                  {cookie.moreLabel}
                </a>
              ) : null}
            </p>
          </div>
          <div className="flex shrink-0 gap-2.5">
            <button
              onClick={decline}
              className="flex-1 min-h-[44px] rounded-pill bg-white px-5 py-2.5 font-ui text-[0.875rem] font-semibold
                         text-navy transition-colors hover:bg-primary-100 cursor-pointer sm:flex-none"
            >
              {cookie.declineLabel}
            </button>
            <button
              onClick={accept}
              className="flex-1 min-h-[44px] rounded-pill bg-white px-5 py-2.5 font-ui text-[0.875rem] font-semibold
                         text-navy transition-colors hover:bg-primary-100 cursor-pointer sm:flex-none"
            >
              {cookie.acceptLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
