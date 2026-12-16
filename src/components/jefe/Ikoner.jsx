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

/**
 * Flecha simple de los enlaces .lenkepil, en el color del texto. Antes era un
 * círculo naranja con la flecha dentro (gesto de plantilla): ahora es una
 * flecha en línea detrás del texto.
 */
export function Pil() {
  return (
    <svg className="pil" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

/** Enlace con flecha (.lenkepil): texto y, detrás, la flecha. */
export function Lenkepil({ href, children, className = '', ...rest }) {
  return (
    <a className={`lenkepil ${className}`.trim()} href={href} {...rest}>
      {children}
      <Pil />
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

/**
 * Flecha en diagonal de los enlaces que salen de la web (prensa): misma línea
 * y tamaño que <Pil />, sin caja, para que se lea «enlace externo».
 */
export function UtPil() {
  return (
    <svg className="pil" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  )
}
