import JefeLayout from '../components/jefe/JefeLayout'
import { Lenkepil } from '../components/jefe/Ikoner'
import RikTekstJefe from '../components/RikTekstJefe'
import { IMAGES, img, srcSet } from '../assets/images'
import useContent from '../hooks/useContent'
import useKontaktSkjema, { isEmailConfigured } from '../hooks/useKontaktSkjema'
import { KONTAKT_SIDE as K } from '../data/jefe/om-oss'
import '../styles/jefe-sider.css'

/**
 * /kontakt con el diseño del jefe. Textos: useContent (kontaktHero,
 * kontaktComp, contacts); lógica del formulario (EmailJS, validación, antibot,
 * analítica): src/hooks/useKontaktSkjema.js. Estilos: src/styles/jefe-sider.css
 * (.gwk.p-kontakt). Sin bloque «Kontakt» final: el formulario es la llamada
 * a la acción de la página.
 */

const kortBg = { background: 'var(--kort)' }

const kontaktFoto = (k = {}) => {
  if (k.imageUrl) return k.imageUrl
  const navn = String(k.name || '').toLowerCase()
  if (navn.includes('miriam')) return IMAGES.contactMiriam
  if (navn.includes('gro')) return IMAGES.contactGro
  return null
}

export default function KontaktPage() {
  const hero = useContent('kontaktHero')
  const c = useContent('kontaktComp')
  const kontakter = useContent('contacts')
  const { form, errors, status, handleChange, handleSubmit, reset } = useKontaktSkjema()

  const ord = String(hero.h1 || '').trim().split(/\s+/)
  const siste = ord.pop()

  return (
    <JefeLayout scope="p-sub p-b2 p-kontakt" aktiv="/kontakt" kontakt={false}>
      <section className="sidehero">
        <div className="bg">
          <img className="foto" src={K.bilde.src} alt="" style={{ objectPosition: K.bilde.objectPosition }} />
        </div>
        <div className="wrap">
          <p className="brodsmule">
            <a href={K.brodsmule.lenke.href}>{K.brodsmule.lenke.label}</a>
            {' › '}
            {hero.breadcrumb}
          </p>
          <p className="kicker">{K.kicker}</p>
          <h1 id="kontakt-hero-heading">
            {ord.length > 0 && `${ord.join(' ')} `}
            <span>{siste}</span>
          </h1>
          <p className="ingress">{hero.description}</p>
        </div>
      </section>

      <section className="kontakt-side" id="kontakt" aria-labelledby="kontakt-heading">
        <div className="wrap">
          <div className="kontakt-venstre">
            <div className="hode">
              <p className="kicker">{c.label}</p>
              <h2 id="kontakt-heading">{c.heading}</h2>
              <RikTekstJefe value={c.description} />
            </div>

            <ul className="personer">
              {(kontakter || []).map((k) => {
                const foto = kontaktFoto(k)
                return (
                  <li className="person" key={k.name}>
                    {foto ? (
                      <img src={img(foto, 640)} width={88} height={88} alt={k.name} loading="lazy" />
                    ) : (
                      <span className="initialer">{k.name.charAt(0)}</span>
                    )}
                    <h3>{k.name}</h3>
                    <p className="rolle">{k.role}</p>
                    <a href={`mailto:${k.email}`}>{k.email.split('@')[0]}@<wbr />{k.email.split('@')[1]}</a>
                    <a href={`tel:${k.phone.replace(/\s/g, '')}`}>{k.phone}</a>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="skjema-panel">
            {status === 'sent' ? (
              <div role="status" aria-live="polite" className="skjema-takk">
                <h3>{c.successTitle}</h3>
                <p>{c.successDescription}</p>
                <button type="button" className="knapp knapp-navy" onClick={reset}>{c.successReset}</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Kontaktskjema">
                <div className="skjema-topp">
                  <h3>{c.formTitle}</h3>
                  <p>{c.formSubtitle}</p>
                </div>

                {status === 'error' && (
                  <div className="varsel" role="alert">{isEmailConfigured ? K.skjema.feil : K.skjema.feilUtenOppsett}</div>
                )}
                {status === 'rate_limited' && <div className="varsel varsel-gul" role="alert">{K.skjema.forMange}</div>}
                {status === 'invalid' && <div className="varsel" role="alert">{K.skjema.ugyldig}</div>}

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

                <Felt id="from_name" label={K.skjema.navn.label} placeholder={K.skjema.navn.placeholder} required autoComplete="name" value={form.from_name} onChange={handleChange} error={errors.from_name} />
                <Felt id="from_email" type="email" label={K.skjema.epost.label} placeholder={K.skjema.epost.placeholder} required autoComplete="email" value={form.from_email} onChange={handleChange} error={errors.from_email} />
                <Felt id="phone" type="tel" label={K.skjema.telefon.label} placeholder={K.skjema.telefon.placeholder} autoComplete="tel" value={form.phone} onChange={handleChange} error={errors.phone} />
                <Felt id="message" rows={5} label={K.skjema.melding.label} placeholder={K.skjema.melding.placeholder} required value={form.message} onChange={handleChange} error={errors.message} />

                <button type="submit" className="knapp knapp-oransje" disabled={status === 'sending'}>
                  {status === 'sending' ? c.sendingLabel : c.submitLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="tema" style={kortBg} aria-labelledby="kontakt-kontor-heading">
        <div className="wrap">
          <div className="tema-tekst">
            <h2 id="kontakt-kontor-heading">{c.officeTitle}</h2>
            <RikTekstJefe value={c.officeAddress} />
            <Lenkepil href={K.mapsHref} target="_blank" rel="noopener noreferrer">{c.mapsLabel}</Lenkepil>
          </div>
          <div className="tema-bilde">
            <img
              className="foto"
              src={img(c.imageUrl || IMAGES.sedeFachada, 1024)}
              srcSet={srcSet(c.imageUrl || IMAGES.sedeFachada, [640, 1024])}
              sizes="(min-width: 1024px) 460px, 100vw"
              width={1024}
              height={683}
              style={{ objectPosition: '40% 60%' }}
              alt={c.imageAlt || 'Global Working-kontoret i Alicante'}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </JefeLayout>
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
    <div className="felt">
      <label htmlFor={id}>{label}</label>
      {rows ? <textarea rows={rows} {...delt} /> : <input type={type} {...delt} />}
      {error && <p className="feil" id={feilId}>{error}</p>}
    </div>
  )
}
