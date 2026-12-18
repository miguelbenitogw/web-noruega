/**
 * Textos compartidos del diseño del jefe: cabecera, pie y bloque de contacto.
 *
 * Literales de design/jefe/*.html. Se editan aquí, sin tocar JSX.
 * Los enlaces internos ya apuntan a las rutas reales de la web (en el diseño
 * eran archivos .html sueltos y anclas de la portada).
 */

export const LOGO = {
  src: '/assets/media/gwk-logo-hvit-360.webp',
  width: 360,
  height: 94,
  // La portada y las subpáginas lo describen distinto en el diseño.
  altForside: 'Global Working Norge',
  altUndersider: 'Global Working Norge – til forsiden',
}

/**
 * Menú de la portada (global-working-kommuner_7.html): «Over hele landet» es
 * un ancla de la propia portada. «Nyheter» reúne artículos y prensa (filtro
 * «I media» dentro de /nyheter), así que no hay entrada aparte para la prensa.
 */
export const MENY_FORSIDE = [
  { href: '/vikar-eller-fast-sykepleier', label: 'Hvorfor fast?' },
  { href: '/sykepleierne', label: 'Sykepleierne' },
  { href: '/talentportalen', label: 'Talentportalen' },
  { href: '/nyheter', label: 'Nyheter' },
  { href: '#kart', label: 'Over hele landet' },
]

/** Menú de las subpáginas: el mismo del diseño (sin «Forside»: el logo ya lleva a la portada). */
export const MENY_UNDERSIDER = [
  { href: '/vikar-eller-fast-sykepleier', label: 'Hvorfor fast?' },
  { href: '/sykepleierne', label: 'Sykepleierne' },
  { href: '/talentportalen', label: 'Talentportalen' },
  { href: '/nyheter', label: 'Nyheter' },
]

/** Botón naranja del final del menú. Lleva a la página de contacto. */
export const MENY_KONTAKT = { href: '/kontakt', label: 'Kontakt' }

export const BUNN = {
  lema: 'WORK ABROAD · LIVE ABROAD',
  // Primera frase de la meta descripción de la portada (index.html): quiénes somos.
  omOss: 'Global Working rekrutterer faste sykepleiere fra Spania og Frankrike med norsk, helsenorsk og autorisasjon.',
  // Nombre legal y org.nr. de la empresa noruega (Brønnøysundregistrene).
  copyright: '© Global Working Norway AS',
  orgnr: 'Org.nr. 918 941 851',
  // Títulos de las columnas del pie.
  titler: { sider: 'Sider', kontakt: 'Kontakt', kontorer: 'Kontorer' },
  // Columna «Sider»: el menú de las subpáginas más las dos páginas institucionales.
  lenker: [
    ...MENY_UNDERSIDER,
    { href: '/om-oss', label: 'Om oss' },
    { href: '/kontakt', label: 'Kontakt' },
  ],
  // Barra inferior: lo legal que necesita una web con formulario y cookies.
  juridisk: [
    { href: '/personvern', label: 'Personvern' },
    { href: '/cookies', label: 'Informasjonskapsler' },
    { href: '/vilkar', label: 'Vilkår' },
    { href: '/kvalitetspolicy', label: 'Kvalitetspolicy' },
    { href: '/tilgjengelighet', label: 'Tilgjengelighet' },
  ],
  // Botón que vuelve a abrir el aviso de cookies para cambiar o retirar el consentimiento.
  samtykke: 'Endre samtykke',
  // La certificación es de la sociedad española, no de «Global Working» en general.
  iso: 'ISO 9001:2015-sertifisert: Global Working Recruitment S.L.',
  // aria-label de las dos navegaciones del pie.
  navSider: 'Bunntekst',
  navJuridisk: 'Juridisk',
}

/** Bloque «Kontakt» del final de cada página (id="kontakt"). */
export const KONTAKT = {
  kicker: 'Kontakt',
  tittel: 'Mangler kommunen sykepleiere?',
  tekst: 'Bestill et uforpliktende møte for å utforske internasjonal rekruttering til din kommune. Vi hører på deres behov, og sammen finner vi en tilpasset løsning.',
  knapper: [
    { href: 'mailto:kontakt@globalworking.no?subject=Sykepleiere%20til%20kommunen', label: 'Send oss en e-post', stil: 'oransje' },
    { href: 'tel:+4740898448', label: 'Ring +47 408 98 448', stil: 'linje' },
  ],
}

/**
 * Tarjeta de visita del bloque «Kontakt» (derecha, sobre navy). Solo datos
 * oficiales; Alicante va sin código postal porque no consta en el repo.
 */
export const VISITTKORT = {
  // Logo en color (el del fondo claro), con «Work abroad · Live abroad»; lo importa el componente.
  logoAlt: 'Global Working',
  telefon: { href: 'tel:+4740898448', label: '+47 408 98 448' },
  epost: { href: 'mailto:kontakt@globalworking.no', label: 'kontakt@globalworking.no' },
  firma: 'Global Working Norway AS',
  orgnr: 'Org.nr. 918 941 851',
  adresse: ['Oscars gate 27', '0352 Oslo'],
  nettside: 'globalworking.no',
  kontor2: { sted: 'Alicante', adresse: 'Avenida de la Albufereta 44' },
}
