import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import publishedContent from '../src/data/publishedContent.js'
import siteContent from '../src/data/siteContent.js'
import { deepMergeContent } from '../src/lib/contentMappers.js'
import { escapeHtml as esc, richTextToHtml, markdownTextToHtml, articleToHtml } from '../src/lib/staticHtml.js'
import { sortNews } from '../src/lib/newsOrder.js'
// Textos de las páginas con el diseño del jefe: el HTML estático sale de los
// mismos archivos de datos que pinta React (src/data/jefe/*.js).
import * as jefeForside from '../src/data/jefe/forside.js'
import * as jefeVikar from '../src/data/jefe/vikar-eller-fast.js'
import * as jefeSykepleierne from '../src/data/jefe/sykepleierne.js'
import * as jefeTalentportalen from '../src/data/jefe/talentportalen.js'
import * as jefeNyheter from '../src/data/jefe/nyheter.js'
import { KONTAKT as JEFE_KONTAKT } from '../src/data/jefe/felles.js'
import { KLIPP, FILM } from '../src/data/jefe/videoklipp.js'
import * as jefeKontakt from '../src/data/jefe/kontakt.js'
import { OM_OSS } from '../src/data/jefe/om-oss.js'
// Los nodos JSON-LD salen del mismo módulo que usa src/lib/seo.js: una sola
// fuente para el grafo que lee Google y el que pone el navegador.
import {
  SITE_URL,
  DEFAULT_IMAGE,
  ORG_ID,
  WEBSITE_ID,
  FOUNDER_NAME,
  FOUNDER_TITLE,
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
  buildWebPageNode as buildWebPageNodeShared,
  buildArticleNode,
  buildGraphObject,
  withSuffix,
  MAX_TITLE,
} from '../src/lib/schemaGraph.js'

const DIST_DIR = path.resolve('dist')
const INDEX_PATH = path.join(DIST_DIR, 'index.html')
const NEWS_DIR = path.resolve('src/content/news')
const content = deepMergeContent(siteContent, publishedContent)

// ── Nodos por ruta ───────────────────────────────────────────────────────────
// `extras` de cada ruta: `kind` (service, course, contacts), `faq` (de dónde
// salen las preguntas VISIBLES de esa página) y `video` (Short con VideoLightbox).
// Espejo de EXTRAS en src/lib/seo.js.
const entityNodes = buildEntityNodes

const FAQ_SOURCES = {
  published: () => faqFromPublished(publishedContent?.faq),
  forside: () => faqFromForside(jefeForside.SPORSMAL),
  vikar: () => faqFromVikar(jefeVikar.SPORSMAL),
}

const contactPeople = () => (Array.isArray(content.contacts) ? content.contacts : []).filter((p) => p && p.name)

/** Preguntas en texto plano para la FAQPage (y para el HTML de /om-oss). */
const faqItems = () => FAQ_SOURCES.published().filter((i) => i.q && i.a)

const buildExtraNodes = (route, url) => {
  const extras = route.extras
  if (!extras) return []
  const nodes = []
  if (extras.kind === 'service') nodes.push(buildServiceNode(extras, url))
  if (extras.kind === 'course') nodes.push(buildCourseNode(extras, url))
  if (extras.kind === 'contacts') nodes.push(...buildContactNodes(url, contactPeople()))
  if (extras.faq) nodes.push(buildFaqNode(url, FAQ_SOURCES[extras.faq]()))
  if (extras.video) {
    const video = buildVideoNode(url, { id: extras.video.id, name: extras.video.title })
    if (!video) throw new Error(`prerender: el vídeo ${extras.video.id} de ${url} no tiene uploadDate en siteContent.homeVideos.`)
    nodes.push(video)
  }
  // Clips propios (MP4 en public/assets/media/video): un VideoObject por clip.
  if (extras.clips) {
    for (const fil of extras.clips) {
      const node = buildClipNode(url, fil)
      if (!node) throw new Error(`prerender: el clip ${fil?.slug} de ${url} no tiene lastetOpp.`)
      nodes.push(node)
    }
  }
  return nodes.filter(Boolean)
}

// ── Cuerpo completo de las páginas de servicio ──────────────────────────────
// Antes el HTML estático de /helse, /vr-rekrutteringsmodell y /talentportalen
// era UN párrafo escrito a mano (180–280 palabras con la nav). Las fases, las
// cifras, los pasos y la explicación del modelo solo existían después de
// JavaScript, o sea nunca para GPTBot, ClaudeBot o PerplexityBot, y para
// Google solo en la segunda pasada. /vr-rekrutteringsmodell ni siquiera está
// indexada.
//
// Cada sección sale de la MISMA clave de contenido que lee el componente de
// React, en el mismo orden en que la pinta la página. Nada se escribe acá: si
// alguien cambia un texto en publishedContent, cambia la web y cambia esto.
//
// Los testimonios de GodeGrunner no se escriben aquí. Los tres que había no
// eran reales y se quitaron de los datos el 25/11/2026; si vuelven testimonios
// verificados, que se añadan aquí también.
const section = (heading, inner) => (inner ? `<section><h2>${esc(heading)}</h2>${inner}</section>` : '')

const listOf = (items, render, tag = 'ul') => {
  const lis = (Array.isArray(items) ? items : []).filter(Boolean).map(render).filter(Boolean)
  return lis.length ? `<${tag}>${lis.map((li) => `<li>${li}</li>`).join('')}</${tag}>` : ''
}

/** Lo que pinta <PageHero /> debajo del título: su bajada. */
const heroLead = (key) => richTextToHtml(content[key]?.description)

/** <GodeGrunner />, sin los testimonios (ver arriba). */
const godeGrunnerHtml = () => {
  const c = content.godeGrunner || {}
  const link = c.articleLink && c.articleLinkLabel
    ? `<p><a href="${esc(c.articleLink)}">${esc(c.articleLinkLabel)}</a></p>`
    : ''
  return section(c.heading, `${richTextToHtml(c.description)}${link}`)
}

const rekrutteringSections = () => {
  const hva = content.hvaGjor || {}
  const comp = content.rekrutteringComp || {}
  const collab = content.rekrutteringCollab || {}
  return [
    heroLead('rekrutteringHero'),
    section(hva.heading, [
      richTextToHtml(hva.description),
      listOf(hva.services, (s) => `<h3>${esc(s.title)}</h3>${richTextToHtml(s.description)}`),
    ].join('')),
    section(comp.heading, [
      comp.badge ? `<p>${esc(comp.badge)}</p>` : '',
      listOf(comp.steps, (s) => (s.title ? `${esc(s.title)}${s.description ? `: ${esc(s.description)}` : ''}` : ''), 'ol'),
      // p1–p3 pasan por <MarkdownText />: traen sus propios ## y listas.
      ...['p1', 'p2', 'p3'].map((k) => markdownTextToHtml(comp[k])),
    ].join('')),
    section(collab.heading, ['p1', 'p2', 'p3'].map((k) => richTextToHtml(collab[k])).join('')),
    godeGrunnerHtml(),
  ].join('')
}

// ── Páginas con el diseño del jefe ──────────────────────────────────────────
// Su texto vive en src/data/jefe/*.js, en objetos con la forma que necesita
// cada página. Aquí se recorren en el orden en que están escritos (que es el
// orden de la página) y se saca TODO el texto visible: `tittel` de cada bloque
// como <h2>, títulos de tarjetas como <h3>, el resto como párrafos, y los
// trozos con enlace como <a>. Las claves que no son texto visible (rutas de
// imágenes, alt, iconos, clases) se saltan. Así el HTML estático no se puede
// quedar atrás del que pinta React: es el mismo archivo.
const JEFE_IKKE_TEKST = new Set([
  'href', 'src', 'srcSet', 'alt', 'ikon', 'bilde', 'foto', 'width', 'height', 'stil', 'klasse', 'c',
  'medie', 'objectPosition', 'video', 'url', 'id', 'label', 'svgTittel', 'svgBeskrivelse', 'kolonner',
  'chipsLabel', 'brodsmule', 'ny', 'r', 'cx', 'cy',
  // La cifra partida (forside BIDRAG.fakta[].oppdelt) repite `tall`: no se lee dos veces.
  'oppdelt',
  // Datos de los clips de vídeo (videoklipp.js): ni el slug, ni la duración, ni la
  // transcripción (esa va en el VideoObject del JSON-LD) son texto de la página.
  'slug', 'varighet', 'lastetOpp', 'transkripsjon', 'poster',
  // Número de paso («01», «02»): el <ol> ya lo numera.
  'nr',
])
const isTekstDel = (p) => p && typeof p === 'object' && !Array.isArray(p)
  && ['t', 'a', 'b', 'i', 's', 'br'].some((k) => k in p)
const tekstDeler = (deler) => deler.map((p) => {
  if (typeof p === 'string') return esc(p)
  if (p.br) return ' '
  if (p.a != null) return `<a href="${esc(p.href)}">${esc(p.a)}</a>`
  return esc(p.t ?? p.b ?? p.i ?? p.s ?? '')
}).join('')

const jefeTilHtml = (node, key = '', dybde = 0) => {
  if (node == null || JEFE_IKKE_TEKST.has(key)) return ''
  if (typeof node === 'string') {
    // Fuera lo que no se lee: vacío, posiciones de imagen («50% 40%»), rutas y URLs sueltas.
    if (!node.trim() || /^[\d.]+% [\d.]+%$/.test(node) || /^(\/|https?:|#|mailto:|tel:)\S*$/.test(node)) return ''
    if (key === 'tittel') return dybde <= 1 ? `<h2>${esc(node)}</h2>` : `<h3>${esc(node)}</h3>`
    return `<p>${esc(node)}</p>`
  }
  if (typeof node !== 'object') return ''
  if (Array.isArray(node)) {
    if (node.length > 0 && node.every((p) => typeof p === 'string' || isTekstDel(p)) && node.some(isTekstDel)) {
      return `<p>${tekstDeler(node)}</p>`
    }
    return node.map((n) => jefeTilHtml(n, key === 'tittel' ? '' : key, dybde + 1)).join('')
  }
  // Un botón o enlace suelto: { href, label }.
  if (typeof node.href === 'string' && typeof node.label === 'string') {
    return `<p><a href="${esc(node.href)}">${esc(node.label)}</a></p>`
  }
  return Object.entries(node).map(([k, v]) => jefeTilHtml(v, k, dybde + 1)).join('')
}

/** h1 del hero de una página del jefe: «tittel» + «tittelUthevet». */
const jefeH1 = (hero) => [hero.tittel, hero.tittelUthevet].filter(Boolean).join(' ')

/** Cuerpo de una página del jefe: el hero sin su título y luego cada bloque. */
const jefeSider = (modul, utelat = []) => () => {
  const { HERO, ...resten } = modul
  const hero = HERO
    ? jefeTilHtml({ kicker: HERO.kicker, ingress: HERO.ingress, ingressUthevet: HERO.ingressUthevet, knapper: HERO.knapper }, '', 1)
    : ''
  return hero + Object.entries(resten)
    .filter(([navn, verdi]) => !utelat.includes(navn) && typeof verdi === 'object')
    .map(([, verdi]) => `<section>${jefeTilHtml(verdi, '', 0)}</section>`)
    .join('')
    .replace(/<section><\/section>/g, '')
}

/** El bloque «Kontakt» que cierran todas las páginas del jefe. */
const jefeKontaktHtml = (k = JEFE_KONTAKT) => {
  const v = { ...JEFE_KONTAKT, ...k }
  return `<section><h2>${esc(v.tittel)}</h2><p>${esc(v.tekst)}</p><p>${v.knapper.map((b) => `<a href="${esc(b.href)}">${esc(b.label)}</a>`).join(' · ')}</p><p>${esc(v.firma)}, ${esc(v.adresse)}</p></section>`
}

// /om-oss: la cita del fundador que pinta <OmOss />, firmada con nombre y
// cargo. Es lo que hace visible a Pablo Lanza en el HTML estático; el nodo
// `Person` del grafo dice lo mismo para las máquinas.
const omOssFounderHtml = () => {
  const quote = content.omOssComp?.blockquote?.text
  const signature = `${FOUNDER_NAME}, ${FOUNDER_TITLE}`
  return quote
    ? `<blockquote><p>${esc(quote)}</p><footer>${esc(signature)}</footer></blockquote>`
    : `<p>${esc(signature)}</p>`
}


// /om-oss: lo que pinta OmOssPage, de las mismas claves de contenido (omOssComp,
// omOssTeam, omOssOffices). Los miembros del equipo no van: nombres y fotos de
// personas que la empresa aún tiene que confirmar para la web noruega.
const omOssSections = () => {
  const om = content.omOssComp || {}
  const team = content.omOssTeam || {}
  const off = content.omOssOffices || {}
  const intervju = OM_OSS.intervjuLenke
  return [
    section(om.heading, [
      richTextToHtml(om.p1),
      richTextToHtml(om.p2),
      omOssFounderHtml(),
      `<p><a href="${esc(intervju.href)}">${esc(intervju.label)}</a></p>`,
      listOf(om.stats, (st) => `${esc(st.value)}: ${esc(st.label)}`),
      listOf(om.values, (v) => `<strong>${esc(v.title)}</strong>: ${esc(v.desc)}`),
    ].join('')),
    section(team.heading, [
      team.description ? `<p>${esc(team.description)}</p>` : '',
      team.videoHeading ? `<p>${esc(team.videoHeading)}</p>` : '',
    ].join('')),
    section(off.heading, [
      richTextToHtml(off.description),
      off.officeName ? `<p>${esc(off.officeName)}: ${esc(off.officeAddress)}</p>` : '',
    ].join('')),
  ].join('')
}

// /spansk-i-alicante/helsenorsk: todas las secciones de content.helsenorsk en el
// orden en que las pinta HelsenorskPage. `...Title` abre una sección, `...P1…P4`
// son sus párrafos, `...Items` su lista y `...ListIntro` la frase que la presenta.
// Las claves de imagen, de botón y del hero (que ya salen como h1/descripción) se saltan.
const helsenorskSections = () => {
  const h = content.helsenorsk || {}
  const out = []
  let open = false
  const close = () => { if (open) out.push('</section>'); open = false }
  for (const [k, v] of Object.entries(h)) {
    if (/^(hero|breadcrumb)/.test(k) || /(Image|Label|Button)/.test(k)) continue
    if (k === 'heroSubtitle') continue
    if (/Title$/.test(k) && typeof v === 'string') {
      close()
      out.push(`<section><h2>${esc(v)}</h2>`)
      open = true
    } else if (/P\d$|ListIntro$/.test(k) && typeof v === 'string') {
      out.push(`<p>${esc(v)}</p>`)
    } else if (/Items$/.test(k)) {
      out.push(listOf(v, (i) => esc(i)))
    }
  }
  close()
  return `<p>${esc(h.heroSubtitle || '')}</p>` + out.join('')
}

// /kontakt: lo que pinta KontaktPage (src/data/jefe/kontakt.js + contacts y
// kontaktComp de useContent). «Teamet bak» no va: nombres y fotos del equipo
// pendientes de confirmar por la empresa (ver el PENDIENTE en kontakt.js).
const kontaktSections = () => {
  const { HERO, STEG, BEVIS, SPORSMAL, KONTOR, GENERELL } = jefeKontakt
  const kc = content.kontaktComp || {}
  const off = content.omOssOffices || {}
  return [
    jefeTilHtml({ ingress: HERO.ingress, knapper: HERO.knapper }, '', 1),
    `<section>${jefeTilHtml(STEG, '', 0)}</section>`,
    `<section>${jefeTilHtml(BEVIS, '', 0)}</section>`,
    buildContactsBody(),
    `<p>E-post: ${esc(GENERELL.epost.label)}. Telefon: ${esc(GENERELL.telefon.label)}.</p>`,
    `<section>${jefeTilHtml(SPORSMAL, '', 0)}</section>`,
    section(off.heading, [
      `<p>Oslo: ${esc(KONTOR.oslo.navn)}, ${esc(KONTOR.oslo.adresse)}</p>`,
      kc.officeTitle ? `<p>${esc(kc.officeTitle)}: ${esc(kc.officeAddress)}</p>` : '',
    ].join('')),
  ].join('')
}

// ── Portada ──────────────────────────────────────────────────────────────────
// No está en ROUTES (sale de index.html). TIENEN que ser los de DEFAULT_SEO en
// seo.js y los de index.html; check-seo-sync compara los tres.
const HOME_TITLE = 'Rekruttering av helsepersonell til kommunen | Global Working'
const HOME_DESCRIPTION = 'Global Working rekrutterer faste sykepleiere fra Spania og Frankrike med norsk, helsenorsk og autorisasjon. Kommunen ansetter dem. Ikke et vikarbyrå.'

const ROUTES = {
  '/vr-rekrutteringsmodell': {
    // Oculta (noindex): fuera del menú y del sitemap. Espejo de seo.js.
    robots: 'noindex',
    title: 'Slik rekrutterer du helsepersonell fra utlandet | Global Working',
    description: 'Hvordan rekruttere helsepersonell fra utlandet? Se hele prosessen steg for steg: utvelgelse, opptil 650 timer norsk, autorisasjon og oppfølging frem til første arbeidsdag.',
    keywords: 'hvordan rekruttere helsepersonell, internasjonal rekruttering, rekruttering av sykepleiere, arbeidsinnvandring',
    breadcrumbName: 'Rekrutteringsmodell',
    // Corregido contra el contenido publicado: decía «opp til B2-nivå» para TODOS
    // (el artículo de evaluación dice que el mínimo es aprobar el B1) y hablaba de
    // «universiteter» que no aparecen en ningún otro sitio de la web.
    bodyExtra: '<h2>Slik fungerer rekrutteringsprosessen</h2><p>Global Workings rekrutteringsmodell er bygd opp i fire faser: utvelgelse av kandidater, språklig og faglig forberedelse på vår egen språkskole, dokumenthåndtering og autorisasjon, og oppfølging etter oppstart i Norge. Kandidatene kommer hovedsakelig fra Spania, Italia og Frankrike. De får opptil 650 undervisningstimer i norsk, må bestå B1-eksamen og kan nå opp mot B2 når rollen krever det. Opplæringen tar 5 måneder fysisk i Alicante, 7 måneder kombinert eller 9 måneder nettbasert.</p><p>Arbeidsgiveren intervjuer så mange kandidater den ønsker, uten forpliktelse, og ansetter kandidaten direkte. Global Working er ikke et vikarbyrå og har ikke arbeidsgiveransvar.</p>',
    sections: rekrutteringSections,
    related: ['/vikar-eller-fast-sykepleier', '/sykepleierne', '/talentportalen', 'news:hvordan-lykkes', 'news:rekrutteringspartner'],
    extras: {
      kind: 'service',
      name: 'Rekruttering av helsepersonell fra utlandet',
      serviceType: 'Internasjonal rekruttering',
      summary: 'Utvelgelse, språklig og faglig kvalifisering, autorisasjon og oppfølging frem til første arbeidsdag i Norge.',
      audienceType: 'Norske arbeidsgivere',
    },
  },
  '/vikar-eller-fast-sykepleier': {
    // Página nueva del diseño del jefe (/helse redirige a la portada, no aquí).
    // Title y descripción: los del <title> y el meta description de
    // design/jefe/vikar-eller-fast-sykepleier.html. Espejo de seo.js.
    title: 'Vikar eller fast sykepleier? Se forskjellen | Global Working',
    description: 'En fast sykepleier ansettes av kommunen og blir – en vikar leies inn fra et bemanningsbyrå for en periode. Se forskjellen for pasienter, team og økonomi.',
    breadcrumbName: 'Hvorfor fast sykepleier?',
    h1: jefeH1(jefeVikar.HERO),
    sections: jefeSider(jefeVikar),
    kontaktBody: true,
    related: ['/sykepleierne', '/talentportalen', 'news:vaga', 'news:sor-fron-intervju', 'news:rekrutteringsbyra-eller-bemanningsbyra'],
    extras: {
      kind: 'service',
      name: 'Rekruttering av faste sykepleiere til kommunen',
      serviceType: 'Rekruttering av helsepersonell',
      summary: 'Vi velger ut, lærer opp og følger opp sykepleiere fra Spania og Frankrike som kommunen ansetter i fast stilling – ikke vikarer.',
      audienceType: 'Norske kommuner',
      // Las cinco preguntas visibles de «Det kommunene spør om».
      faq: 'vikar',
      // El clip «Global Working er ikke et vikarbyrå» (StilleKlipp en «behov»).
      clips: [KLIPP.ikkeVikarbyra],
    },
  },
  '/sykepleierne': {
    // Página nueva del diseño del jefe. Title y descripción de
    // design/jefe/sykepleierne.html. Espejo de seo.js.
    title: 'Sykepleierne: språknivå og autorisasjon | Global Working',
    description: 'Sykepleiere fra Spania og Frankrike med norsk, helsenorsk og norsk autorisasjon fra Helsedirektoratet. Se hvorfor de velger Norge og hva språknivået betyr.',
    breadcrumbName: 'Sykepleierne',
    h1: jefeH1(jefeSykepleierne.HERO),
    sections: jefeSider(jefeSykepleierne, ['KONTAKT_SYK']),
    // El cierre de la página es la variante del bloque «Kontakt» (con la
    // Talentportalen dentro): se escribe una vez, como en /talentportalen.
    kontaktBody: jefeSykepleierne.KONTAKT_SYK,
    related: ['/vikar-eller-fast-sykepleier', '/talentportalen', 'news:autorisasjon-sykepleiere-eu', 'news:praktisk-norsk', 'news:evaluere-norsk-spraak'],
    // El Short de la profesora de noruego (sección #b1, VideoLightbox) y los tres
    // clips propios: «Hør dem selv» y los dos de «Klasserommet».
    extras: { video: jefeSykepleierne.SPRAK.video, clips: [KLIPP.hvordanErNorsken, KLIPP.helsenorskKlassen, KLIPP.samtaleassistent] },
  },
  '/nyheter': {
    schemaType: 'CollectionPage',
    // Artículos y prensa en una sola página (filtro «I media»). Espejo de seo.js.
    title: 'Artikler og medieomtale om rekruttering | Global Working',
    description: 'Artikler fra Global Working om rekruttering av sykepleiere, autorisasjon, språknivå og anskaffelser – og hva mediene skriver om sykepleierne våre.',
    h1: jefeH1(jefeNyheter.HERO),
    // La prensa va como enlaces rastreables, de la misma lista MEDIA que pinta
    // React (src/data/jefe/forside.js), con su etiqueta de pago o de anunciante.
    sections: () => jefeTilHtml({ ingress: jefeNyheter.HERO.ingress }) + jefeMediaHtml(jefeForside.MEDIA, jefeNyheter.MEDIE.anker),
    kontaktBody: true,
    keywords: 'Global Working nyheter, rekruttering nyheter Norge, arbeidsliv Norge',
    breadcrumbName: 'Nyheter',
    // Sin `bodyExtra` a mano: la lista se genera de los .md reales (ver
    // `newsIndex`). La que había aquí estaba escrita a mano con cuatro
    // enlaces, y DOS apuntaban a slugs que ya no existen
    // (`evaluering-sprakniva`, `sor-fron-integrasjon`): el índice de noticias
    // mandaba a los rastreadores a dos páginas muertas y se callaba las ocho
    // vivas. Una lista escrita a mano de algo que ya está en disco solo puede
    // acabar desfasada; esta no puede.
    newsIndex: true,
  },
  '/talentportalen': {
    // Diseño del jefe: title y descripción de design/jefe/talentportalen.html.
    // El cuerpo sale de src/data/jefe/talentportalen.js. Espejo de seo.js.
    title: 'Talentportalen: kandidatportal for kommuner | Global Working',
    description: 'I Talentportalen ser kommunen sykepleiere som er klare for fast ansettelse – CV, språknivå og video – og inviterer til intervju direkte. Gratis tilgang.',
    keywords: 'kandidatportal, kandidatportalen, talentportalen, tilgjengelige sykepleiere, rekrutteringsportal',
    breadcrumbName: 'Talentportalen',
    h1: jefeH1(jefeTalentportalen.HERO),
    sections: jefeSider(jefeTalentportalen, ['KONTAKT_TAL']),
    kontaktBody: jefeTalentportalen.KONTAKT_TAL,
    related: ['/vikar-eller-fast-sykepleier', '/sykepleierne', 'news:kandidatportal-lansert'],
    // Espejo de EXTRAS['/talentportalen'] en seo.js.
    extras: {
      kind: 'service',
      name: 'Talentportalen',
      serviceType: 'Kandidatportal for rekruttering av helsepersonell',
      summary: 'Talentportalen: se sykepleiere som er klare for fast ansettelse, les profiler med språknivå og video, og inviter til intervju direkte. Gratis for alle kommuner.',
      audienceType: 'Norske arbeidsgivere',
    },
  },
  '/om-oss': {
    schemaType: 'AboutPage',
    // 262 impresiones, 1 clic (CTR 0,4 %): búsquedas de marca que no encontraban
    // lo que buscaban, que es saber si la empresa es seria. «byrå» fuera: suena a
    // bemanningsbyrå. Espejo de seo.js.
    title: 'Om Global Working – rekruttering og språkskole siden 2014',
    description: 'Global Working rekrutterer sykepleiere fra Sør-Europa og lærer dem norsk på egen språkskole i Alicante. Kontor i Oslo, ISO 9001:2015. Ikke et vikarbyrå.',
    keywords: 'om Global Working, rekrutteringsselskap helsepersonell, ISO 9001 rekruttering, språkskole Alicante, internasjonal rekruttering',
    breadcrumbName: 'Om oss',
    // Los porcentajes del equipo y la certificación salen de omOssComp en
    // publishedContent: es lo que pinta /om-oss después de JavaScript.
    // El cuerpo sale de omOssComp / omOssTeam / omOssOffices (omOssSections): es
    // lo que pinta /om-oss después de JavaScript, con la cita del fundador.
    sections: omOssSections,
    related: ['/vikar-eller-fast-sykepleier', '/sykepleierne', 'news:pablo-intervju'],
    // El <FAQ /> de esta página solo existe después de que corra React. Las seis
    // preguntas —incluida «Hva koster det å bruke Global Working?»— son
    // exactamente lo que escribe en el buscador quien tiene que fichar
    // enfermeras, y hasta ahora ni Googlebot en su pasada de HTML ni GPTBot,
    // ClaudeBot o PerplexityBot (que no ejecutan JavaScript) veían una sola
    // palabra. `faqBody` las escribe en el HTML estático y `extras` las declara
    // como FAQPage. El texto es el mismo que pinta la web: sale de
    // src/data/publishedContent.js, no se reescribe aquí.
    faqBody: true,
    // El h1 que pinta OmOssPage (omOssHero.h1), no el title.
    h1: content.omOssHero?.h1,
    // «Bli med rundt»: el clip «Hvem vi er», el del fundador y la película
    // entera, todos MP4 propios con fecha de subida (videoklipp.js).
    extras: { faq: 'published', clips: [KLIPP.hvemViEr, KLIPP.grunnleggeren, FILM] },
  },
  '/kontakt': {
    schemaType: 'ContactPage',
    // La gente llega buscando nombres (`anette nordskog`): la descripción nombra
    // a quien contesta. Espejo de seo.js; si cambia `contacts`, cambiar esto.
    title: 'Kontakt oss om faste sykepleiere | Global Working',
    description: 'Snakk med rådgiverne Miriam Svendsen og Gro Anette Nordskog om faste sykepleiere til kommunen. Uforpliktende samtale – svar innen én virkedag.',
    keywords: 'kontakt Global Working, rekruttering kontakt, samarbeid Norge',
    breadcrumbName: 'Kontakt',
    // El h1 del hero rediseñado (src/data/jefe/kontakt.js), el mismo que pinta React.
    h1: jefeKontakt.HERO.tittel,
    // Hero, «Hva skjer etter at dere tar kontakt», bevis, rådgivere, preguntas y
    // oficinas: lo que pinta KontaktPage (kontaktSections).
    sections: kontaktSections,
    extras: { kind: 'contacts' },
  },
  '/spansk-i-alicante': {
    // Oculta (noindex): fuera del menú y del sitemap. Espejo de seo.js.
    robots: 'noindex',
    // `lær spansk i alicante` y `spanski i alicante` esperaban un curso de
    // español; el título viejo lo prometía. Ahora dice qué es. Espejo de seo.js.
    title: 'Spansk i Alicante: bo gratis som samtaleassistent | Global Working',
    description: 'Bo gratis i Alicante og jobb rundt 15 timer i uken som samtaleassistent på vår språkskole. Resten av tiden er din – til spanskkurs, jobb eller studier.',
    keywords: 'spansk i Alicante, lær spansk i Alicante, bli samtaleassistent, bo gratis Alicante, språkopphold Spania',
    breadcrumbName: 'Spansk i Alicante',
    bodyExtra: '<h2>Hva er Spansk i Alicante?</h2><p>Spansk i Alicante er et unikt program der norske deltakere bor gratis i Alicante og fungerer som samtaleassistenter for kandidater som lærer norsk. Du trenger ingen forkunnskaper i spansk — programmet er for deg som vil oppleve Alicante, bidra i et internasjonalt miljø og hjelpe fagfolk med å bli trygge i norsk. Oppholdet inkluderer fri bolig, sosialt fellesskap og mulighet til å lære spansk på fritiden.</p>',
  },
  '/spansk-i-alicante/hvorfor': {
    // Oculta (noindex): fuera del menú y del sitemap. Espejo de seo.js.
    robots: 'noindex',
    title: 'Hvorfor finnes Spansk i Alicante? | Global Working Norge',
    description: 'Lær hvorfor Spansk i Alicante er en viktig del av Global Working sin forberedelse av fagfolk til jobb i Norge.',
    keywords: 'hvorfor Spansk i Alicante, språkforberedelse fagfolk, Global Working Alicante',
    breadcrumbName: 'Hvorfor Spansk i Alicante',
    parent: { name: 'Spansk i Alicante', path: '/spansk-i-alicante' },
    bodyExtra: '<h2>Hvorfor samtaleassistenter?</h2><p>Språkopplæring alene er ikke nok for å bli trygg i norsk. Kandidatene våre trenger daglig praksis med ekte norske samtaler. Samtaleassistentprogrammet gir dem akkurat det — naturlige, uformelle samtaler med nordmenn som bor i Alicante. Dette gjør overgangen til norsk arbeidsliv mye enklere.</p>',
  },
  '/spansk-i-alicante/livet-som-student': {
    // Oculta (noindex): fuera del menú y del sitemap. Espejo de seo.js.
    robots: 'noindex',
    title: 'Livet som student i Alicante | Global Working Norge',
    description: 'Slik er hverdagen for kandidatene våre i Alicante: undervisning, helsenorsk, samtaleassistenter og sosialt fellesskap.',
    keywords: 'livet som student Alicante, hverdagen i Alicante, helsenorsk, samtaleassistenter, sosialt fellesskap',
    breadcrumbName: 'Livet som student',
    parent: { name: 'Spansk i Alicante', path: '/spansk-i-alicante' },
    bodyExtra: '<h2>Hverdagen i Alicante</h2><p>Kandidatene våre følger et strukturert program med norskundervisning, helsenorsk, samtalegrupper med norske assistenter og sosialt fellesskap. Dagene er en blanding av klasseromsundervisning, praktiske øvelser og kulturelle aktiviteter. Alicante tilbyr et trygt og sosialt miljø med mildt klima, noe som gjør forberedelsesperioden til en positiv opplevelse.</p>',
  },
  '/spansk-i-alicante/helsenorsk': {
    // `helsenorsk`: 165 impresiones, posición 10,9, CTR 3,6 %. El título viejo
    // (71 caracteres) salía cortado. La descripción es también el primer <p> del
    // HTML estático: abre definiendo qué es helsenorsk (Semrush, pos. 17). Espejo de seo.js.
    title: 'Helsenorsk – norskkurs for helsepersonell | Global Working',
    description: 'Helsenorsk er norsk for helsepersonell, undervist av sykepleiere som har jobbet i Norge. Inngår i opptil 650 timer norsk på vår språkskole i Alicante.',
    keywords: 'helsenorsk, helsenorsk kurs, norskkurs for helsepersonell, norsk for helsepersonell, norskkurs for helseassistenter, helsenorsk Alicante',
    breadcrumbName: 'Helsenorsk',
    // Las migas visibles de la página (PageHero) pasan por Spansk i Alicante.
    parent: { name: 'Spansk i Alicante', path: '/spansk-i-alicante' },
    // El h1 que pinta HelsenorskPage (helsenorsk.heroTitle), no el title.
    h1: content.helsenorsk?.heroTitle,
    // El cuerpo sale de content.helsenorsk, en el orden de HelsenorskPage.
    sections: helsenorskSections,
    related: ['/sykepleierne', '/vikar-eller-fast-sykepleier', 'news:praktisk-norsk', 'news:evaluere-norsk-spraak'],
    extras: {
      kind: 'course',
      name: 'Helsenorsk – yrkesrettet norsk for helsesektoren',
      summary: 'Yrkesrettet norskopplæring for sykepleiere og helsefagarbeidere, tilpasset hverdagen i norsk helsetjeneste.',
      teaches: 'Yrkesrettet norsk for helsesektoren: fagterminologi, pasientkommunikasjon og faglig dokumentasjon',
      // 650 h, confirmado por el cliente. Es la misma cifra en toda la web.
      timeRequired: 'PT650H',
      courseMode: 'blended',
      audienceType: 'Sykepleiere og helsefagarbeidere',
      // El mismo Short que /sykepleierne (HELSENORSK_VIDEO en HelsenorskPage).
      video: jefeSykepleierne.SPRAK.video,
      clips: [KLIPP.helsenorskKlassen],
    },
  },
  '/personvern': {
    title: 'Personvern | Global Working Norge',
    description: 'Les hvordan Global Working Norge behandler personopplysninger, formål, lagringstid og dine rettigheter.',
    breadcrumbName: 'Personvern',
  },
  '/kvalitetspolicy': {
    title: 'Kvalitetspolicy | Global Working Norge',
    description: 'Kvalitetspolicyen til Global Working: våre forpliktelser overfor kunder og kandidater, og ISO 9001:2015-sertifiseringen fra TÜV NORD CERT.',
    breadcrumbName: 'Kvalitetspolicy',
  },
  '/vilkar': {
    // Oculta (noindex): fuera del menú y del sitemap. Espejo de seo.js.
    robots: 'noindex',
    title: 'Vilkår | Global Working Norge',
    description: 'Vilkår for bruk av nettstedet og tjenester fra Global Working Norge, inkludert ansvar og kontaktinformasjon.',
    breadcrumbName: 'Vilkår',
  },
  '/cookies': {
    // Oculta (noindex): fuera del menú y del sitemap. Espejo de seo.js.
    robots: 'noindex',
    title: 'Informasjonskapsler | Global Working Norge',
    description: 'Informasjon om hvilke cookies vi bruker, hvorfor vi bruker dem og hvordan du kan administrere samtykke.',
    breadcrumbName: 'Informasjonskapsler',
  },
  '/tilgjengelighet': {
    title: 'Tilgjengelighetserklæring | Global Working Norge',
    description: 'Slik jobber Global Working med universell utforming av globalworking.no: hva vi har gjort, kjente begrensninger og hvordan du sier fra.',
    breadcrumbName: 'Tilgjengelighet',
  },
}

const parseFrontmatter = (input) => {
  // Quita el BOM: con BOM el `^---` no casa y el frontmatter se pierde en
  // silencio, igual que pasaba con CRLF.
  const raw = input.replace(/^\uFEFF/, '')
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) return {}
  const data = {}
  for (const line of match[1].split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const idx = trimmed.indexOf(':')
    if (idx < 1) continue
    data[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim().replace(/^["']|["']$/g, '')
  }
  return data
}

const escapeHtml = (str) => str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// ── Navigation links for body skeleton ──────────────────────────────
// El menú y el pie del diseño del jefe (src/data/jefe/felles.js). Los enlaces
// del menú que el pie repite en su columna «Sider» ya van en la <nav> de arriba. Las páginas
// ocultas (Spansk i Alicante salvo helsenorsk, /vr-rekrutteringsmodell) no van aquí.
const NAV_LINKS = [
  { href: '/', label: 'Forside' },
  { href: '/vikar-eller-fast-sykepleier', label: 'Hvorfor fast?' },
  { href: '/sykepleierne', label: 'Sykepleierne' },
  { href: '/talentportalen', label: 'Talentportalen' },
  { href: '/nyheter', label: 'Nyheter' },
  { href: '/kontakt', label: 'Kontakt' },
]

const FOOTER_LINKS = [
  { href: '/om-oss', label: 'Om oss' },
  { href: '/kontakt', label: 'Kontakt' },
  { href: '/personvern', label: 'Personvern' },
  { href: '/cookies', label: 'Informasjonskapsler' },
  { href: '/vilkar', label: 'Vilkår' },
  { href: '/kvalitetspolicy', label: 'Kvalitetspolicy' },
  { href: '/tilgjengelighet', label: 'Tilgjengelighet' },
]

/**
 * Build a static body skeleton with real nav, heading, description, and footer.
 * React hydration will replace this with the full interactive UI, but crawlers
 * that don't execute JS will see meaningful content and navigation.
 */
// ── Inyección del cuerpo ─────────────────────────────────────────────────────
// Marcadores en index.html. Antes se buscaba la cadena exacta
// '<div id="root"></div>'; cuando el loader se metió dentro del root, el
// replace dejó de encontrar nada y el cuerpo prerenderizado desapareció de
// TODAS las rutas sin que el build se quejara. Un marcador explícito más un
// guard que revienta hace que eso no pueda repetirse en silencio.
const BODY_MARKER = '<!--PRERENDER-->'
const PRELOAD_START = '<!--HOME-PRELOAD-START-->'
const PRELOAD_END = '<!--HOME-PRELOAD-END-->'

const injectBody = (html, body, label) => {
  if (!html.includes(BODY_MARKER)) {
    throw new Error(
      `prerender: no se encontró ${BODY_MARKER} en el HTML de ${label}. ` +
      'Alguien tocó <div id="root"> en index.html. El cuerpo estático no se ' +
      'inyectó, así que los crawlers que no ejecutan JS verían una página vacía.',
    )
  }
  return html.replace(BODY_MARKER, body)
}

// El preload del hero solo sirve en la portada: en el resto de rutas esa
// imagen no se usa y serían ~128 KB descargados para nada.
const stripHomePreload = (html) => {
  const start = html.indexOf(PRELOAD_START)
  const end = html.indexOf(PRELOAD_END)
  if (start === -1 || end === -1) return html
  return html.slice(0, start) + html.slice(end + PRELOAD_END.length)
}

const buildBodySkeleton = ({ h1, description, breadcrumbs, extraContent }) => {
  const nav = NAV_LINKS.map(l => `<a href="${l.href}">${l.label}</a>`).join(' ')
  const crumbs = breadcrumbs
    ? `<nav aria-label="Brødsmuler">${breadcrumbs.map((b, i) => i < breadcrumbs.length - 1 ? `<a href="${b.url}">${b.name}</a> / ` : `<span>${b.name}</span>`).join('')}</nav>`
    : ''
  const footer = FOOTER_LINKS.map(l => `<a href="${l.href}">${l.label}</a>`).join(' ')

  return `<header><a href="/" aria-label="Global Working Norge – hjem">Global Working Norge</a><nav aria-label="Hovedmeny">${nav}</nav></header><main id="main-content">${crumbs}<h1>${h1}</h1><p>${description}</p>${extraContent || ''}</main><footer><p>© ${new Date().getFullYear()} Global Working Norway AS · Org.nr. 918 941 851</p><p>ISO 9001:2015-sertifisert: Global Working Recruitment S.L.</p><p>E-post: kontakt@globalworking.no | Telefon: +47 408 98 448</p><p>Oscars gate 27, 0352 Oslo · Kontor i Alicante: Avenida de la Albufereta 44</p><nav aria-label="Bunntekst">${footer}</nav></footer>`
}

const buildWebPageNode = (route, url, breadcrumbs, extraNodes) => buildWebPageNodeShared({
  // Afinado por ruta: AboutPage, ContactPage o CollectionPage donde aplica.
  title: route.title,
  description: route.description,
  url,
  type: route.schemaType || 'WebPage',
  hasBreadcrumb: Boolean(breadcrumbs),
  extraNodes,
})

/** Un solo <script> por página con todos los nodos y sus relaciones. */
const buildGraph = (nodes) => JSON.stringify(buildGraphObject(nodes))

// ── Limpieza de los bloques sueltos de index.html ────────────────────────────
// `index.html` trae tres JSON-LD de nivel superior sin `@id`. Si se dejan,
// quedan junto al grafo y el resultado es la misma empresa descrita dos veces
// sin que nada diga que es la misma: Google tendría que adivinar, y adivinando
// a veces se queda con la versión pobre. Se quitan del HTML SERVIDO y el grafo
// los sustituye con todos sus datos — `index.html` no se toca, así que en `dev`
// y en la web hidratada no cambia nada.
const LEGACY_JSONLD = /\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g

const stripLegacyJsonLd = (html) => {
  const found = html.match(LEGACY_JSONLD)
  if (!found || found.length === 0) {
    throw new Error(
      'prerender: no se encontró ningún <script type="application/ld+json"> en dist/index.html. ' +
      'Los bloques de index.html cambiaron de forma; el grafo se habría sumado a ellos ' +
      'en vez de sustituirlos, duplicando la entidad.',
    )
  }
  return html.replace(LEGACY_JSONLD, '')
}

// ── Enlazado interno contextual ──────────────────────────────────────────────
// La nav y el footer ya enlazan todo con todo, y por eso mismo no dicen nada:
// un enlace que está en las veinticuatro páginas no señala relación entre dos.
// Esto enlaza /helse con /vr-rekrutteringsmodell, con helsenorsk y con los
// artículos donde una kommune cuenta que funcionó — con el título real como
// texto del enlace, que es la parte que lleva la señal.
const RELATED_HEADING = 'Les mer'

/** Desde cualquier artículo, hacia las páginas que se contratan. */
const ARTICLE_RELATED = ['/vikar-eller-fast-sykepleier', '/sykepleierne', '/talentportalen', '/kontakt']

const relatedLabel = (ref, articles) => {
  if (ref.startsWith('news:')) {
    const slug = ref.slice(5)
    const article = articles.find((a) => a.slug === slug)
    return article ? { href: `/nyheter/${slug}`, label: article.title } : null
  }
  const route = ROUTES[ref]
  return route ? { href: ref, label: route.title.split(' | ')[0] } : null
}

const buildRelatedNav = (related, articles) => {
  if (!Array.isArray(related) || related.length === 0) return ''
  const links = related.map((ref) => relatedLabel(ref, articles)).filter(Boolean)
  if (links.length === 0) return ''
  const items = links.map((l) => `<li><a href="${l.href}">${escapeHtml(l.label)}</a></li>`).join('')
  return `<nav aria-label="${RELATED_HEADING}"><h2>${RELATED_HEADING}</h2><ul>${items}</ul></nav>`
}

/** Las seis preguntas publicadas, como HTML estático en /om-oss. */
const buildFaqBody = () => {
  const items = faqItems()
  if (items.length === 0) return ''
  const blocks = items
    .map((item) => `<h3>${escapeHtml(item.q)}</h3><p>${escapeHtml(item.a)}</p>`)
    .join('')
  // Sin `aria-label`: no hay en publishedContent un título para este bloque y
  // no se va a inventar uno en noruego desde un script. Los <h3> ya dan la
  // estructura, que es lo que necesitan tanto el lector de pantalla como el
  // rastreador.
  return `<section>${blocks}</section>`
}


/** Las personas de /kontakt, desde `contacts`: nombre, cargo, teléfono y correo. */
const buildContactsBody = () => {
  const people = contactPeople()
  if (people.length === 0) return ''
  const items = people
    .map((p) => {
      const bits = [p.role, p.phone, p.email].filter(Boolean).map((b) => escapeHtml(String(b)))
      return `<li>${escapeHtml(p.name)}${bits.length ? ` – ${bits.join(', ')}` : ''}</li>`
    })
    .join('')
  return `<h2>Rådgiverne våre</h2><ul>${items}</ul>`
}

/**
 * Prensa de /nyheter: titular enlazado al medio, etiqueta («For abonnenter»,
 * «Annonsørinnhold»…) si la tiene, municipio y fecha. Sale de MEDIA, la misma
 * lista que pinta React, así que no puede desfasarse.
 */
const jefeMediaHtml = (media, anker) => {
  if (!media?.saker?.length) return ''
  const items = media.saker
    .map((m) => `<li><a href="${esc(m.href)}">${esc(m.tittel)}</a>${m.merke ? ` [${esc(m.merke)}]` : ''} (${esc(m.kommune)}, ${esc(m.dato)}): ${esc(m.tekst)}</li>`)
    .join('')
  return `<section id="${esc(anker)}"><h2>${esc(media.tittel)}</h2><ul>${items}</ul></section>`
}

/** Índice de noticias generado de los .md, nunca a mano. */
const buildNewsIndexBody = (articles) => {
  if (articles.length === 0) return ''
  const items = articles
    .map((a) => `<li><a href="/nyheter/${a.slug}">${escapeHtml(a.title)}</a></li>`)
    .join('')
  return `<ul>${items}</ul>`
}

const injectMeta = (html, pathname, route, articles) => {
  const url = `${SITE_URL}${pathname}`
  let result = html

  result = result.replace(
    /<title>[^<]*<\/title>/,
    `<title>${route.title}</title>`,
  )
  result = result.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${route.description}" />`,
  )

  if (route.keywords) {
    result = result.replace(
      /<meta name="keywords" content="[^"]*" \/>/,
      `<meta name="keywords" content="${route.keywords}" />`,
    )
  }

  result = result.replace(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${url}" />`,
  )
  result = result.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${route.title}" />`,
  )
  result = result.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${route.description}" />`,
  )

  result = result.replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${route.title}" />`,
  )
  result = result.replace(
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${route.description}" />`,
  )

  // Páginas ocultas: siguen funcionando, pero fuera de Google. Espejo de
  // `robots` en SECTION_SEO de seo.js.
  if (route.robots) {
    result = result.replace(
      /<meta name="robots" content="[^"]*" \/>/,
      `<meta name="robots" content="${route.robots}" />`,
    )
    if (!result.includes(`content="${route.robots}"`)) throw new Error(`prerender: ${pathname} sin robots ${route.robots}.`)
  }

  result = result.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${url}" />`,
  )

  const breadcrumbs = [{ name: 'Forside', url: SITE_URL }]
  if (route.parent) {
    breadcrumbs.push({ name: route.parent.name, url: `${SITE_URL}${route.parent.path}` })
  }
  breadcrumbs.push({ name: route.breadcrumbName, url })

  const extraNodes = buildExtraNodes(route, url)
  const graph = buildGraph([
    ...entityNodes(),
    buildWebPageNode(route, url, breadcrumbs, extraNodes),
    buildBreadcrumbNode(breadcrumbs, url),
    ...extraNodes,
  ])
  // Los bloques JSON-LD de abajo llevan id="page-schema" a propósito: es el id
  // que usa src/lib/seo.js al montar la página, que borra ese bloque y pone el
  // suyo. Sin el id, el estático no se borraba y Google, que ejecuta
  // JavaScript, veía el grafo entero DOS veces.
  const schemas = `
    <script type="application/ld+json" id="page-schema">${graph}</script>`

  result = result.replace(
    '<!-- Analytics is initialized from app code only after cookie consent -->',
    `${schemas}\n    <!-- Analytics is initialized from app code only after cookie consent -->`,
  )

  // Inject body skeleton — gives crawlers real content (nav, H1, description, footer)
  // Las páginas del jefe declaran su h1 (el del hero); el resto lo saca del title.
  const h1 = route.h1 || route.title.split(' | ')[0]
  const extraContent = [
    route.bodyExtra || '',
    route.sections ? route.sections() : '',
    route.newsIndex ? buildNewsIndexBody(articles) : '',
    route.faqBody ? buildFaqBody() : '',
    route.contactsBody ? buildContactsBody() : '',
    route.kontaktBody ? jefeKontaktHtml(route.kontaktBody === true ? undefined : route.kontaktBody) : '',
    buildRelatedNav(route.related, articles),
  ].join('')
  const body = buildBodySkeleton({ h1, description: route.description, breadcrumbs, extraContent })
  result = injectBody(result, body, pathname)
  result = stripHomePreload(result)

  return result
}

const injectArticleMeta = (html, article) => {
  const pathname = `/nyheter/${article.slug}`
  const url = `${SITE_URL}${pathname}`
  // Sufijo « | Global Working» solo si el title completo cabe en 60
  // caracteres (withSuffix). Antes 9 de los 15 pasaban de 60 y Google los cortaba.
  const title = escapeHtml(withSuffix(article.seoTitle || article.title))
  const description = escapeHtml(article.seoDescription || article.excerpt)
  // Una ruta que empieza por / sirve como <img> en cualquier entorno, pero no
  // como og:image: las redes exigen URL absoluta y descartan la relativa en
  // silencio. Se guarda relativa en el .md y se absolutiza solo aquí.
  const rawImage = article.coverImage || DEFAULT_IMAGE
  const image = rawImage.startsWith('/') ? `${SITE_URL}${rawImage}` : rawImage
  let result = html

  result = result.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
  result = result.replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`)
  result = result.replace(/<meta property="og:type" content="[^"]*" \/>/, '<meta property="og:type" content="article" />')
  result = result.replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
  result = result.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`)
  result = result.replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`)
  result = result.replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`)
  result = result.replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${description}" />`)
  result = result.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)

  if (image && image !== DEFAULT_IMAGE) {
    result = result.replace(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${image}" />`)
    result = result.replace(/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${image}" />`)
  }

  const crumbs = [
    { name: 'Forside', url: SITE_URL },
    { name: 'Nyheter', url: `${SITE_URL}/nyheter` },
    { name: article.title, url },
  ]
  const graph = buildGraph([
    ...entityNodes(),
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      name: withSuffix(article.seoTitle || article.title),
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

  const schemas = `
    <script type="application/ld+json" id="page-schema">${graph}</script>`

  result = result.replace(
    '<!-- Analytics is initialized from app code only after cookie consent -->',
    `${schemas}\n    <!-- Analytics is initialized from app code only after cookie consent -->`,
  )

  // Inject body skeleton for article
  const dateLabel = article.date ? `<time datetime="${article.date}">${article.date}</time>` : ''
  const excerptHtml = article.excerpt ? `<p><em>${escapeHtml(article.excerpt)}</em></p>` : ''
  // El artículo ENTERO, con sus ## y ### y sus enlaces (citas de NRK
  // incluidas). Antes eran los primeros 800 caracteres aplanados a un párrafo:
  // sor-fron-intervju servía 289 palabras de 1737 y una sola H2, «Les mer».
  // articleToHtml sigue las mismas reglas que <MarkdownArticle />.
  const articleHtml = articleToHtml(article.body || '')
  const bodyPreview = articleHtml ? `<article>${articleHtml}</article>` : ''
  // Los artículos son la prueba (una kommune contando que funcionó) y hasta
  // ahora no devolvían nada: enlazaban a todo por la nav y a nada en concreto.
  // Desde cada uno, enlace a lo que se contrata.
  const related = buildRelatedNav(ARTICLE_RELATED, [])
  const body = buildBodySkeleton({
    h1: article.title,
    description: article.excerpt || article.description,
    breadcrumbs: crumbs,
    extraContent: `${dateLabel}${excerptHtml}${bodyPreview}${related}`,
  })
  result = injectBody(result, body, `/nyheter/${article.slug}`)
  result = stripHomePreload(result)

  return result
}

const loadLocalArticles = async () => {
  const files = await readdir(NEWS_DIR)
  const articles = []
  const skipped = []
  for (const file of files.filter(f => f.endsWith('.md') && !f.startsWith('_'))) {
    const raw = await readFile(path.join(NEWS_DIR, file), 'utf8')
    const meta = parseFrontmatter(raw)
    if ((meta.status || 'published') !== 'published' || !meta.slug) {
      skipped.push(`${file} (status=${meta.status ?? 'published'}, slug=${meta.slug ?? 'ninguno'})`)
      continue
    }
    // El cuerpo es todo lo que va después del frontmatter. Tolera CRLF por el
    // mismo motivo que parseFrontmatter.
    const bodyMatch = raw.match(/^---[\s\S]*?\r?\n---\r?\n?([\s\S]*)/)
    meta.body = bodyMatch ? bodyMatch[1] : ''
    articles.push(meta)
  }

  // Un .md que no produce artículo casi siempre es un frontmatter ilegible, no
  // una decisión editorial. Pasó de verdad: al hacer checkout en Windows los
  // .md llegaron con CRLF, parseFrontmatter buscaba un delimitador con LF y
  // devolvía {} para los diez. El build no falló: imprimió "Articles: 0" entre
  // treinta líneas de log y generó un sitio sin noticias. Diez URLs vivas se
  // habrían ido a 404 sin que nadie se enterara en semanas.
  //
  // El CRLF ya está arreglado en los parsers. Esto cubre lo que de verdad
  // falló: que la avería fuese silenciosa.
  if (articles.length === 0 && skipped.length > 0) {
    throw new Error(
      [
        `prerender: hay ${skipped.length} .md en ${NEWS_DIR} y ninguno produjo un artículo.`,
        'Lo más probable es que el frontmatter no se esté leyendo.',
        ...skipped.map(line => `  - ${line}`),
      ].join('\n'),
    )
  }
  if (skipped.length > 0) {
    console.log(`  Avisos: ${skipped.length} .md sin publicar: ${skipped.join(', ')}`)
  }

  return articles
}

// Antes esto también consultaba news_posts en Supabase y lo remoto pisaba a lo
// local. Supabase se desconectó: las noticias son ahora los .md del repo, que
// es lo mismo que lee la web en src/lib/news.js.
const loadArticles = async () => {
  const articles = await loadLocalArticles()
  // Destacadas primero y luego la más nueva arriba: el mismo orden que la
  // página /nyheter (src/lib/newsOrder.js). Antes el orden era el de `readdir`
  // y después solo por fecha, así que el índice estático y llms.txt no
  // coincidían con lo que ve un humano.
  const sorted = sortNews(articles)
  console.log(`  Articles: ${sorted.length} desde src/content/news`)
  return sorted
}

// ── llms.txt ─────────────────────────────────────────────────────────────────
// Las dos listas de `public/llms.txt` estaban escritas a mano y se habían
// quedado atrás: cuatro artículos de diez, y DOS de los cuatro apuntando a
// slugs que ya no existen (`evaluering-sprakniva`, `sor-fron-integrasjon`).
// Ese archivo es precisamente el que leen GPTBot, ClaudeBot y PerplexityBot
// para saber qué hay en la web — mandarles a dos páginas muertas y esconderles
// ocho vivas es lo contrario de lo que hace un llms.txt.
//
// Ahora las listas se generan de las rutas reales y de los .md, igual que el
// sitemap. El TEXTO sigue editándose a mano en public/llms.txt; solo los dos
// marcadores se sustituyen, y si desaparecen el build revienta.
const LLMS_SRC = path.resolve('public/llms.txt')
const LLMS_OUT = path.join(DIST_DIR, 'llms.txt')
const LLMS_PAGES_MARKER = '<!--LLMS-PAGES-->'
const LLMS_NEWS_MARKER = '<!--LLMS-NEWS-->'
// Las cifras del hero también, por el mismo motivo que en la portada: un
// «2500+» escrito a mano en llms.txt se queda viejo el día que cambie en
// publishedContent, y ese archivo es justo el que leen los LLM.
const LLMS_STATS_MARKER = '<!--LLMS-STATS-->'
// B1+/B2, pasos de «Slik forbereder vi sykepleierne», comparación vikar/fast y
// vídeos: salen de src/data/jefe/*.js, igual que lo que pinta la web.
const LLMS_SPRAK_MARKER = '<!--LLMS-SPRAK-->'
const LLMS_VEIEN_MARKER = '<!--LLMS-VEIEN-->'
const LLMS_VIKAR_MARKER = '<!--LLMS-VIKAR-->'
const LLMS_VIDEO_MARKER = '<!--LLMS-VIDEO-->'

// El orden importa: quien paga es el responsable de personal de una kommune,
// así que lo que contrata va arriba. Solo rutas indexables: mandar a un LLM a
// una página con noindex sería incoherente con lo que indexa Google.
const LLMS_PAGE_ORDER = [
  '/vikar-eller-fast-sykepleier',
  '/sykepleierne',
  '/talentportalen',
  '/spansk-i-alicante/helsenorsk',
  '/nyheter',
  '/om-oss',
  '/kontakt',
  '/kvalitetspolicy',
]

/** Title sin la marca: «Sykepleierne: språknivå og autorisasjon | Global Working» → «Sykepleierne: …». */
const utenMerke = (title) => String(title).replace(/\s+[|–]\s+Global Working( Norge)?$/, '')

/** Trozos { t | b | i | s | a } de los datos del jefe → texto plano. */
const llmsPlain = (v) => (Array.isArray(v)
  ? v.map((p) => (typeof p === 'string' ? p : (p.t ?? p.b ?? p.i ?? p.s ?? p.a ?? ''))).join('')
  : String(v ?? ''))

/** B1+/B2: la escala A1–C2, lo que hacen desde el primer día y lo que tarda (SPRAK de sykepleierne.js). */
const llmsSprak = () => {
  const S = jefeSykepleierne.SPRAK
  return [
    llmsPlain(S.ingress),
    ...S.skala.map((n) => `- ${n.nivaa} ${n.tekst}: ${n.timer}`),
    llmsPlain(S.kilde),
    `${S.klarer.tittel}: ${S.klarer.punkter.map((p) => p.replace(/\.$/, '')).join('; ')}.`,
    `${S.tarTid.tittel}: ${S.tarTid.punkter.join('; ')}.`,
    llmsPlain(S.merknad),
  ].join('\n')
}

/** Los siete pasos de VEIEN (sykepleierne.js), en su orden. */
const llmsVeien = () => jefeSykepleierne.VEIEN.steg
  .map((s, i) => `${i + 1}. ${s.tittel}${s.merkelapp ? ` (${s.merkelapp})` : ''}: ${llmsPlain(s.tekst)}`)
  .join('\n')

/** Cifras de «Vårt bidrag» (forside.js), pregunta de coste/plazo y la tabla de /vikar-eller-fast-sykepleier. */
const llmsVikar = () => {
  const V = jefeVikar
  const S = jefeForside
  const fakta = S.BIDRAG.fakta.map((f) => `- ${f.tall} ${llmsPlain(f.tekst)} (${llmsPlain(f.kilde)})`)
  const tabell = V.SAMMENLIGNING.rader.map((r) => `- ${r.omrade}. ${V.SAMMENLIGNING.kolVikar}: ${r.vikar}. ${V.SAMMENLIGNING.kolGw}: ${llmsPlain(r.gw)}.`)
  return [
    ...fakta,
    `- ${V.KOSTNAD.avsnitt[0]}`,
    `- ${V.OPPFOLGING.ingress.replace(/:$/, '.')} ${V.OPPFOLGING.punkter.join('; ')}.`,
    `- ${V.KOSTNAD.uthevet}`,
    '',
    `${V.SAMMENLIGNING.tittel}:`,
    ...tabell,
    '',
    ...V.SPORSMAL.punkter.map((p) => `- ${llmsPlain(p.sp)} ${llmsPlain(p.svar)}`),
  ].join('\n')
}

/** Vídeos propios por clip, con las páginas donde salen (las rutas con extras.clips). */
const llmsVideo = () => {
  const porKlipp = new Map()
  for (const [p, route] of Object.entries(ROUTES)) {
    for (const fil of route.extras?.clips || []) {
      if (route.robots) continue
      if (!porKlipp.has(fil.slug)) porKlipp.set(fil.slug, { fil, sider: [] })
      porKlipp.get(fil.slug).sider.push(`${SITE_URL}${p}`)
    }
  }
  const linjer = [...porKlipp.values()].map(({ fil, sider }) => (
    `- ${fil.tittel} (${fil.varighet}). Vises på ${sider.join(' og ')}. Video: ${SITE_URL}${fil.mp4} Undertekster (bokmål, WebVTT): ${SITE_URL}${fil.vtt}`
  ))
  const yt = jefeSykepleierne.SPRAK.video
  linjer.push(`- ${yt.title}: YouTube Short https://www.youtube.com/shorts/${yt.id} (vises på ${SITE_URL}/sykepleierne og ${SITE_URL}/spansk-i-alicante/helsenorsk)`)
  return linjer.join('\n')
}

const writeLlmsTxt = async (articles) => {
  const raw = await readFile(LLMS_SRC, 'utf8')
  for (const marker of [LLMS_PAGES_MARKER, LLMS_NEWS_MARKER, LLMS_STATS_MARKER, LLMS_SPRAK_MARKER, LLMS_VEIEN_MARKER, LLMS_VIKAR_MARKER, LLMS_VIDEO_MARKER]) {
    if (!raw.includes(marker)) {
      throw new Error(
        `prerender: public/llms.txt no contiene ${marker}. Las listas de páginas y ` +
        'artículos se generan aquí; sin el marcador se publicarían las de hace meses.',
      )
    }
  }

  // Formato de llmstxt.org: «- [Navn](url): hva siden svarer på». La nota es
  // la meta description de la página, la misma que ve Google.
  const pages = [
    `- [${utenMerke(HOME_TITLE)}](${SITE_URL}/): ${HOME_DESCRIPTION}`,
    ...LLMS_PAGE_ORDER.map((p) => {
      const route = ROUTES[p]
      if (!route) throw new Error(`prerender: llms.txt apunta a ${p}, que no está en ROUTES.`)
      if (route.robots) throw new Error(`prerender: llms.txt apunta a ${p}, que lleva ${route.robots}.`)
      return `- [${utenMerke(route.title)}](${SITE_URL}${p}): ${route.description}`
    }),
  ].join('\n')

  const news = articles.length > 0
    ? articles.map((a) => `- [${a.title}](${SITE_URL}/nyheter/${a.slug}): ${a.seoDescription || a.excerpt || ''}`.replace(/: $/, '')).join('\n')
    : '- (ingen artikler)'

  // Las cifras tal como las enseña la portada (src/data/jefe/forside.js: banda
  // «Global Working i tall» y mapa). Antes salían de publishedContent.hero, que
  // ya no se pinta y decía «15+ kommuner» mientras la portada dice «25+».
  // Fuera queda «Nr. 1 … Kilde: Helsedirektoratet»: no hay estadística pública
  // que lo respalde y un LLM la repetiría como dato de Helsedirektoratet.
  const tall = jefeForside.TALL.punkter
    .filter((t) => t && t.tall && t.tekst && !/^Nr\.?\s*1$/i.test(t.tall))
    .map((t) => `- ${t.tall} ${t.tekst}`)
  // Del mapa: las 120 del 2025–26 y la frase que da los 52 kommuner con su temporada.
  const kart = [
    ...jefeForside.KART.tall.filter((t) => !/kommuner/.test(t.tekst)).map((t) => `- ${t.tall} ${t.tekst}`),
    `- ${jefeForside.KART.tekst}`,
  ]
  const stats = [...tall, ...kart].join('\n')
  if (!stats) throw new Error('prerender: sin cifras para llms.txt.')

  const out = raw
    .replace(LLMS_PAGES_MARKER, pages)
    .replace(LLMS_NEWS_MARKER, news)
    .replace(LLMS_STATS_MARKER, stats)
    .replace(LLMS_SPRAK_MARKER, llmsSprak())
    .replace(LLMS_VEIEN_MARKER, llmsVeien())
    .replace(LLMS_VIKAR_MARKER, llmsVikar())
    .replace(LLMS_VIDEO_MARKER, llmsVideo())

  await writeFile(LLMS_OUT, out, 'utf8')
  return { pages: LLMS_PAGE_ORDER.length + 1, news: articles.length }
}

const run = async () => {
  // Los bloques JSON-LD sueltos de index.html se quitan una vez, aquí, y el
  // grafo con `@id` los sustituye en cada ruta. Si index.html deja de tenerlos,
  // esto revienta en vez de duplicar la entidad en silencio.
  const rawHtml = await readFile(INDEX_PATH, 'utf8')
  const baseHtml = stripLegacyJsonLd(rawHtml)
  let generated = 0

  // Los artículos se cargan ANTES de las rutas: /nyheter construye su índice
  // con ellos, y las páginas enlazan a artículos por su título real.
  const articles = await loadArticles()

  for (const [pathname, route] of Object.entries(ROUTES)) {
    const routeDir = path.join(DIST_DIR, ...pathname.split('/').filter(Boolean))
    await mkdir(routeDir, { recursive: true })
    const html = injectMeta(baseHtml, pathname, route, articles)
    await writeFile(path.join(routeDir, 'index.html'), html, 'utf8')
    generated++
  }

  for (const article of articles) {
    const routeDir = path.join(DIST_DIR, 'nyheter', article.slug)
    await mkdir(routeDir, { recursive: true })
    const html = injectArticleMeta(baseHtml, article)
    await writeFile(path.join(routeDir, 'index.html'), html, 'utf8')
    generated++
  }

  // ── Portada ──────────────────────────────────────────────────────────────
  // No está en ROUTES (sale de index.html), así que su título y descripción se
  // repiten aquí. TIENEN que ser los de DEFAULT_SEO en seo.js y los de
  // index.html; check-seo-sync compara esos dos.

  // La portada es la del diseño del jefe: su texto sale de
  // src/data/jefe/forside.js, el mismo archivo que pinta HomePage.jsx. Las
  // cuatro cifras van dentro del hero (ya no hay franja «i tall» aparte), así
  // que aquí siguen al texto del hero, como lista, para que un rastreador sin
  // JavaScript vea el tamaño de la empresa.
  const f = jefeForside
  const tallHtml = `<ul aria-label="${esc(f.TALL.label)}">${f.TALL.punkter
    .map((t) => `<li>${esc(t.tall)} ${esc(t.tekst)}${t.kilde ? ` (${esc(t.kilde)})` : ''}</li>`)
    .join('')}</ul>`
  const kommunerHtml = `<p>${esc(f.KART.svgBeskrivelse)}</p>`
  const homeSkeleton = buildBodySkeleton({
    h1: jefeH1({ tittel: f.HERO.tittelLinje, tittelUthevet: f.HERO.tittelUthevet }),
    description: HOME_DESCRIPTION,
    breadcrumbs: null,
    extraContent: [
      jefeTilHtml({ kicker: f.HERO.kicker, ingress: f.HERO.ingress, ingressUthevet: f.HERO.ingressUthevet, knapper: [f.HERO.knappHoved], chips: f.HERO.chips }, '', 1),
      tallHtml,
      `<section>${jefeTilHtml(f.BIDRAG, '', 0)}</section>`,
      `<section>${jefeTilHtml(f.KART, '', 0)}${kommunerHtml}</section>`,
      `<section>${jefeTilHtml(f.SPORSMAL, '', 0)}</section>`,
      `<section>${jefeTilHtml({ ...f.VIKAR_ELLER_FAST, rader: null }, '', 0)}<ul>${f.VIKAR_ELLER_FAST.rader
        .map((r) => `<li>${esc(r.omrade)}: ${esc(f.VIKAR_ELLER_FAST.kolonner.vikar)} – ${esc(r.vikar)}. ${esc(f.VIKAR_ELLER_FAST.kolonner.gw)} – ${esc(r.gw)}.</li>`)
        .join('')}</ul></section>`,
      `<section><h2>${esc(f.MEDIA.tittel)}</h2><p>${esc(f.MEDIA.tekst)}</p><ul>${f.MEDIA.saker
        .map((m) => `<li><a href="${esc(m.href)}">${esc(m.tittel)}</a> (${esc(m.kommune)}, ${esc(m.dato)}): ${esc(m.tekst)}</li>`)
        .join('')}</ul></section>`,
      jefeKontaktHtml(),
      buildNewsIndexBody(articles.slice(0, 4)),
    ].join(''),
  })

  // La portada es la única ruta que no pasa por injectMeta, así que su grafo se
  // arma aquí: las mismas entidades que el resto y su propia WebPage — el mismo
  // grafo que setDefaultSEO() en seo.js. La portada nueva no tiene el carrusel
  // de vídeos, así que ya no lleva VideoObject.
  const homeUrl = `${SITE_URL}/`
  // Entidades, WebPage, migas y las seis preguntas visibles de la portada
  // (SPORSMAL de src/data/jefe/forside.js) — el mismo grafo que setDefaultSEO().
  const homeFaq = buildFaqNode(homeUrl, FAQ_SOURCES.forside())
  const homeGraph = buildGraph([
    ...entityNodes(),
    buildWebPageNodeShared({
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      url: homeUrl,
      extraNodes: [homeFaq],
    }),
    buildBreadcrumbNode([{ name: 'Forside', url: homeUrl }], homeUrl),
    homeFaq,
  ])

  // La portada conserva el preload: es la única ruta donde el hero se usa.
  // Solo se quitan los comentarios que lo delimitan, que ya no pintan nada.
  let homeHtml = injectBody(baseHtml, homeSkeleton, '/')
    .replace(PRELOAD_START, '')
    .replace(PRELOAD_END, '')
    .replace(
      '<!-- Analytics is initialized from app code only after cookie consent -->',
      `<script type="application/ld+json" id="page-schema">${homeGraph}</script>\n    <!-- Analytics is initialized from app code only after cookie consent -->`,
    )
  await writeFile(INDEX_PATH, homeHtml, 'utf8')

  // ── 404 ─────────────────────────────────────────────────────────────────
  // Antes, el rewrite catch-all de vercel.json mandaba CUALQUIER URL a
  // index.html, así que una dirección inventada devolvía 200 con la portada
  // entera: contenido duplicado indexable en infinitas URLs. Y con el cuerpo
  // prerenderizado iba a peor, porque pasaba a servir también su <h1>.
  //
  // Ahora el rewrite está acotado y lo que no casa con un archivo cae aquí.
  // Vercel sirve este archivo con código 404 de verdad. React monta encima y
  // pinta la página de «no encontrado» de la web, así que el visitante ve algo
  // con la cara del sitio y el buscador ve un 404 con noindex.
  const notFoundSkeleton = buildBodySkeleton({
    h1: 'Siden ble ikke funnet',
    description: 'Kontroller adressen eller gå tilbake til forsiden.',
    breadcrumbs: null,
    extraContent: '<ul><li><a href="/">Forsiden</a></li><li><a href="/kontakt">Kontakt oss</a></li><li><a href="/nyheter">Artikler og nyheter</a></li></ul>',
  })
  const notFoundHtml = stripHomePreload(
    injectBody(baseHtml, notFoundSkeleton, '404'),
  )
    .replace(/<title>[^<]*<\/title>/, '<title>Siden ble ikke funnet | Global Working Norge</title>')
    .replace(
      /<meta name="robots" content="[^"]*" \/>/,
      '<meta name="robots" content="noindex, follow" />',
    )
  if (!notFoundHtml.includes('content="noindex')) {
    throw new Error('prerender: 404.html se escribió sin noindex.')
  }
  await writeFile(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8')

  // Comprobación final sobre lo ESCRITO EN DISCO, no sobre lo que creemos
  // haber escrito. El guard de injectBody cubre el marcador; esto cubre el
  // resultado: cuerpo con <h1> y un grafo con la entidad dentro.
  //
  // El grafo se comprueba porque es justo el tipo de cosa que desaparece sin
  // avisar: basta con que alguien reordene el comentario de analytics y el
  // `replace` deje de encontrar su ancla. Un `@id` que no llega al HTML es un
  // `@id` que no existe, y la web volvería a tener cuatro entidades sueltas
  // mientras el código dice que tiene una.
  const written = [
    INDEX_PATH,
    ...Object.keys(ROUTES).map(
      (p) => path.join(DIST_DIR, ...p.split('/').filter(Boolean), 'index.html'),
    ),
    ...articles.map((a) => path.join(DIST_DIR, 'nyheter', a.slug, 'index.html')),
  ]
  const indexables = new Set()
  const MAX_DESCRIPTION = 155
  for (const file of written) {
    const html = await readFile(file, 'utf8')
    const rel = path.relative(DIST_DIR, file)
    if (!html.includes('<h1>')) {
      throw new Error(`prerender: ${rel} se escribió sin <h1>.`)
    }
    if (!html.includes('"@graph"')) {
      throw new Error(`prerender: ${rel} se escribió sin el @graph de datos estructurados.`)
    }
    if (!html.includes(`"@id":"${ORG_ID}"`)) {
      throw new Error(`prerender: ${rel} no declara la entidad ${ORG_ID}.`)
    }
    // Cuenta cualquier bloque JSON-LD, con o sin atributos. LEGACY_JSONLD solo casa
    // con los de index.html, que no llevan atributos; el grafo lleva
    // id="page-schema" y con aquella expresión el contador no lo veía.
    const sueltos = (html.match(/<script type="application\/ld\+json"[^>]*>/g) || []).length
    if (sueltos !== 1) {
      throw new Error(
        `prerender: ${rel} tiene ${sueltos} bloques JSON-LD y debería tener exactamente 1 (el grafo).`,
      )
    }
    // Un solo <h1> en el cuerpo estático (el de la página, no el title).
    const h1s = (html.match(/<h1[\s>]/g) || []).length
    if (h1s !== 1) throw new Error(`prerender: ${rel} tiene ${h1s} <h1> y debería tener 1.`)
    // El grafo tiene que ser JSON válido y sin `@id` repetidos.
    const json = html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1]
    let graph
    try {
      graph = JSON.parse(json)['@graph']
    } catch (e) {
      throw new Error(`prerender: ${rel} tiene un JSON-LD que no se puede leer: ${e.message}`)
    }
    const ids = graph.map((n) => n['@id']).filter(Boolean)
    const repetidos = ids.filter((id, i) => ids.indexOf(id) !== i)
    if (repetidos.length) throw new Error(`prerender: ${rel} repite nodos en el @graph: ${repetidos.join(', ')}`)
    // Longitudes que Google enseña sin cortar, solo en lo indexable.
    const indexable = !/<meta name="robots" content="noindex/.test(html)
    if (indexable) {
      const unescape = (t) => t.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
      const title = unescape(html.match(/<title>([^<]*)<\/title>/)[1])
      const desc = unescape(html.match(/<meta name="description" content="([^"]*)"/)[1])
      if (title.length > MAX_TITLE) throw new Error(`prerender: ${rel} tiene un title de ${title.length} caracteres (máx. ${MAX_TITLE}): ${title}`)
      if (desc.length > MAX_DESCRIPTION) throw new Error(`prerender: ${rel} tiene una description de ${desc.length} caracteres (máx. ${MAX_DESCRIPTION}).`)
      indexables.add(rel)
    }
  }

  // ── Sitemap ↔ noindex ────────────────────────────────────────────────────
  // El sitemap (scripts/generate-sitemap.mjs, en prebuild) y el `robots` de
  // cada ruta se escriben en sitios distintos. Aquí se cruzan sobre lo que hay
  // en dist/: nada con noindex en el sitemap y nada indexable fuera de él.
  const sitemap = await readFile(path.join(DIST_DIR, 'sitemap.xml'), 'utf8')
  const enSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => {
    const p = loc.replace(SITE_URL, '').replace(/^\/$/, '')
    return path.join(...(p ? p.split('/').filter(Boolean) : []), 'index.html')
  }))
  for (const rel of enSitemap) {
    if (!indexables.has(rel)) throw new Error(`prerender: el sitemap lista ${rel}, que no existe o lleva noindex.`)
  }
  for (const rel of indexables) {
    if (!enSitemap.has(rel)) throw new Error(`prerender: ${rel} es indexable pero no está en el sitemap.`)
  }

  const llms = await writeLlmsTxt(articles)

  console.log(`Prerender meta: generated ${generated} HTML files (${Object.keys(ROUTES).length} pages + ${articles.length} articles) + homepage skeleton.`)
  console.log(`  Cuerpo estático y @graph verificados en ${written.length} archivos.`)
  console.log(`  llms.txt: ${llms.pages} páginas + ${llms.news} artículos desde las fuentes reales.`)
}

run().catch((error) => {
  console.error('Failed to prerender meta:', error)
  process.exit(1)
})
