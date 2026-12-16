import useContent from '../hooks/useContent'
import LegalDocument from '../components/ui/LegalDocument'

/**
 * TilgjengelighetPage — declaración de accesibilidad.
 *
 * No es obligatoria para una empresa privada (la tilgjengelighetserklæring de
 * Digdir es solo para el sector público), pero sí lo es cumplir la normativa
 * de universell utforming. El texto (siteContent.js → legalTilgjengelighet)
 * solo afirma lo que se ha comprobado en el código y en el navegador.
 */
export default function TilgjengelighetPage() {
  const content = useContent('legalTilgjengelighet')

  return <LegalDocument content={content} />
}
