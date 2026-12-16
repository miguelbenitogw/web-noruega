import { Fragment } from 'react'
import { parseInlineLinkTokens } from '../utils/inlineLinkParser'
import { splitParagraphs } from '../lib/paragraphs'

/**
 * Texto de los datos (párrafos separados por línea en blanco, enlaces
 * `[texto](/ruta)`) pintado SIN clases de Tailwind, para el diseño del jefe:
 * los enlaces heredan el color de .gwk (--bla) y los párrafos, su estilo.
 *
 * Devuelve un fragmento de <p>; el contenedor lo pone quien lo usa.
 */
export default function RikTekstJefe({ value, pClassName }) {
  return splitParagraphs(value).map((paragraph, i) => (
    <p key={i} className={pClassName}>
      {paragraph.split('\n').map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {parseInlineLinkTokens(line.trim()).map((token, ti) =>
            token.type === 'link'
              ? <a key={ti} href={token.href}>{token.value}</a>
              : <Fragment key={ti}>{token.value}</Fragment>,
          )}
        </Fragment>
      ))}
    </p>
  ))
}
