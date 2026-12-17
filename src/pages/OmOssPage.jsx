import JefeLayout from '../components/jefe/JefeLayout'
import { Lenkepil } from '../components/jefe/Ikoner'
import HeroPunkter from '../components/jefe/HeroPunkter'
import RikTekstJefe from '../components/RikTekstJefe'
import { LesMer } from '../components/jefe/Mobil'
import { IMAGES, img, srcSet } from '../assets/images'
import useContent from '../hooks/useContent'
import { OM_OSS } from '../data/jefe/om-oss'
import { FILM, KLIPP } from '../data/jefe/videoklipp'
import StilleKlipp from '../components/jefe/StilleKlipp'
import VideoKort from '../components/video/VideoKort'
import '../styles/jefe-sider.css'

/**
 * /om-oss con el diseño del jefe. Los textos salen de useContent
 * (omOssHero, omOssComp, omOssTeam, omOssOffices, faq, homeContact); lo que es
 * solo del diseño está en src/data/jefe/om-oss.js. Estilos propios de la
 * página: src/styles/jefe-sider.css (.gwk.p-om).
 */

const kortBg = { background: 'var(--kort)' }

/** «Om oss» → «Om» + «oss» en naranja, como los h1 del resto de subpáginas. */
function Tittel({ tekst }) {
  const ord = String(tekst || '').trim().split(/\s+/)
  const siste = ord.pop()
  return (
    <>
      {ord.length > 0 && `${ord.join(' ')} `}
      <span>{siste}</span>
    </>
  )
}

export default function OmOssPage() {
  const hero = useContent('omOssHero')
  const om = useContent('omOssComp')
  const team = useContent('omOssTeam')
  const kontor = useContent('omOssOffices')
  const faq = useContent('faq')
  const kontaktTekst = useContent('homeContact')

  return (
    <JefeLayout
      scope="p-sub p-b2 p-om"
      aktiv="/om-oss"
      kontakt={{
        kicker: 'Kontakt',
        tittel: kontaktTekst.heading,
        tekst: kontaktTekst.description,
        knapper: [
          { href: '/kontakt', label: 'Kontakt oss', stil: 'oransje' },
          { href: 'tel:+4740898448', label: 'Ring +47 408 98 448', stil: 'linje' },
        ],
      }}
    >
      <section className="sidehero hero-skjerm">
        <div className="bg">
          <img className="foto" src={OM_OSS.bilde.src} srcSet={OM_OSS.bilde.srcSet} sizes="100vw" alt="" style={{ objectPosition: OM_OSS.bilde.objectPosition }} />
        </div>
        <div className="wrap">
          <h1 id="om-oss-hero-heading"><Tittel tekst={hero.h1} /></h1>
          <p className="ingress">{hero.description}</p>
        </div>
        {(om.stats || []).length > 0 && (
          <HeroPunkter label={om.heading} punkter={om.stats.map((s) => ({ tittel: s.value, tekst: s.label }))} kunSkrivebord />
        )}
      </section>

      {/* En móvil, la franja de siempre; en escritorio las cifras van al pie del hero */}
      {(om.stats || []).length > 0 && (
        <section className="tall kun-mobil" aria-label={om.heading}>
          <div className="wrap">
            <ul>
              {om.stats.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  {s.label}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="tema verdier" id="om-oss" aria-labelledby="om-oss-heading">
        <div className="wrap">
          <div className="tema-tekst">
            <h2 id="om-oss-heading">{om.heading}</h2>
            <LesMer>
              <RikTekstJefe value={om.p1} />
              <RikTekstJefe value={om.p2} />
            </LesMer>
            {om.blockquote && (
              <blockquote className="sitat">
                <p>{om.blockquote.text}</p>
                <footer>{om.blockquote.author}</footer>
              </blockquote>
            )}
            <Lenkepil href={OM_OSS.intervjuLenke.href}>{OM_OSS.intervjuLenke.label}</Lenkepil>
          </div>
          <div className="tema-side om-side">
            <div className="tema-bilde">
              <img
                className="foto"
                src={img(om.teamImageUrl || IMAGES.teamGroup, 1024)}
                srcSet={srcSet(om.teamImageUrl || IMAGES.teamGroup, [640, 1024])}
                sizes="(min-width: 1024px) 460px, 100vw"
                width={1024}
                height={683}
                alt={om.teamImageAlt || 'Global Working-teamet'}
                loading="lazy"
              />
            </div>
            <div className="kontor-rad">
              <img
                src={img(om.officeImageUrl || IMAGES.oficina, 640)}
                width={640}
                height={427}
                alt={om.officeImageAlt || 'Global Working-kontor'}
                loading="lazy"
              />
              <div className="faktum">
                <b>{om.locationLabel}</b>
                {om.locationSub}
              </div>
            </div>
          </div>

          {(om.values || []).length > 0 && (
            <div className="rutenett verdier-rad">
              {om.values.map((v) => (
                <div className="kort" key={v.title}>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section style={kortBg} aria-labelledby="om-oss-team-heading">
        <div className="wrap team">
          <div className="hode">
            <p className="kicker">{team.label}</p>
            <h2 id="om-oss-team-heading">{team.heading}</h2>
            <p>{team.description}</p>
          </div>
          <ul className="team-rutenett">
            {(team.members || []).map((m) => (
              <Medlem key={m.name} medlem={m} />
            ))}
          </ul>
        </div>
      </section>

      <section className="tema" aria-labelledby="om-oss-video-heading">
        <div className="wrap video-rad">
          <div className="tema-tekst">
            <h2 id="om-oss-video-heading" className="video-tittel">
              {team.videoHeading || OM_OSS.videoTittel}
            </h2>
          </div>
          {/* Sistema de vídeo: «Bli med rundt» es el vídeo de la sección
              (patrón A). El bucle sin sonido es su arranque (el clip «Hvem vi
              er», 0:24, mismo metraje) y «Se hele filmen med lyd» pone la
              película entera (2:26) desde el principio. Al lado, el clip del
              fundador como tarjeta (patrón B). */}
          <StilleKlipp
            className="gv-frem video-side om-frem"
            fil={KLIPP.hvemViEr}
            lydFil={FILM}
            etikett="Se hele filmen med lyd"
            pause
          >
            <span className="gv-frem-tittel">{OM_OSS.videoTittel}<span className="gv-frem-tid">{FILM.varighet}</span></span>
          </StilleKlipp>
          <VideoKort className="video-side om-kort gv-rad-mobil" fil={KLIPP.grunnleggeren} />
        </div>
      </section>

      <section className="tema" style={kortBg} aria-labelledby="om-oss-offices-heading">
        <div className="wrap">
          <div className="tema-tekst">
            <h2 id="om-oss-offices-heading">{kontor.heading}</h2>
            <RikTekstJefe value={kontor.description} />
            <div className="faktum adresse">
              <b>{kontor.officeName}</b>
              {kontor.officeAddress}
            </div>
          </div>
          <div className="tema-bilde">
            <img
              className="foto"
              src={img(kontor.imageUrl || IMAGES.sedeFachada, 1024)}
              srcSet={srcSet(kontor.imageUrl || IMAGES.sedeFachada, [640, 1024])}
              sizes="(min-width: 1024px) 460px, 100vw"
              width={1024}
              height={683}
              style={{ objectPosition: '30% 55%' }}
              alt={kontor.imageAlt || 'Global Working kontorer i Alicante'}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="trygghet" id="om-oss-faq" aria-labelledby="faq-heading">
        <div className="wrap">
          <div className="spm" style={{ flexBasis: '100%' }}>
            <h2 id="faq-heading">{faq.heading}</h2>
            <p className="spm-ingress">{faq.description}</p>
            {(faq.items || []).map((p, i) => (
              <details key={p.q} open={i === 0}>
                <summary>{p.q}</summary>
                <RikTekstJefe value={p.a} />
              </details>
            ))}
            <div className="knapper">
              <a className="knapp knapp-navy" href={OM_OSS.spmKnapp.href}>{faq.ctaText}</a>
            </div>
          </div>
        </div>
      </section>
    </JefeLayout>
  )
}

function Medlem({ medlem }) {
  const navn = (medlem.name || '').toLowerCase()
  let portrett = medlem.imageUrl || null
  if (!portrett && navn.includes('miriam')) portrett = IMAGES.contactMiriam
  else if (!portrett && navn.includes('gro')) portrett = IMAGES.contactGro
  else if (!portrett && medlem.hasImage) portrett = IMAGES.pabloLanza

  // La ficha «Teamet» lleva una foto de grupo: se alinea para no cortar caras.
  const gruppe = /team-hero|nc-equipo-sede|equipo-gw-2025/.test(portrett || '')

  return (
    <li>
      {portrett ? (
        <img
          src={img(portrett, 640)}
          srcSet={srcSet(portrett)}
          // Una foto de grupo apaisada en una ficha vertical se recorta a lo alto:
          // pide una variante el doble de ancha para no verse pixelada.
          sizes={gruppe ? '(min-width: 1024px) 540px, 100vw' : '(min-width: 1024px) 270px, 50vw'}
          width={640}
          height={800}
          alt={medlem.imageAlt || medlem.name}
          style={{ objectPosition: gruppe ? '55% 50%' : '50% 0%' }}
          loading="lazy"
        />
      ) : (
        <span className="initialer">{medlem.initials}</span>
      )}
      <h3>{medlem.name}</h3>
      <p>{medlem.role}</p>
    </li>
  )
}
