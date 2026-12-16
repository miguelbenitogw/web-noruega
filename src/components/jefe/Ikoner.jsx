/**
 * Iconos repetidos del diseño del jefe, con los mismos atributos que en los HTML.
 */

/** Flecha de los botones (.knapp). */
export function KnappPil({ stroke = '#fff' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

/** Círculo naranja con flecha de los enlaces .lenkepil. */
export function Pil() {
  return (
    <span className="pil">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  )
}

/** Enlace con flecha (.lenkepil). */
export function Lenkepil({ href, children, className = '', ...rest }) {
  return (
    <a className={`lenkepil ${className}`.trim()} href={href} {...rest}>
      <Pil />
      {children}
    </a>
  )
}

/** Marca de «sí» naranja de las tablas y listas. */
export function Hake({ stroke = '#DB532E', size = 18, strokeWidth = '2.6', style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" aria-hidden="true" style={style}>
      <path d="M5 12l5 5 9-10" />
    </svg>
  )
}

/** Guion gris de las tablas (columna «vikar»). */
export function Strek({ stroke = '#8A94A6', size = 18, strokeWidth = '2.2', style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" aria-hidden="true" style={style}>
      <path d="M6 12h12" />
    </svg>
  )
}
