import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Estado de un clip en silencio y en bucle (ver StilleKlipp.jsx): autoplay
 * mudo solo en pantalla, pausa fuera, y `veksle` para el sonido.
 */
const redusert = () =>
  typeof window !== 'undefined'
  && (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData === true)

export function useStilleKlipp() {
  const videoRef = useRef(null)
  const [lyd, setLyd] = useState(false)
  const lydRef = useRef(false)
  const synligRef = useRef(false)

  const settLyd = useCallback((paa) => {
    lydRef.current = paa
    setLyd(paa)
    const v = videoRef.current
    if (!v) return
    v.muted = !paa
    v.loop = !paa
  }, [])

  // Autoplay en silencio solo en pantalla; pausa (y silencio) fuera de ella.
  useEffect(() => {
    const v = videoRef.current
    if (!v || typeof IntersectionObserver === 'undefined') return undefined
    const io = new IntersectionObserver(([e]) => {
      synligRef.current = e.isIntersecting
      if (e.isIntersecting) {
        if (!lydRef.current && !redusert()) v.play()?.catch?.(() => {})
      } else {
        if (!v.paused) v.pause()
        if (lydRef.current) settLyd(false)
      }
    }, { threshold: 0.35 })
    io.observe(v)
    // Al acabar la pasada con sonido, vuelve al bucle en silencio.
    const vedSlutt = () => {
      settLyd(false)
      if (synligRef.current && !redusert()) v.play()?.catch?.(() => {})
    }
    v.addEventListener('ended', vedSlutt)
    return () => {
      io.disconnect()
      v.removeEventListener('ended', vedSlutt)
    }
  }, [settLyd])

  const veksle = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (lydRef.current) {
      settLyd(false)
      if (redusert()) v.pause()
      return
    }
    settLyd(true)
    v.currentTime = 0
    v.play()?.catch?.(() => {})
  }, [settLyd])

  return { videoRef, lyd, veksle }
}

