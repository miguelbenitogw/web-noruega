import { useSyncExternalStore } from 'react'
import useErMobil from './useErMobil'

/**
 * TEMPORAL — SOLO VISTA PREVIA (variantes de /vikar-eller-fast-sykepleier).
 * Número de variante (1..maks) leído de ?navn= en la URL; 0 si no hay, si
 * no es válido o en móvil. En el prerender siempre 0 (página como hoy).
 */
const ingen = () => () => {}

export default function useVariant(navn, maks) {
  const mobil = useErMobil()
  const v = useSyncExternalStore(
    ingen,
    () => {
      const n = Number(new URLSearchParams(window.location.search).get(navn))
      return Number.isInteger(n) && n >= 1 && n <= maks ? n : 0
    },
    () => 0,
  )
  return mobil ? 0 : v
}
