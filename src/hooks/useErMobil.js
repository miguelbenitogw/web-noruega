import { useEffect, useState } from 'react'

const MOBIL_MQ = '(max-width: 767px)'

/** true por debajo de 768 px. Empieza en false para que la hidratación coincida con el prerender. */
export default function useErMobil() {
  const [mobil, setMobil] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(MOBIL_MQ)
    const oppdater = () => setMobil(mq.matches)
    oppdater()
    mq.addEventListener('change', oppdater)
    return () => mq.removeEventListener('change', oppdater)
  }, [])
  return mobil
}
