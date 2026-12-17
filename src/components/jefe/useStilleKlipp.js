import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Estado de un clip en silencio y en bucle (ver StilleKlipp.jsx): autoplay
 * mudo solo en pantalla, pausa fuera, y `veksle` para el sonido.
 *
 * Opciones:
 *   - `lydSrc`: otro MP4 para la pasada con sonido (p. ej. la película entera
 *     en /om-oss mientras el bucle mudo es su arranque). Al volver al silencio
 *     se recupera el <source> del bucle.
 * Devuelve también `pauset`/`vekslePause` (parar el bucle a mano: WCAG 2.2.2)
 * y `auto` (false con movimiento reducido o ahorro de datos: no arranca solo).
 */
const redusert = () =>
  typeof window !== 'undefined'
  && (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData === true)

export function useStilleKlipp({ lydSrc } = {}) {
  const videoRef = useRef(null)
  const [lyd, setLyd] = useState(false)
  const [pauset, setPauset] = useState(false)
  const [auto] = useState(() => !redusert())
  const lydRef = useRef(false)
  const pausetRef = useRef(false)
  const synligRef = useRef(false)

  const settLyd = useCallback((paa) => {
    lydRef.current = paa
    setLyd(paa)
    const v = videoRef.current
    if (!v) return
    if (lydSrc) {
      if (paa) v.src = lydSrc
      else if (v.hasAttribute('src')) { v.removeAttribute('src'); v.load() }
    }
    v.muted = !paa
    v.loop = !paa
  }, [lydSrc])

  const spillStille = useCallback(() => {
    const v = videoRef.current
    if (v && synligRef.current && !lydRef.current && !pausetRef.current && !redusert()) v.play()?.catch?.(() => {})
  }, [])

  // Autoplay en silencio solo en pantalla; pausa (y silencio) fuera de ella.
  useEffect(() => {
    const v = videoRef.current
    if (!v || typeof IntersectionObserver === 'undefined') return undefined
    const io = new IntersectionObserver(([e]) => {
      synligRef.current = e.isIntersecting
      if (e.isIntersecting) {
        spillStille()
      } else {
        if (!v.paused) v.pause()
        if (lydRef.current) settLyd(false)
      }
    }, { threshold: 0.35 })
    io.observe(v)
    // Al acabar la pasada con sonido, vuelve al bucle en silencio.
    const vedSlutt = () => {
      settLyd(false)
      spillStille()
    }
    // Pestaña oculta: pausa; al volver, sigue el bucle si toca.
    const vedSynlighet = () => (document.hidden ? v.pause() : spillStille())
    v.addEventListener('ended', vedSlutt)
    document.addEventListener('visibilitychange', vedSynlighet)
    return () => {
      io.disconnect()
      v.removeEventListener('ended', vedSlutt)
      document.removeEventListener('visibilitychange', vedSynlighet)
    }
  }, [settLyd, spillStille])

  const veksle = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (lydRef.current) {
      settLyd(false)
      if (redusert() || pausetRef.current) v.pause()
      else spillStille()
      return
    }
    settLyd(true)
    v.currentTime = 0
    v.play()?.catch?.(() => {})
  }, [settLyd, spillStille])

  const vekslePause = useCallback(() => {
    pausetRef.current = !pausetRef.current
    setPauset(pausetRef.current)
    if (pausetRef.current) videoRef.current?.pause()
    else spillStille()
  }, [spillStille])

  return { videoRef, lyd, veksle, pauset, vekslePause, auto }
}
