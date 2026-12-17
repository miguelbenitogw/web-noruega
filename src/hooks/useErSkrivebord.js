import { useSyncExternalStore } from 'react'

const MQ = '(min-width: 768px)'

function abonner(endret) {
  const mq = window.matchMedia(MQ)
  mq.addEventListener('change', endret)
  return () => mq.removeEventListener('change', endret)
}

/**
 * true desde 768 px. Se lee en el primer render (sin esperar a un efecto), así
 * que en móvil no hay ni un fotograma de la versión de escritorio. Es el
 * complemento exacto de useErMobil (max-width: 767px).
 */
export default function useErSkrivebord() {
  return useSyncExternalStore(abonner, () => window.matchMedia(MQ).matches, () => false)
}
