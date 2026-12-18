/**
 * schemaGraph.js — los nodos JSON-LD que comparten el navegador y el prerender.
 *
 * Antes `src/lib/seo.js` y `scripts/prerender-meta.mjs` llevaban cada uno su
 * copia de la Organization, el WebSite, el Service… con un comentario de
 * «espejo exacto» encima. Ahora los dos importan este archivo: una sola fuente,
 * así que el grafo que lee Google (prerender) y el que pone JavaScript al
 * navegar (seo.js) no pueden decir cosas distintas.
 *
 * Reglas:
 * - Solo datos verificados. Lo que no tenemos (CIF de la S.L., fecha de subida
 *   del vídeo de /om-oss) no se inventa: se omite.
 * - Un único `@graph` por página; las páginas apuntan a la entidad por su `@id`.
 * - Sin JSX ni imports de Vite: Node lo importa tal cual desde el prerender.
 */
import siteContent from '../data/siteContent.js'

export const SITE_URL = 'https://globalworking.no'
export const DEFAULT_IMAGE = 'https://globalworking.no/assets/media/og-default.jpg'
// Marca de búsqueda: «global working» trae el 39 % de los clics (Search Console).
export const SITE_NAME = 'Global Working'

export const ORG_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const ALICANTE_ID = `${SITE_URL}/#alicante`
// Global Working Norway AS (org.nr. 918941851) es la Organization principal (ORG_ID);
// Global Working Recruitment S.L. va aparte, como su parentOrganization.
export const RECRUITMENT_ID = `${SITE_URL}/#global-working-recruitment`
export const LOGO_ID = `${SITE_URL}/#logo`
export const FOUNDER_ID = `${SITE_URL}/#pablo-lanza`
export const FOUNDER_NAME = 'Pablo Lanza'
export const FOUNDER_TITLE = 'CEO og grunnlegger'
export const ORG_REF = { '@id': ORG_ID }

const NORWAY = { '@type': 'Country', name: 'Norway' }
const PHONE = '+47 408 98 448'
const EMAIL = 'kontakt@globalworking.no'

const ALICANTE_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Avenida de la Albufereta 44',
  addressLocality: 'Alicante',
  addressCountry: 'ES',
}
const OSLO_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Oscars gate 27',
  postalCode: '0352',
  addressLocality: 'Oslo',
  addressCountry: 'NO',
}

// Datos copiados del certificado (CERT_9001_NOR.pdf, Nextcloud de Global
// Working), publicados con autorización expresa del cliente el 24/11/2026.
// El alcance es el texto literal del certificado. Titular: Global Working
// Recruitment S.L., por eso cuelga de ese nodo y no del de Norway AS.
// Si el certificado se renueva (caduca el 07/01/2028), actualizar aquí.
const ISO_CERTIFICATION = {
  '@type': 'Certification',
  name: 'ISO 9001:2015',
  description: 'Utvelgelse av personell for internasjonal rekruttering. Opplæring i språk og kultur som hjelpemiddel til internasjonal rekruttering.',
  certificationIdentification: '4410015510134',
  validFrom: '2025-02-06',
  expires: '2028-01-07',
  issuedBy: { '@type': 'Organization', name: 'TÜV NORD CERT GmbH', url: 'https://www.tuev-nord-cert.com' },
}

/** Global Working Norway AS: la empresa noruega, la que firma con la kommune. */
const buildOrganizationNode = () => ({
  // `Organization`, no `EmploymentAgency`: en schema.org ese tipo es la ETT
  // (el bemanningsbyrå con el que NO queremos que nos confundan).
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE_NAME,
  alternateName: ['Global Working Norge', 'Global Working Norway AS'],
  legalName: 'Global Working Norway AS',
  // Org.nr. y fecha de constitución verificados en Brønnøysundregistrene
  // (stiftelsesdato 2017-04-01). 2014 es el año del grupo (la S.L.).
  identifier: { '@type': 'PropertyValue', propertyID: 'Organisasjonsnummer', value: '918941851' },
  foundingDate: '2017-04-01',
  url: SITE_URL,
  logo: { '@type': 'ImageObject', '@id': LOGO_ID, url: 'https://globalworking.no/assets/media/logo-512.jpg' },
  image: { '@id': LOGO_ID },
  description: 'Rekrutteringsselskap med egen språkskole i Alicante. Vi rekrutterer og lærer opp sykepleiere og andre fagfolk fra Sør-Europa til faste stillinger hos norske arbeidsgivere, som ansetter kandidaten direkte. Vi er ikke et vikarbyrå.',
  parentOrganization: { '@id': RECRUITMENT_ID },
  knowsAbout: [
    'Rekruttering av sykepleiere',
    'Rekruttering av helsepersonell fra utlandet',
    'Helsenorsk',
    'Norskopplæring for fagfolk',
  ],
  founder: { '@id': FOUNDER_ID },
  areaServed: NORWAY,
  knowsLanguage: ['nb-NO', 'es-ES', 'en'],
  email: EMAIL,
  telephone: PHONE,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'kundeservice',
    email: EMAIL,
    telephone: PHONE,
    availableLanguage: ['nb-NO', 'es-ES'],
  },
  address: [OSLO_ADDRESS, ALICANTE_ADDRESS],
  sameAs: [
    'https://data.brreg.no/enhetsregisteret/oppslag/enheter/918941851',
    'https://www.linkedin.com/company/globalworking-norge',
    'https://www.instagram.com/globalworkingnorge',
    'https://www.youtube.com/@GlobalWorkingNorge',
  ],
})

/** Global Working Recruitment S.L.: la sociedad del grupo en Alicante, titular de la ISO. */
const buildRecruitmentNode = () => ({
  '@type': 'Organization',
  '@id': RECRUITMENT_ID,
  name: 'Global Working Recruitment S.L.',
  // Sin identificador fiscal: no lo tenemos y no se inventa.
  url: SITE_URL,
  // El grupo se fundó en 2014 y es el que tiene el equipo de 50+ (psicólogos y
  // profesores en Alicante), lo que /om-oss cuenta como «Global Working».
  foundingDate: '2014',
  numberOfEmployees: { '@type': 'QuantitativeValue', minValue: 50 },
  address: ALICANTE_ADDRESS,
  subOrganization: ORG_REF,
  hasCertification: ISO_CERTIFICATION,
})

const buildWebSiteNode = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE_NAME,
  alternateName: 'Global Working Norge',
  url: SITE_URL,
  inLanguage: 'nb-NO',
  publisher: ORG_REF,
})

const buildAlicanteNode = () => ({
  // La escuela propia de Alicante, donde se dan las horas de norsk.
  '@type': ['LocalBusiness', 'EducationalOrganization'],
  '@id': ALICANTE_ID,
  name: 'Global Working – Alicante',
  url: SITE_URL,
  image: { '@id': LOGO_ID },
  description: 'Global Workings hovedkontor og egen språkskole i Alicante, der kandidatene får opptil 650 timer norskundervisning før oppstart i Norge.',
  parentOrganization: { '@id': RECRUITMENT_ID },
  address: { ...ALICANTE_ADDRESS, addressRegion: 'Comunitat Valenciana' },
  telephone: PHONE,
  openingHours: 'Mo-Fr 09:00-17:00',
  priceRange: '$$',
})

const buildFounderNode = () => ({
  '@type': 'Person',
  '@id': FOUNDER_ID,
  name: FOUNDER_NAME,
  jobTitle: FOUNDER_TITLE,
  worksFor: ORG_REF,
  image: 'https://globalworking.no/assets/media/nc-pablo-lanza-1024.webp',
})

/** Nodos de entidad que van en TODAS las páginas. */
export const buildEntityNodes = () => [
  buildRecruitmentNode(),
  buildOrganizationNode(),
  buildWebSiteNode(),
  buildAlicanteNode(),
  buildFounderNode(),
]

// ── Nodos por página ─────────────────────────────────────────────────────────

export const buildServiceNode = (extras, url) => ({
  '@type': 'Service',
  '@id': `${url}#service`,
  name: extras.name,
  serviceType: extras.serviceType,
  description: extras.summary,
  provider: ORG_REF,
  areaServed: NORWAY,
  availableChannel: {
    '@type': 'ServiceChannel',
    serviceUrl: url,
    servicePhone: PHONE,
    serviceLocation: { '@id': ALICANTE_ID },
  },
  audience: { '@type': 'Audience', audienceType: extras.audienceType },
})

export const buildCourseNode = (extras, url) => ({
  '@type': 'Course',
  '@id': `${url}#course`,
  name: extras.name,
  description: extras.summary,
  provider: ORG_REF,
  inLanguage: 'nb-NO',
  teaches: extras.teaches,
  timeRequired: extras.timeRequired,
  audience: { '@type': 'Audience', audienceType: extras.audienceType },
  // Google pide `hasCourseInstance` para que un `Course` sea elegible.
  hasCourseInstance: {
    '@type': 'CourseInstance',
    courseMode: extras.courseMode,
    courseWorkload: extras.timeRequired,
    location: { '@id': ALICANTE_ID },
    inLanguage: 'nb-NO',
  },
})

/** Markdown de publishedContent → texto plano (un `[x](url)` se leería literal). */
export const flattenAnswer = (raw) => String(raw ?? '')
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  .replace(/[*_`#>]/g, '')
  .split(/\s*\n+\s*/)
  .map((line) => line.trim())
  .filter(Boolean)
  .join(' ')
  .replace(/\s{2,}/g, ' ')
  .trim()

/**
 * Texto de los datos del jefe → texto plano. Acepta una cadena o una lista de
 * trozos ({ t }, { a, href }, { b }, { i }, { s }, { br }).
 */
export const jefeTekst = (deler) => {
  if (deler == null) return ''
  if (typeof deler === 'string') return deler.trim()
  if (!Array.isArray(deler)) return ''
  return deler
    .map((p) => {
      if (typeof p === 'string') return p
      if (!p || typeof p !== 'object') return ''
      if (p.br) return ' '
      return p.a ?? p.t ?? p.b ?? p.i ?? p.s ?? ''
    })
    .join('')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

/**
 * FAQPage a partir de pares { q, a } en texto plano. SOLO preguntas que están
 * visibles en la página (el que llama pasa las de esa página, no otras).
 */
export const buildFaqNode = (url, items) => {
  const questions = (Array.isArray(items) ? items : []).filter((i) => i && i.q && i.a)
  if (questions.length === 0) return null
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

/** Las seis preguntas de /om-oss (publishedContent.faq). */
export const faqFromPublished = (faq) => (Array.isArray(faq?.items) ? faq.items : [])
  .map((item) => ({ q: String(item?.q ?? '').trim(), a: flattenAnswer(item?.a) }))

/** Portada: SPORSMAL.kort de src/data/jefe/forside.js. */
export const faqFromForside = (sporsmal) => (sporsmal?.kort || [])
  .map((k) => ({ q: jefeTekst(k.tittel), a: jefeTekst(k.tekst) }))

/** /vikar-eller-fast-sykepleier: SPORSMAL.punkter de src/data/jefe/vikar-eller-fast.js. */
export const faqFromVikar = (sporsmal) => (sporsmal?.punkter || [])
  .map((p) => ({ q: jefeTekst(p.sp), a: jefeTekst(p.svar) }))

/** Personas de /kontakt (los mismos `contacts` que pinta la página). */
const slugify = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const buildContactNodes = (url, people) => (Array.isArray(people) ? people : [])
  .filter((p) => p && p.name)
  .map((p) => ({
    '@type': 'Person',
    '@id': `${url}#${slugify(p.name)}`,
    name: p.name,
    ...(p.role ? { jobTitle: p.role } : {}),
    ...(p.email ? { email: p.email } : {}),
    ...(p.phone ? { telephone: p.phone } : {}),
    worksFor: ORG_REF,
  }))

// ── Vídeos ──────────────────────────────────────────────────────────────────
// YouTube Shorts que la web enseña con VideoLightbox. Solo los que tienen fecha
// de subida conocida (siteContent.homeVideos): Google exige `uploadDate`, y una
// fecha inventada es peor que no declarar el vídeo. El Short KC5OgaAj_VM ya no se
// enseña en ninguna página (/om-oss usa clips propios: ver buildClipNode).
const videoMeta = (id) => (siteContent?.homeVideos?.items || []).find((v) => v && v.id === id) || null

/**
 * VideoObject de un Short. `name` es el título que la página enseña junto a la
 * miniatura; `description` y `uploadDate` salen de siteContent.homeVideos.
 */
export const buildVideoNode = (url, { id, name }) => {
  const meta = videoMeta(id)
  if (!meta || !meta.uploadDate) return null
  return {
    '@type': 'VideoObject',
    '@id': `${url}#video-${id}`,
    name: name || meta.title,
    description: meta.description || meta.title,
    uploadDate: meta.uploadDate,
    thumbnailUrl: [`https://i.ytimg.com/vi/${id}/hqdefault.jpg`, `https://i.ytimg.com/vi/${id}/oardefault.jpg`],
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    url: `https://www.youtube.com/shorts/${id}`,
    inLanguage: 'nb-NO',
    publisher: ORG_REF,
  }
}

/** «0:24» → «PT0M24S»; «2:26» → «PT2M26S». Null si no tiene la forma m:ss. */
const isoVarighet = (v) => {
  const m = /^(\d+):(\d{2})$/.exec(String(v || ''))
  return m ? `PT${Number(m[1])}M${Number(m[2])}S` : null
}

/**
 * VideoObject de un clip PROPIO (MP4 en public/assets/media/video, datos en
 * src/data/jefe/videoklipp.js: KLIPP y FILM). Todo sale de esos datos: título,
 * duración, póster, MP4, fecha de subida y la transcripción del .vtt. Sin
 * `lastetOpp` no se declara (Google exige uploadDate y no se inventa).
 */
export const buildClipNode = (url, fil) => {
  if (!fil || !fil.lastetOpp || !fil.mp4) return null
  const abs = (p) => `${SITE_URL}${p}`
  const duration = isoVarighet(fil.varighet)
  return {
    '@type': 'VideoObject',
    '@id': `${url}#video-${fil.slug}`,
    name: fil.tittel,
    description: fil.tittel,
    uploadDate: fil.lastetOpp,
    thumbnailUrl: [abs(fil.poster.src)],
    contentUrl: abs(fil.mp4),
    encodingFormat: 'video/mp4',
    ...(duration ? { duration } : {}),
    inLanguage: 'nb',
    ...(fil.transkripsjon ? { transcript: fil.transkripsjon } : {}),
    publisher: ORG_REF,
  }
}

// ── Página, migas y artículo ────────────────────────────────────────────────

export const buildBreadcrumbNode = (items, url) => ({
  '@type': 'BreadcrumbList',
  '@id': `${url}#breadcrumb`,
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: item.url,
  })),
})

/**
 * WebPage (o AboutPage, ContactPage, CollectionPage). `mainEntity` dice de qué
 * va la página: la FAQ si la hay, si no el servicio o el curso.
 */
export const buildWebPageNode = ({ title, description, url, type = 'WebPage', hasBreadcrumb = true, extraNodes = [] }) => {
  const nodes = extraNodes.filter(Boolean)
  const faq = nodes.find((n) => n['@type'] === 'FAQPage')
  const subject = nodes.find((n) => n['@type'] === 'Service' || n['@type'] === 'Course')
  const videos = nodes.filter((n) => n['@type'] === 'VideoObject')
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    name: title,
    description,
    url,
    inLanguage: 'nb-NO',
    isPartOf: { '@id': WEBSITE_ID },
    about: ORG_REF,
    primaryImageOfPage: { '@id': LOGO_ID },
    ...(hasBreadcrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...(faq ? { mainEntity: { '@id': faq['@id'] } }
      : subject ? { mainEntity: { '@id': subject['@id'] } }
        : {}),
    ...(videos.length ? { video: videos.map((v) => ({ '@id': v['@id'] })) } : {}),
  }
}

/**
 * Autor del artículo: el fundador (nodo Person del grafo) cuando el
 * frontmatter dice «Pablo Lanza»; si no, la Organization.
 */
export const articleAuthorRef = (author) => (
  String(author || '').trim() === FOUNDER_NAME ? { '@id': FOUNDER_ID } : ORG_REF
)

// `Article`, no `NewsArticle`: Global Working no es un medio de comunicación.
export const buildArticleNode = ({ article, url, description, image }) => {
  const datePublished = article.publishAt || `${article.date}T08:00:00Z`
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: article.title,
    description,
    datePublished,
    // `updatedAt` del frontmatter si el artículo se editó; si no, la fecha de
    // publicación (la última versión ES la publicada).
    dateModified: article.updatedAt || datePublished,
    author: articleAuthorRef(article.author),
    publisher: ORG_REF,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    isPartOf: { '@id': `${url}#webpage` },
    inLanguage: 'nb-NO',
    image: [image || DEFAULT_IMAGE],
  }
}

/** Sufijo de marca solo si cabe: el title completo no pasa de 60 caracteres. */
export const TITLE_SUFFIX = ' | Global Working'
export const MAX_TITLE = 60
export const withSuffix = (title) => {
  const t = String(title || '').trim()
  return t.length + TITLE_SUFFIX.length <= MAX_TITLE ? `${t}${TITLE_SUFFIX}` : t
}

/** Un solo objeto con todos los nodos; quita nulos y `@id` repetidos. */
export const buildGraphObject = (nodes) => {
  const seen = new Set()
  const graph = []
  for (const node of nodes) {
    if (!node) continue
    const id = node['@id']
    if (id) {
      if (seen.has(id)) continue
      seen.add(id)
    }
    graph.push(node)
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
