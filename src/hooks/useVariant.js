import { useSyncExternalStore } from 'react'
import useErMobil from './useErMobil'

/**
 * TEMPORAL — SOLO VISTA PREVIA (variantes de /vikar-eller-fast-sykepleier).
 * Valor de ?navn= en la URL si está en `verdier` (p. ej. ['a', 'b', 'c']);
 * '' si no hay, si no es válido o en móvil.
 */
const ingen = () => () => {}

export default function useVariant(navn, verdier) {
  const mobil = useErMobil()
  const v = useSyncExternalStore(
    ingen,
    () => {
      const n = new URLSearchParams(window.location.search).get(navn) || ''
      return verdier.includes(n) ? n : ''
    },
    () => '',
  )
  return mobil ? '' : v
}
