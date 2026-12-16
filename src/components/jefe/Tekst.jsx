import { Fragment } from 'react'

/**
 * Pinta un texto con trozos marcados, tal como vienen en src/data/jefe/*.js:
 *
 *   { t: 'texto' }                    → texto tal cual
 *   { b: 'negrita' }                  → <strong>
 *   { i: 'cursiva' }                  → <em>
 *   { a: 'enlace', href: '…' }        → <a href>; los externos abren en pestaña
 *                                       nueva solo si el trozo lleva `ny: true`
 *   { s: 'texto', c: 'clase' }        → <span class=…> (c opcional)
 *   { br: true }                      → salto de línea
 *   Cualquier trozo admite c: 'clase' (className).
 *
 * Una cadena suelta también vale: se pinta como texto. El texto va sin
 * envoltorio (Fragment), porque el CSS del jefe colorea algunos <span>.
 */
export function Tekst({ deler }) {
  if (deler == null) return null
  if (typeof deler === 'string') return deler
  return deler.map((d, i) => {
    if (typeof d === 'string') return <Fragment key={i}>{d}</Fragment>
    if (d.br) return <br key={i} />
    if (d.s != null) return <span key={i} className={d.c}>{d.s}</span>
    if (d.b != null) return <strong key={i} className={d.c}>{d.b}</strong>
    if (d.i != null) return <em key={i} className={d.c}>{d.i}</em>
    if (d.a != null) {
      return (
        <a key={i} className={d.c} href={d.href} {...(d.ny ? { target: '_blank', rel: 'noopener' } : {})}>
          {d.a}
        </a>
      )
    }
    return <Fragment key={i}>{d.t}</Fragment>
  })
}
