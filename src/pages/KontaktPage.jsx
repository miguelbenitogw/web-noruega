import { useEffect, useRef } from 'react'
import JefeLayout from '../components/jefe/JefeLayout'
import { KnappPil, Lenkepil } from '../components/jefe/Ikoner'
import { Tekst } from '../components/jefe/Tekst'
import { EnSetning } from '../components/jefe/Mobil'
import RikTekstJefe from '../components/RikTekstJefe'
import { IMAGES, img } from '../assets/images'
import useContent from '../hooks/useContent'
import useKontaktSkjema, { isEmailConfigured } from '../hooks/useKontaktSkjema'
import { KONTAKT_SIDE as K } from '../data/jefe/om-oss'
import { HERO, STEG, BEVIS, KONTOR, SPORSMAL, GENERELL, TEAM } from '../data/jefe/kontakt'
import { VisAlle } from '../components/jefe/Mobil'
import StilleKlipp from '../components/jefe/StilleKlipp'
import { KLIPP } from '../data/jefe/videoklipp'
import '../styles/jefe-kontakt.css'

/**
 * /kontakt: llamada a la acción para kommuner que necesitan sykepleiere.
 *
 * Orden: hero con el formulario a la vista (escritorio) o justo debajo de las
 * dos acciones directas (móvil) → qué pasa después → pruebas → personas →
 * el equipo de detrás («Teamet bak») → preguntas → oficinas. Sin bloque «Kontakt» final ni barra inferior móvil:
 * las acciones ya están en la página.
 *
 * Textos: src/data/jefe/kontakt.js (y useContent para formulario y personas).
 * Lógica del formulario (EmailJS, validación, trampa, analítica), sin tocar:
 * src/hooks/useKontaktSkjema.js. Estilos: src/styles/jefe-kontakt.css (.gwk.p-kt).
 */

const kontaktFoto = (k = {}) => {
  if (k.imageUrl) return k.imageUrl
  const navn = String(k.name || '').toLowerCase()
  if (navn.includes('miriam')) return IMAGES.contactMiriam
  if (navn.includes('gro')) return IMAGES.contactGro
  return null
}

const FELT_REKKEFOLGE = ['from_name', 'from_email', 'phone', 'message']

export default function KontaktPage() {
  const hero = useContent('kontaktHero')
  const c = useContent('kontaktComp')
  const kontakter = useContent('contacts')
  const mer = useContent('homeContact')
  const kontorer = useContent('omOssOffices')
  const skjema = useKontaktSkjema()

  return (
    <JefeLayout scope="p-sub p-kt" aktiv="/kontakt" kontakt={false}>
      <section className="kt-hero hero-skjerm" aria-labelledby="kontakt-hero-heading">
        <div className="kt-foto">
          <img
            src={HERO.bilde.src}
            srcSet={HERO.bilde.srcSet}
            sizes="(min-width: 1024px) 60vw, 100vw"
            width={HERO.bilde.width}
            height={HERO.bilde.height}
            alt={HERO.bilde.alt}
            fetchPriority="high"
          />
        </div>
        <div className="kt-intro">
          <p className="kicker">{hero.h1}</p>
          <h1 id="kontakt-hero-heading">{HERO.tittel}</h1>
          <p className="kt-ingress"><EnSetning tekst={HERO.ingress} /></p>
          <div className="kt-direkte">
            {HERO.knapper.map((b) => (
              <a key={b.href} className="knapp knapp-linje" href={b.href}>{b.label}</a>
            ))}
          </div>
        </div>
        <div className="kt-skjema" id="skjema">
          <Skjema c={c} {...skjema} />
        </div>
      </section>

      <section className="kt-steg" aria-labelledby="kt-steg-heading">
        <div className="wrap">
          <h2 id="kt-steg-heading">{STEG.tittel}</h2>
          <ol>
            {STEG.steg.map((s) => (
              <li key={s.nr}>
                <span className="kt-nr" aria-hidden="true">{s.nr}</span>
                <h3>{s.tittel}</h3>
                <p>{s.tekst}</p>
              </li>
            ))}
          </ol>
          <Lenkepil href={STEG.lenke.href}>{STEG.lenke.label}</Lenkepil>
        </div>
      </section>

      <section className="kt-bevis" aria-labelledby="kt-bevis-heading">
        <div className="wrap">
          <figure className="kt-bevis-foto">
            <img src={BEVIS.bilde.src} width={BEVIS.bilde.width} height={BEVIS.bilde.height} alt={BEVIS.bilde.alt} loading="lazy" />
          </figure>
          <div className="kt-bevis-tekst">
            <h2 id="kt-bevis-heading">{BEVIS.tittel}</h2>
            <dl>
              {BEVIS.punkter.map((p) => (
                <div key={p.tall}>
                  <dt>{p.tall}</dt>
                  <dd>
                    <p>{p.tekst}</p>
                    {p.lenker ? (
                      <ul className="kt-artikler">
                        {p.lenker.map((l) => (
                          <li key={l.href}><Lenkepil href={l.href}>{l.label}</Lenkepil></li>
                        ))}
                      </ul>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="kt-personer" aria-labelledby="kt-personer-heading">
        <div className="wrap">
          <div className="kt-hode">
            <h2 id="kt-personer-heading">{mer.heading || c.heading}</h2>
            <p>{mer.description}</p>
            <div className="kt-generell" data-track-location="kontakt_generell">
              <h3>{KONTOR.oslo.navn}</h3>
              <a href={GENERELL.epost.href}>{GENERELL.epost.label}</a>
              <a href={GENERELL.telefon.href}>{GENERELL.telefon.label}</a>
            </div>
          </div>
          <ul className="kt-folk" data-track-location="kontaktperson">
            {(kontakter || []).map((k) => {
              const foto = kontaktFoto(k)
              return (
                <li key={k.name}>
                  {foto ? (
                    <img src={img(foto, 640)} width={320} height={320} alt={k.imageAlt || k.name} loading="lazy" />
                  ) : (
                    <span className="kt-initial" aria-hidden="true">{k.name.charAt(0)}</span>
                  )}
                  <div>
                    <h3>{k.name}</h3>
                    {k.role ? <p className="kt-rolle">{k.role}</p> : null}
                    <a href={`mailto:${k.email}`}>{k.email.split('@')[0]}@<wbr />{k.email.split('@')[1]}</a>
                    {k.phone ? <a href={`tel:${k.phone.replace(/\s/g, '')}`}>{k.phone}</a> : null}
                  </div>
                </li>
              )
            })}
          </ul>
          {/* Gro sale en el vídeo de la empresa: su clip en el móvil realista
              (StilleKlipp, bucle sin sonido con subtítulos quemados, «Hør med
              lyd» y «Pause»). El bucle es solo su respuesta (KLIPP.groSvar,
              póster con ella centrada); con sonido va el clip entero (0:20). En escritorio llena el hueco bajo el bloque de
              la izquierda (móvil + pie al lado); en móvil va tras las tarjetas,
              justo después de la de Gro. */}
          {(kontakter || []).some((k) => String(k.name || '').toLowerCase().includes('gro')) ? (
            <StilleKlipp className="kt-gro" fil={KLIPP.groSvar} lydFil={KLIPP.gro} pause>
              <span className="gv-frem-tittel">Møt Gro<span className="gv-frem-tid">{KLIPP.gro.varighet}</span></span>
              <span className="kt-gro-tekst">{KLIPP.gro.tekst}</span>
            </StilleKlipp>
          ) : null}
        </div>
      </section>

      <section className="kt-team" aria-labelledby="kt-team-heading">
        <div className="wrap">
          <div className="kt-team-hode">
            <h2 id="kt-team-heading">{TEAM.tittel}</h2>
            <p>{TEAM.ingress}</p>
          </div>
          <VisAlle as="ul" className="kt-team-liste" vis={6} antall={TEAM.folk.length}>
            {TEAM.folk.map((p) => (
              <li key={p.slug}>
                <img src={p.src} srcSet={p.srcSet} sizes="(min-width: 768px) 112px, 88px" width={160} height={160} alt="" loading="lazy" decoding="async" />
                <h3>{p.navn}</h3>
                <p>{p.rolle}</p>
              </li>
            ))}
          </VisAlle>
        </div>
      </section>

      <section className="kt-spm" aria-labelledby="kt-spm-heading">
        <div className="wrap">
          <h2 id="kt-spm-heading">{SPORSMAL.tittel}</h2>
          <div className="kt-spm-liste">
            {SPORSMAL.punkter.map((p) => (
              <details key={p.sp}>
                <summary>{p.sp}</summary>
                <p><Tekst deler={p.svar} /></p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="kt-kontor" aria-labelledby="kt-kontor-heading">
        <div className="wrap">
          <div className="kt-kontor-tekst">
            <h2 id="kt-kontor-heading">{kontorer.heading}</h2>
            <div className="kt-adresser">
              <div>
                <h3>Oslo</h3>
                <p>{KONTOR.oslo.navn}<br />{KONTOR.oslo.adresse}</p>
              </div>
              <div>
                <h3>{c.officeTitle}</h3>
                <RikTekstJefe value={c.officeAddress} />
                <Lenkepil href={K.mapsHref} target="_blank" rel="noopener noreferrer" data-track="map_click" data-track-office="alicante">{c.mapsLabel}</Lenkepil>
              </div>
            </div>
          </div>
          <figure className="kt-kontor-foto">
            <img
              src={KONTOR.bilde.src}
              srcSet={KONTOR.bilde.srcSet}
              sizes="(min-width: 1024px) 560px, 100vw"
              width={KONTOR.bilde.width}
              height={KONTOR.bilde.height}
              alt={c.imageAlt || 'Global Working-kontoret i Alicante'}
              loading="lazy"
            />
          </figure>
        </div>
      </section>
    </JefeLayout>
  )
}

function Skjema({ c, form, errors, status, handleChange, handleSubmit, reset }) {
  const formRef = useRef(null)
  const takkRef = useRef(null)

  // Tras un envío con errores, el foco va al primer campo marcado; tras el
  // éxito, al mensaje de gracias (así el lector de pantalla lo lee entero).
  useEffect(() => {
    if (status === 'invalid') {
      const forste = FELT_REKKEFOLGE.find((f) => errors[f])
      if (forste) formRef.current?.querySelector(`#${forste}`)?.focus()
    }
    if (status === 'sent') takkRef.current?.focus()
  }, [status, errors])

  if (status === 'sent') {
    return (
      <div role="status" className="kt-takk">
        <h2 ref={takkRef} tabIndex={-1}>{c.successTitle}</h2>
        <p>{c.successDescription}</p>
        <button type="button" className="knapp knapp-navy" onClick={reset}>{c.successReset}</button>
      </div>
    )
  }

  const sender = status === 'sending'

  return (
    <form ref={formRef} onSubmit={handleSubmit} data-track-form="kontakt" noValidate aria-labelledby="kt-skjema-tittel" aria-busy={sender || undefined}>
      <div className="kt-skjema-topp">
        <h2 id="kt-skjema-tittel">{c.formTitle}</h2>
        <p>{c.formSubtitle}</p>
      </div>

      <div aria-live="assertive" className="kt-varsler">
        {status === 'error' && <p className="kt-varsel">{isEmailConfigured ? K.skjema.feil : K.skjema.feilUtenOppsett}</p>}
        {status === 'rate_limited' && <p className="kt-varsel kt-varsel-info">{K.skjema.forMange}</p>}
        {status === 'invalid' && <p className="kt-varsel">{K.skjema.ugyldig}</p>}
      </div>

      <input
        type="text"
        name="website"
        value={form.website}
        onChange={handleChange}
        autoComplete="off"
        tabIndex={-1}
        aria-hidden="true"
        className="honning"
      />

      <div className="kt-to">
        <Felt id="from_name" label={K.skjema.navn.label} placeholder={K.skjema.navn.placeholder} required autoComplete="name" value={form.from_name} onChange={handleChange} error={errors.from_name} />
        <Felt id="from_email" type="email" label={K.skjema.epost.label} placeholder={K.skjema.epost.placeholder} required autoComplete="email" inputMode="email" spellCheck={false} value={form.from_email} onChange={handleChange} error={errors.from_email} />
      </div>
      <Felt id="phone" type="tel" label={K.skjema.telefon.label} placeholder={K.skjema.telefon.placeholder} autoComplete="tel" inputMode="tel" value={form.phone} onChange={handleChange} error={errors.phone} />
      <Felt id="message" rows={4} label={K.skjema.melding.label} placeholder={K.skjema.melding.placeholder} required value={form.message} onChange={handleChange} error={errors.message} />

      <button type="submit" className="knapp knapp-oransje" disabled={sender}>
        {sender ? (
          <>
            <span className="kt-spinner" aria-hidden="true" />
            {c.sendingLabel}
          </>
        ) : (
          <>
            {c.submitLabel}
            <KnappPil />
          </>
        )}
      </button>
    </form>
  )
}

function Felt({ id, type = 'text', rows, label, error, required = false, ...rest }) {
  const feilId = `${id}-error`
  const delt = {
    id,
    name: id,
    required,
    'aria-required': required || undefined,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? feilId : undefined,
    ...rest,
  }
  return (
    <div className="kt-felt">
      <label htmlFor={id}>{label}</label>
      {rows ? <textarea rows={rows} {...delt} /> : <input type={type} {...delt} />}
      {error && <p className="kt-feil" id={feilId}>{error}</p>}
    </div>
  )
}
