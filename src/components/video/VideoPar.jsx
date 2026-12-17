import VideoKort from './VideoKort'
import '../../styles/video-system.css'

/**
 * Patrón C del sistema de vídeo: «pareja/serie». Dos o más clips relacionados
 * como tarjetas (VideoKort) en fila. En escritorio caben a la vez; en móvil
 * son un carrusel con scroll-snap DENTRO de su propia caja (la página no gana
 * scroll horizontal) y la siguiente tarjeta asoma para invitar a deslizar.
 *
 * @param {string} tittel        Título del grupo (h3) y nombre de la lista.
 * @param {object[]} klipp       Clips de videoklipp.js.
 * @param {boolean} [mork]       Textos claros sobre navy.
 * @param {'mobil'|'alltid'} [morkNar] Solo en móvil (la ruta de /sykepleierne
 *                               es navy en móvil y clara en escritorio).
 */
export default function VideoPar({ tittel, klipp, etikett = 'Se klipp', mork = false, morkNar = 'alltid', className = '' }) {
  const klasser = ['gv-par', mork ? `gv-par-mork-${morkNar}` : '', className].filter(Boolean).join(' ')
  return (
    <div className={klasser}>
      <h3 className="gv-par-tittel">{tittel}</h3>
      <ul className="gv-par-liste" aria-label={tittel}>
        {klipp.map((k) => (
          <li key={k.slug}>
            <VideoKort fil={k} etikett={etikett} />
          </li>
        ))}
      </ul>
    </div>
  )
}
