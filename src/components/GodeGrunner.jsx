import { IMAGES, img, srcSet } from '../assets/images'
import useContent from '../hooks/useContent'
import TextLink from './ui/TextLink'
import RichText from './ui/RichText'

/**
 * GodeGrunner — por qué trabajar con nosotros.
 *
 * Antes: imagen en `rounded-3xl shadow-2xl` con un degradado encima, dos
 * columnas y nada más. El bloque de testimonios de kommuner solo se pinta si
 * hay alguno en los datos. Los tres que había no eran reales y se quitaron el
 * 25/11/2026: solo deben volver testimonios verificables, con nombre completo,
 * cargo y permiso del kommune. Un testimonio inventado que un comprador
 * público descubre destruye justo la confianza que pretendía crear.
 *
 * La imagen pasa a banda ancha arriba (corta el ritmo de columnas de la
 * página) y debajo la cabecera convive con los testimonios en lista.
 */
export default function GodeGrunner() {
  const c = useContent('godeGrunner')
  const testimonials = c.testimonials || []

  return (
    <section
      className="py-20 lg:py-28 bg-surface border-t border-line"
      aria-labelledby="gode-grunner-heading"
    >
      <div className="container-xl">
        {/* La banda es la foto de equipo 2025 (el grupo entero delante de un
            muro con plantas). Con 460 px de alto y el foco al 45 % vertical
            entran las manos levantadas de la fila de atrás y la fila de
            delante hasta las rodillas. El pie la convierte en prueba: es
            nuestra gente. */}
        <figure>
          <img
            src={img(c.imageUrl || IMAGES.equipoGw2025, 1440)}
            srcSet={srcSet(c.imageUrl || IMAGES.equipoGw2025)}
            sizes="(min-width: 1280px) 1216px, 100vw"
            alt={c.imageAlt || 'Rundt 30 ansatte i Global Working smiler og vinker foran en mur med planter og blomster'}
            className="gw-photo w-full h-[260px] sm:h-[340px] lg:h-[460px] object-[50%_45%]"
            loading="lazy"
            width="1280"
            height="460"
            decoding="async"
          />
          <figcaption className="gw-caption">Teamet i Global Working.</figcaption>
        </figure>

        <div className="mt-12 lg:mt-16 grid lg:grid-cols-12 gap-10 lg:gap-16">

          <div className="lg:col-span-5">
            <span className="gw-label text-primary-600">{c.label}</span>
            <h2 id="gode-grunner-heading" className="mt-5 text-display-sm font-semibold text-navy">
              {c.heading}
            </h2>
            <RichText
              value={c.description}
              className="mt-6 gw-measure gw-lede"
            />
            <TextLink href={c.articleLink} className="mt-8">
              <span>{c.articleLinkLabel}</span>
            </TextLink>
          </div>

          {testimonials.length > 0 && (
            <div className="lg:col-span-6 lg:col-start-7 border-t border-line">
              {testimonials.map((t, i) => (
                // Las citas de los kommuner son la prueba más fuerte de la
                // página: pasan a cuerpo de entradilla y la firma sube a navy
                // semibold, porque el nombre del kommune ES el dato.
                <blockquote key={`${t.author}-${i}`} className="py-8 border-b border-line">
                  <p className="gw-measure text-ink text-body-lg leading-[1.5]">
                    {t.quote ? `«${t.quote}»` : ''}
                  </p>
                  <footer className="mt-4 block font-ui text-body-xs font-semibold text-navy">{t.author}</footer>
                </blockquote>
              ))}
            </div>
          )}

        </div>
      </div>
    </section>
  )
}
