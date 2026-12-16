import { Fragment, useEffect, useState } from 'react'
import JefeLayout from '../jefe/JefeLayout'
import { Fold } from '../jefe/Mobil'
import { parseInlineLinkTokens } from '../../utils/inlineLinkParser'
import { splitParagraphs } from '../../lib/paragraphs'
import { getStoredConsent, openConsentBanner, CONSENT_CHANGED_EVENT } from '../../lib/analytics'
import '../../styles/jefe-juridisk.css'

/**
 * LegalDocument — personvern, informasjonskapsler, vilkår, kvalitetspolicy y
 * tilgjengelighet, con el diseño nuevo (.gwk.p-sub.p-jur).
 *
 * Estructura: cabecera navy (sidehero sin foto: es un documento, no una
 * landing), un índice si el texto es largo y los apartados numerados, con el
 * texto a la medida de lectura. Estilos: src/styles/jefe-juridisk.css.
 *
 * Cada apartado (`blocks[]`) admite:
 *   · `heading`  — título (h2). Sale también en el índice.
 *   · `body`     — párrafos separados por línea en blanco. Enlaces `[texto](/ruta)`
 *                  o `[texto](https://…)`; las direcciones de correo se enlazan solas.
 *   · `list`     — viñetas (mismas reglas de enlaces).
 *   · `table`    — `{ caption, columns: [...], rows: [[...], …], kode }`. Con `kode: true`
 *                  la primera columna son nombres técnicos (cookies): monoespaciada.
 *   · `after`    — párrafos que van debajo de la lista o la tabla.
 *   · `action: 'samtykke'` — el estado del consentimiento y el botón para cambiarlo.
 *
 * Arriba: `title`, `intro`, `updated` («Sist oppdatert …») y `kicker`.
 */

const EMAIL_RE = /([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g

/** Un trozo de texto con sus enlaces (internos, https externos y correos). */
function Lenket({ text }) {
  return String(text).split('\n').map((line, li) => (
    <Fragment key={li}>
      {li > 0 && <br />}
      {parseInlineLinkTokens(line.trim(), { allowExternal: true }).map((token, ti) => {
        if (token.type === 'link') {
          const ekstern = token.href.startsWith('https://')
          return (
            <a key={ti} href={token.href} {...(ekstern ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              {token.value}
              {ekstern ? <span className="sr-only"> (åpnes i ny fane)</span> : null}
            </a>
          )
        }
        return String(token.value).split(EMAIL_RE).map((del, di) =>
          di % 2 === 1
            ? <a key={`${ti}-${di}`} href={`mailto:${del}`}>{del}</a>
            : <Fragment key={`${ti}-${di}`}>{del}</Fragment>,
        )
      })}
    </Fragment>
  ))
}

function Avsnitt({ value }) {
  if (!value) return null
  return splitParagraphs(value).map((p, i) => <p key={i}><Lenket text={p} /></p>)
}

const ankerId = (heading, index) =>
  `del-${index + 1}-${String(heading)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/å/g, 'a')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`

function Tabell({ table, id }) {
  return (
    // La tabla puede ser más ancha que el móvil: se desplaza en horizontal y,
    // para que se pueda hacer con teclado, la región es enfocable.
    <div className={`jur-tabell${table.kode ? ' jur-kode' : ''}`} role="region" aria-labelledby={`${id}-tittel`} tabIndex={0}>
      <table>
        <caption id={`${id}-tittel`}>{table.caption}</caption>
        <thead>
          <tr>
            {table.columns.map((c) => <th key={c} scope="col">{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) =>
                ci === 0
                  ? <th key={ci} scope="row"><Lenket text={cell} /></th>
                  : <td key={ci} data-label={table.columns[ci]}><Lenket text={cell} /></td>,
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const STATUS_TEKST = {
  accepted: 'Du har godtatt statistikk-informasjonskapsler (Google Analytics).',
  declined: 'Du har avslått statistikk. Ingenting sendes til Google Analytics.',
  none: 'Du har ikke tatt stilling ennå. Ingenting sendes til Google Analytics før du eventuelt godtar.',
}

/** Estado actual del consentimiento + botón que reabre el aviso. */
function Samtykke() {
  const [status, setStatus] = useState(() => getStoredConsent() || 'none')

  // Se relee cuando el aviso guarda una decisión (en esta pestaña o en otra).
  useEffect(() => {
    const oppdater = () => setStatus(getStoredConsent() || 'none')
    window.addEventListener(CONSENT_CHANGED_EVENT, oppdater)
    window.addEventListener('storage', oppdater)
    return () => {
      window.removeEventListener(CONSENT_CHANGED_EVENT, oppdater)
      window.removeEventListener('storage', oppdater)
    }
  }, [])

  return (
    <div className="jur-samtykke">
      <p role="status"><strong>Ditt valg nå:</strong> {STATUS_TEKST[status] || STATUS_TEKST.none}</p>
      <button type="button" className="knapp knapp-navy" onClick={openConsentBanner}>
        Endre samtykke
      </button>
    </div>
  )
}

// Un título con una palabra muy larga («Tilgjengelighetserklæring», 25 letras)
// no cabe en móvil a la escala normal del h1: jefe-juridisk.css lo baja.
const LANGT_ORD = /\S{20,}/

export default function LegalDocument({ content }) {
  const blocks = content.blocks || []
  const medInnhold = blocks.length >= 6

  return (
    <JefeLayout scope="p-sub p-jur" kontakt={false}>
      <section className="sidehero jur-hero" aria-labelledby="jur-tittel">
        <div className="wrap">
          {content.kicker ? <p className="kicker">{content.kicker}</p> : null}
          <h1 id="jur-tittel" className={LANGT_ORD.test(content.title) ? 'jur-langt-ord' : undefined}>{content.title}</h1>
          {content.intro ? <p className="ingress">{content.intro}</p> : null}
          {content.updated ? <p className="jur-oppdatert">{content.updated}</p> : null}
        </div>
      </section>

      <section className="jur-dok">
        <div className="wrap">
          {medInnhold ? (
            <nav className="jur-innhold" aria-labelledby="jur-innhold-tittel">
              {/* Móvil: el índice plegado tras «Innhold» (Fold); escritorio, igual. */}
              <Fold tag="h2" id="jur-innhold-tittel" tittel="Innhold">
                <ol>
                  {blocks.map((b, i) => (
                    <li key={b.heading}><a href={`#${ankerId(b.heading, i)}`}>{b.heading}</a></li>
                  ))}
                </ol>
              </Fold>
            </nav>
          ) : null}

          <div className="jur-deler">
            {blocks.map((block, index) => {
              const id = ankerId(block.heading, index)
              return (
                <section key={id} id={id} className="jur-del" aria-labelledby={`${id}-h`}>
                  <span className="jur-nr" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <div className="jur-tekst">
                    <h2 id={`${id}-h`}>{block.heading}</h2>
                    <Avsnitt value={block.body} />
                    {block.list?.length > 0 && (
                      <ul>
                        {block.list.map((item) => <li key={item}><Lenket text={item} /></li>)}
                      </ul>
                    )}
                    {block.table ? <Tabell table={block.table} id={`${id}-tabell`} /> : null}
                    <Avsnitt value={block.after} />
                    {block.action === 'samtykke' ? <Samtykke /> : null}
                  </div>
                </section>
              )
            })}
          </div>
        </div>
      </section>
    </JefeLayout>
  )
}
