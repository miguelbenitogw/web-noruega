import publishedContent from '../data/publishedContent.js'
import { SPORSMAL as FORSIDE_SPORSMAL } from '../data/jefe/forside.js'
import { SPORSMAL as VIKAR_SPORSMAL } from '../data/jefe/vikar-eller-fast.js'
import { SPRAK as SYK_SPRAK } from '../data/jefe/sykepleierne.js'
import { KLIPP, FILM } from '../data/jefe/videoklipp.js'
import {
  SITE_URL,
  DEFAULT_IMAGE,
  WEBSITE_ID,
  buildEntityNodes,
  buildServiceNode,
  buildCourseNode,
  buildFaqNode,
  faqFromPublished,
  faqFromForside,
  faqFromVikar,
  buildContactNodes,
  buildVideoNode,
  buildClipNode,
  buildBreadcrumbNode,
  buildWebPageNode,
  buildArticleNode,
  buildGraphObject,
  withSuffix,
} from './schemaGraph.js'

// ── Datos estructurados ──────────────────────────────────────────────────────
// Los nodos salen de src/lib/schemaGraph.js, el MISMO módulo que importa
// scripts/prerender-meta.mjs. Google lee el grafo del prerender; este es el que
// pone el navegador al navegar sin recargar. Los títulos y descripciones siguen
// escritos aquí y en el prerender (check-seo-sync compara las dos copias).

// Nodos por ruta. Espejo de la clave `extras` de cada entrada de ROUTES en el
// prerender (check-seo-sync no los compara: son datos, no texto).
const EXTRAS = {
  '/vr-rekrutteringsmodell': {
    kind: 'service',
    name: 'Rekruttering av helsepersonell fra utlandet',
    serviceType: 'Internasjonal rekruttering',
    summary: 'Utvelgelse, språklig og faglig kvalifisering, autorisasjon og oppfølging frem til første arbeidsdag i Norge.',
    audienceType: 'Norske arbeidsgivere',
  },
  '/vikar-eller-fast-sykepleier': {
    kind: 'service',
    name: 'Rekruttering av faste sykepleiere til kommunen',
    serviceType: 'Rekruttering av helsepersonell',
    summary: 'Vi velger ut, lærer opp og følger opp sykepleiere fra Spania og Frankrike som kommunen ansetter i fast stilling – ikke vikarer.',
    audienceType: 'Norske kommuner',
    faq: 'vikar',
    // El clip «Global Working er ikke et vikarbyrå» (StilleKlipp en «behov»).
    clips: [KLIPP.ikkeVikarbyra],
  },
  // El Short de la profesora (#b1) y los tres clips propios: «Hør dem selv»
  // y los dos de «Klasserommet».
  '/sykepleierne': { video: SYK_SPRAK.video, clips: [KLIPP.hvordanErNorsken, KLIPP.helsenorskKlassen, KLIPP.samtaleassistent] },
  '/talentportalen': {
    kind: 'service',
    name: 'Talentportalen',
    serviceType: 'Kandidatportal for rekruttering av helsepersonell',
    summary: 'Talentportalen: se sykepleiere som er klare for fast ansettelse, les profiler med språknivå og video, og inviter til intervju direkte. Gratis for alle kommuner.',
    audienceType: 'Norske arbeidsgivere',
  },
  '/spansk-i-alicante/helsenorsk': {
    kind: 'course',
    name: 'Helsenorsk – yrkesrettet norsk for helsesektoren',
    summary: 'Yrkesrettet norskopplæring for sykepleiere og helsefagarbeidere, tilpasset hverdagen i norsk helsetjeneste.',
    teaches: 'Yrkesrettet norsk for helsesektoren: fagterminologi, pasientkommunikasjon og faglig dokumentasjon',
    timeRequired: 'PT650H',
    courseMode: 'blended',
    audienceType: 'Sykepleiere og helsefagarbeidere',
    // El mismo Short que /sykepleierne (HelsenorskPage lo enseña con VideoKort, fachada).
    video: SYK_SPRAK.video,
    clips: [KLIPP.helsenorskKlassen],
  },
  // «Bli med rundt»: el clip «Hvem vi er», el del fundador y la película entera.
  '/om-oss': { faq: 'published', clips: [KLIPP.hvemViEr, KLIPP.grunnleggeren, FILM] },
  '/kontakt': { kind: 'contacts' },
}

const FAQ_SOURCES = {
  published: () => faqFromPublished(publishedContent?.faq),
  vikar: () => faqFromVikar(VIKAR_SPORSMAL),
}

const buildExtraNodes = (pathname, url) => {
  const extras = EXTRAS[pathname]
  if (!extras) return []
  const nodes = []
  if (extras.kind === 'service') nodes.push(buildServiceNode(extras, url))
  if (extras.kind === 'course') nodes.push(buildCourseNode(extras, url))
  if (extras.kind === 'contacts') nodes.push(...buildContactNodes(url, publishedContent?.contacts))
  if (extras.faq) nodes.push(buildFaqNode(url, FAQ_SOURCES[extras.faq]()))
  if (extras.video) nodes.push(buildVideoNode(url, { id: extras.video.id, name: extras.video.title }))
  if (extras.clips) nodes.push(...extras.clips.map((fil) => buildClipNode(url, fil)))
  return nodes.filter(Boolean)
}

const DEFAULT_SEO = {
  // Antes: «Rekruttering av sykepleiere fra utlandet | …», casi el mismo título que
  // /helse. Search Console (16-08 → 15-11-2026) dice que la portada vive de la
  // marca —`global working` + `globalworking` = 64 de sus 104 clics, posición 6–8—
  // y que las consultas `rekrutter*` ya las sirve /helse (14 impresiones contra 3).
  // Dos páginas peleando por la misma frase se reparten la señal y ninguna sube.
  // La portada se queda con lo que busca quien ya nos nombra (la empresa y la
  // escuela propia) y /helse con «rekruttering av sykepleiere».
  // Portada nueva (diseño del jefe). Base: el <title> y la descripción de
  // design/jefe/global-working-kommuner_7.html, con «rekruttering av
  // helsepersonell» delante: /helse redirige aquí (301) y esa es la consulta
  // que traía.
  title: 'Rekruttering av helsepersonell til kommunen | Global Working',
  description:
    'Global Working rekrutterer faste sykepleiere fra Spania og Frankrike med norsk, helsenorsk og autorisasjon. Kommunen ansetter dem. Ikke et vikarbyrå.',
  pathname: '/',
  image: DEFAULT_IMAGE,
  type: 'website',
}

const SECTION_SEO = {
  rekruttering: {
    // Oculta: sigue funcionando, fuera del menú, del pie y del sitemap. Espejo del prerender.
    robots: 'noindex',
    // "Vår rekrutteringsmodell" habla de nosotros. `hvordan rekruttere helsepersonell` es
    // una búsqueda real, y "Slik ..." es la forma noruega de responder a un "cómo".
    title: 'Slik rekrutterer du helsepersonell fra utlandet | Global Working',
    description:
      'Hvordan rekruttere helsepersonell fra utlandet? Se hele prosessen steg for steg: utvelgelse, opptil 650 timer norsk, autorisasjon og oppfølging frem til første arbeidsdag.',
    pathname: '/vr-rekrutteringsmodell',
    breadcrumbName: 'Rekrutteringsmodell',
    keywords: 'hvordan rekruttere helsepersonell, internasjonal rekruttering, rekruttering av sykepleiere, arbeidsinnvandring',
  },
  'vikar-eller-fast': {
    // Página nueva del diseño del jefe (/helse redirige a la portada, no aquí).
    // Title y descripción de design/jefe/vikar-eller-fast-sykepleier.html.
    title: 'Vikar eller fast sykepleier? Se forskjellen | Global Working',
    description:
      'En fast sykepleier ansettes av kommunen og blir – en vikar leies inn fra et bemanningsbyrå for en periode. Se forskjellen for pasienter, team og økonomi.',
    pathname: '/vikar-eller-fast-sykepleier',
    breadcrumbName: 'Hvorfor fast sykepleier?',
  },
  sykepleierne: {
    // Página nueva del diseño del jefe. Title y descripción de design/jefe/sykepleierne.html.
    title: 'Sykepleierne: språknivå og autorisasjon | Global Working',
    description:
      'Sykepleiere fra Spania og Frankrike med norsk, helsenorsk og norsk autorisasjon fra Helsedirektoratet. Se hvorfor de velger Norge og hva språknivået betyr.',
    pathname: '/sykepleierne',
    breadcrumbName: 'Sykepleierne',
  },
  nyheter: {
    // Artículos y prensa en una sola página (filtro «I media»).
    title: 'Artikler og medieomtale om rekruttering | Global Working',
    description:
      'Artikler fra Global Working om rekruttering av sykepleiere, autorisasjon, språknivå og anskaffelser – og hva mediene skriver om sykepleierne våre.',
    pathname: '/nyheter',
    // Es un índice de artículos, no una página de contenido: CollectionPage.
    schemaType: 'CollectionPage',
    breadcrumbName: 'Nyheter',
    keywords: 'Global Working nyheter, rekruttering nyheter Norge, arbeidsliv Norge',
  },
  talentportalen: {
    // "Talentportalen" es el nombre interno del producto. En Search Console la gente la
    // encuentra buscando `kandidatportalen` (12 apariciones, puesto 7) — o sea, buscan la
    // palabra genérica. El nombre propio se queda, pero detrás de la que se busca.
    // Title y descripción de design/jefe/talentportalen.html.
    title: 'Talentportalen: kandidatportal for kommuner | Global Working',
    description:
      'I Talentportalen ser kommunen sykepleiere som er klare for fast ansettelse – CV, språknivå og video – og inviterer til intervju direkte. Gratis tilgang.',
    pathname: '/talentportalen',
    breadcrumbName: 'Talentportalen',
    keywords: 'kandidatportal, kandidatportalen, talentportalen, tilgjengelige sykepleiere, rekrutteringsportal',
  },
  'om-oss': {
    // Antes apostaba por `rekrutteringsbyrå helse(personell)`, que en Search Console
    // tiene CERO impresiones. Lo que sí hay: 262 impresiones a posición 7,2 y 1 clic
    // (CTR 0,4 %), casi todo búsquedas de marca. Quien busca «Global Working» y ve
    // «Om …» quiere saber si la empresa es seria: eso es lo que dice ahora. Y
    // «byrå» se fue: en noruego suena a bemanningsbyrå, lo contrario de lo que somos.
    title: 'Om Global Working – rekruttering og språkskole siden 2014',
    description:
      'Global Working rekrutterer sykepleiere fra Sør-Europa og lærer dem norsk på egen språkskole i Alicante. Kontor i Oslo, ISO 9001:2015. Ikke et vikarbyrå.',
    pathname: '/om-oss',
    schemaType: 'AboutPage',
    breadcrumbName: 'Om oss',
    keywords: 'om Global Working, rekrutteringsselskap helsepersonell, ISO 9001 rekruttering, språkskole Alicante, internasjonal rekruttering',
  },
  kontakt: {
    // 197 impresiones (con la variante www) y CTR 1,9 %. La gente que llega aquí ya
    // nos busca por nombre —`anette nordskog` sale en Search Console—, así que la
    // descripción nombra a las personas que contestan. Si cambia el equipo en
    // publishedContent.contacts, cambia esto también: es texto, no se genera.
    title: 'Kontakt oss om faste sykepleiere | Global Working',
    description:
      'Snakk med rådgiverne Miriam Svendsen og Gro Anette Nordskog om faste sykepleiere til kommunen. Uforpliktende samtale – svar innen én virkedag.',
    pathname: '/kontakt',
    schemaType: 'ContactPage',
    breadcrumbName: 'Kontakt',
    keywords: 'kontakt Global Working, rekruttering kontakt, samarbeid Norge',
  },
  'spansk-i-alicante': {
    // Oculta: sigue funcionando, fuera del menú, del pie y del sitemap. Espejo del prerender.
    robots: 'noindex',
    // 186 impresiones, CTR 4,3 %, posición 12. `lær spansk i alicante` (pos. 16,6)
    // y `spanski i alicante` (pos. 4, 0 clics) buscan un curso de español, y el
    // título viejo prometía justo eso. El programa es otro: vivir gratis como
    // samtaleassistent en nuestra escuela. Decirlo en el título pierde algún clic
    // equivocado y gana los de quien sí encaja.
    title: 'Spansk i Alicante: bo gratis som samtaleassistent | Global Working',
    description:
      'Bo gratis i Alicante og jobb rundt 15 timer i uken som samtaleassistent på vår språkskole. Resten av tiden er din – til spanskkurs, jobb eller studier.',
    pathname: '/spansk-i-alicante',
    breadcrumbName: 'Spansk i Alicante',
    keywords: 'spansk i Alicante, lær spansk i Alicante, bli samtaleassistent, bo gratis Alicante, språkopphold Spania',
  },
  'spansk-i-alicante-hvorfor': {
    // Oculta: sigue funcionando, fuera del menú, del pie y del sitemap. Espejo del prerender.
    robots: 'noindex',
    title: 'Hvorfor finnes Spansk i Alicante? | Global Working Norge',
    description:
      'Lær hvorfor Spansk i Alicante er en viktig del av Global Working sin forberedelse av fagfolk til jobb i Norge.',
    pathname: '/spansk-i-alicante/hvorfor',
    breadcrumbName: 'Hvorfor Spansk i Alicante',
    parentSection: 'spansk-i-alicante',
    keywords: 'hvorfor Spansk i Alicante, språkforberedelse fagfolk, Global Working Alicante',
  },
  'spansk-i-alicante-livet-som-student': {
    // Oculta: sigue funcionando, fuera del menú, del pie y del sitemap. Espejo del prerender.
    robots: 'noindex',
    title: 'Livet som student i Alicante | Global Working Norge',
    description:
      'Slik er hverdagen for kandidatene våre i Alicante: undervisning, helsenorsk, samtaleassistenter og sosialt fellesskap.',
    pathname: '/spansk-i-alicante/livet-som-student',
    breadcrumbName: 'Livet som student',
    parentSection: 'spansk-i-alicante',
    keywords: 'livet som student Alicante, hverdagen i Alicante, helsenorsk, samtaleassistenter, sosialt fellesskap',
  },
  'spansk-i-alicante-helsenorsk': {
    // La consulta con más impresiones fuera de la marca: `helsenorsk`, 165
    // impresiones, posición 10,9, CTR 3,6 %. El título viejo tenía 71 caracteres y
    // Google lo cortaba. Ahora cabe, y añade `norskkurs for helsepersonell` (pos.
    // 28,8) y `norsk for helsepersonell` (pos. 24,3), que llegan aquí sin título que
    // las nombre. La descripción abre definiendo qué es helsenorsk (Semrush, pos. 17)
    // y luego dice dónde se enseña y quién enseña.
    title: 'Helsenorsk – norskkurs for helsepersonell | Global Working',
    description:
      'Helsenorsk er norsk for helsepersonell, undervist av sykepleiere som har jobbet i Norge. Inngår i opptil 650 timer norsk på vår språkskole i Alicante.',
    pathname: '/spansk-i-alicante/helsenorsk',
    breadcrumbName: 'Helsenorsk',
    parentSection: 'spansk-i-alicante',
    keywords: 'helsenorsk, helsenorsk kurs, norskkurs for helsepersonell, norsk for helsepersonell, norskkurs for helseassistenter, helsenorsk Alicante',
  },
  personvern: {
    title: 'Personvern | Global Working Norge',
    description:
      'Les hvordan Global Working Norge behandler personopplysninger, formål, lagringstid og dine rettigheter.',
    pathname: '/personvern',
    breadcrumbName: 'Personvern',
  },
  kvalitetspolicy: {
    title: 'Kvalitetspolicy | Global Working Norge',
    description:
      'Kvalitetspolicyen til Global Working: våre forpliktelser overfor kunder og kandidater, og ISO 9001:2015-sertifiseringen fra TÜV NORD CERT.',
    pathname: '/kvalitetspolicy',
    breadcrumbName: 'Kvalitetspolicy',
  },
  vilkar: {
    // Oculta: sigue funcionando, fuera del menú, del pie y del sitemap. Espejo del prerender.
    robots: 'noindex',
    title: 'Vilkår | Global Working Norge',
    description:
      'Vilkår for bruk av nettstedet og tjenester fra Global Working Norge, inkludert ansvar og kontaktinformasjon.',
    pathname: '/vilkar',
    breadcrumbName: 'Vilkår',
  },
  cookies: {
    // Oculta: sigue funcionando, fuera del menú, del pie y del sitemap. Espejo del prerender.
    robots: 'noindex',
    title: 'Informasjonskapsler | Global Working Norge',
    description:
      'Informasjon om hvilke cookies vi bruker, hvorfor vi bruker dem og hvordan du kan administrere samtykke.',
    pathname: '/cookies',
    breadcrumbName: 'Informasjonskapsler',
  },
  tilgjengelighet: {
    title: 'Tilgjengelighetserklæring | Global Working Norge',
    description:
      'Slik jobber Global Working med universell utforming av globalworking.no: hva vi har gjort, kjente begrensninger og hvordan du sier fra.',
    pathname: '/tilgjengelighet',
    breadcrumbName: 'Tilgjengelighet',
  },
}

const NOT_FOUND_SEO = {
  title: 'Siden ble ikke funnet | Global Working Norge',
  description: 'Siden du lette etter finnes ikke.',
  pathname: '/',
}

const ensureMeta = (attr, key, value) => {
  const selector = `meta[${attr}="${key}"]`
  let el = document.head.querySelector(selector)

  if (!value) {
    if (el) el.remove()
    return
  }

  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }

  el.setAttribute('content', value)
}

const getCanonicalUrl = (pathname = '/') => {
  const normalized = pathname && pathname !== '/' ? pathname.replace(/\/+$/, '') || '/' : '/'
  return `${SITE_URL}${normalized}`
}

const setCanonical = (url) => {
  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', url)
}

const setPageSEO = ({
  title,
  description,
  pathname = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  robots,
}) => {
  document.title = title
  ensureMeta('name', 'description', description)
  ensureMeta('property', 'og:type', type)
  ensureMeta('property', 'og:url', getCanonicalUrl(pathname))
  ensureMeta('property', 'og:title', title)
  ensureMeta('property', 'og:description', description)
  ensureMeta('property', 'og:image', image)
  ensureMeta('name', 'twitter:card', 'summary')
  ensureMeta('name', 'twitter:title', title)
  ensureMeta('name', 'twitter:description', description)
  ensureMeta('name', 'twitter:image', image)
  ensureMeta('name', 'robots', robots)
  setCanonical(getCanonicalUrl(pathname))
}

const clearJsonLd = (id) => {
  const old = document.getElementById(id)
  if (old) old.remove()
}

const setJsonLd = (id, payload) => {
  clearJsonLd(id)
  const script = document.createElement('script')
  script.id = id
  script.type = 'application/ld+json'
  script.textContent = JSON.stringify(payload)
  document.head.appendChild(script)
}

/** Un solo <script> con todos los nodos y sus relaciones. */
const setGraph = (nodes) => setJsonLd('page-schema', buildGraphObject(nodes))

/**
 * Ahora todo va en UN solo <script id="page-schema">, el del `@graph`. Los
 * otros tres ids son de cuando cada cosa tenía su propio bloque; se siguen
 * limpiando porque esto es una SPA: al navegar de /helse a /om-oss sin recargar
 * no hay head nuevo, y un nodo que no se borre se queda describiendo la página
 * anterior. Si alguna vez quedó uno de los antiguos en el DOM, esto lo barre.
 */
const clearAllDynamicSchemas = () => {
  clearJsonLd('page-schema')
  clearJsonLd('news-article-schema')
  clearJsonLd('breadcrumb-schema')
  clearJsonLd('home-videos-schema')
}

export function setDefaultSEO() {
  setPageSEO(DEFAULT_SEO)
  clearAllDynamicSchemas()

  // Espejo del grafo de la portada en el prerender: entidades, WebPage, migas
  // y las seis preguntas visibles (SPORSMAL de src/data/jefe/forside.js).
  const url = `${SITE_URL}/`
  const extraNodes = [buildFaqNode(url, faqFromForside(FORSIDE_SPORSMAL))].filter(Boolean)
  setGraph([
    ...buildEntityNodes(),
    buildWebPageNode({
      title: DEFAULT_SEO.title,
      description: DEFAULT_SEO.description,
      url,
      extraNodes,
    }),
    buildBreadcrumbNode([{ name: 'Forside', url }], url),
    ...extraNodes,
  ])
}

export function setSectionSEO(sectionRoute) {
  const page = SECTION_SEO[sectionRoute]
  if (!page) {
    setDefaultSEO()
    return
  }

  setPageSEO(page)
  if (page.keywords) {
    ensureMeta('name', 'keywords', page.keywords)
  }
  clearAllDynamicSchemas()

  const url = getCanonicalUrl(page.pathname)

  const breadcrumbItems = [{ name: 'Forside', url: SITE_URL }]
  if (page.parentSection) {
    const parent = SECTION_SEO[page.parentSection]
    if (parent) {
      breadcrumbItems.push({
        name: parent.breadcrumbName,
        url: getCanonicalUrl(parent.pathname),
      })
    }
  }
  breadcrumbItems.push({ name: page.breadcrumbName, url })

  const extraNodes = buildExtraNodes(page.pathname, url)
  setGraph([
    ...buildEntityNodes(),
    buildWebPageNode({
      title: page.title,
      description: page.description,
      url,
      type: page.schemaType,
      extraNodes,
    }),
    buildBreadcrumbNode(breadcrumbItems, url),
    ...extraNodes,
  ])
}

export function setNotFoundSEO(pathname = '/') {
  setPageSEO({
    ...NOT_FOUND_SEO,
    pathname,
    robots: 'noindex, nofollow',
  })
  clearAllDynamicSchemas()
}

export function setArticleSEO(article) {
  const url = `${SITE_URL}/nyheter/${article.slug}`
  // Con el sufijo de marca solo si el title completo cabe en 60 caracteres.
  // Espejo de injectArticleMeta en el prerender.
  const title = withSuffix(article.seoTitle || article.title)
  const description = article.seoDescription || article.excerpt
  const rawImage = article.coverImage || DEFAULT_IMAGE
  const image = rawImage.startsWith('/') ? `${SITE_URL}${rawImage}` : rawImage

  setPageSEO({
    title,
    description,
    pathname: `/nyheter/${article.slug}`,
    image,
    type: 'article',
  })
  clearAllDynamicSchemas()

  const crumbs = [
    { name: 'Forside', url: SITE_URL },
    { name: 'Nyheter', url: `${SITE_URL}/nyheter` },
    { name: article.title, url },
  ]

  setGraph([
    ...buildEntityNodes(),
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      name: title,
      description,
      url,
      inLanguage: 'nb-NO',
      isPartOf: { '@id': WEBSITE_ID },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      primaryImageOfPage: { '@type': 'ImageObject', url: image },
      mainEntity: { '@id': `${url}#article` },
    },
    // Autor: el fundador (Person) si el frontmatter dice «Pablo Lanza».
    buildArticleNode({ article, url, description, image }),
    buildBreadcrumbNode(crumbs, url),
  ])
}
