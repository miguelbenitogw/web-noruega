/**
 * /kontakt — textos de la página de contacto rediseñada (diciembre 2026).
 *
 * Casi todo se reutiliza de otras páginas para no inventar texto: el bloque
 * «Kontakt» (felles.js), las cifras de la portada (forside.js), los pasos de
 * Talentportalen (talentportalen.js), las preguntas de vikar-eller-fast.js y
 * los títulos de los artículos de Vågå y Sør-Fron (nyheter.js). Los textos del
 * formulario y de las personas siguen en siteContent / publishedContent
 * (useContent: kontaktHero, kontaktComp, contacts, homeContact, omOssOffices) y
 * en om-oss.js (KONTAKT_SIDE: etiquetas y avisos del formulario).
 *
 * Frases NUEVAS (pendientes de aprobación, marcadas con «NY»):
 *   - STEG.tittel
 *   - STEG.steg[0].tekst
 *   - TEAM.tittel, TEAM.ingress y la traducción de los cargos del equipo
 */
import { KONTAKT, VISITTKORT } from './felles.js'
import { TALL, VIKAR_ELLER_FAST } from './forside.js'
import { SLIK } from './talentportalen.js'
import { SPORSMAL as VIKAR_SPORSMAL } from './vikar-eller-fast.js'
import { TITTEL as ARTIKKEL_TITTEL } from './nyheter.js'

const M = '/assets/media/'

export const HERO = {
  // Foto real del equipo (la misma que ya usaba /kontakt).
  bilde: {
    src: `${M}gwk-kontakt-hero-team-1600.webp`,
    srcSet: `${M}gwk-kontakt-hero-team-1024.webp 1024w, ${M}gwk-kontakt-hero-team-1600.webp 1600w, ${M}gwk-kontakt-hero-team-2400.webp 2400w, ${M}gwk-kontakt-hero-team-2880.webp 2880w`,
    width: 1600,
    height: 1065,
    alt: 'Global Working-teamet samlet utendørs',
  },
  // El kicker es el H1 de siempre de la página («Kontakt oss», kontaktHero.h1).
  tittel: KONTAKT.tittel,           // «Mangler kommunen sykepleiere?»
  ingress: KONTAKT.tekst,           // «Bestill et uforpliktende møte …» (texto del bloque de contacto)
  knapper: KONTAKT.knapper,         // «Send oss en e-post» · «Ring +47 408 98 448»
}

export const STEG = {
  tittel: 'Hva skjer etter at dere tar kontakt', // NY
  steg: [
    { ...SLIK.steg[0], tekst: 'Vi svarer normalt innen 1 virkedag, og oppretter en personlig konto til kommunen i Talentportalen.' }, // NY (texto)
    SLIK.steg[1],
    SLIK.steg[2],
    SLIK.steg[3],
  ],
  lenke: { href: '/talentportalen', label: 'Se ledige profiler i Talentportalen' },
}

export const BEVIS = {
  tittel: VIKAR_ELLER_FAST.tittel,  // «Vi rekrutterer kun faste sykepleiere»
  bilde: {
    src: `${M}gwk-syk-tre-pa-jobb-525.webp`,
    width: 525,
    height: 700,
    alt: 'Tre sykepleiere fra Global Working sammen på jobb',
  },
  punkter: [
    { tall: TALL.punkter[1].tall, tekst: TALL.punkter[1].tekst },
    {
      tall: 'Vågå og Sør-Fron',
      tekst: 'Sør-Fron og Vågå forteller hvordan de fikk faste sykepleiere fra Europa.',
      lenker: [
        { href: '/nyheter/vaga', label: ARTIKKEL_TITTEL.vaga },
        { href: '/nyheter/sor-fron-intervju', label: ARTIKKEL_TITTEL['sor-fron-intervju'] },
      ],
    },
    { tall: 'Ikke et vikarbyrå', tekst: 'Fast ansatt – kommunen er arbeidsgiver' },
  ],
}

export const KONTOR = {
  // Antes leía KONTAKT.firma / KONTAKT.adresse, que no existen: «Oslo» salía
  // sin dirección. Los datos oficiales están en la tarjeta de visita.
  oslo: { navn: VISITTKORT.firma, adresse: VISITTKORT.adresse.join(', ') },
  bilde: {
    src: `${M}nc-sede-fachada-1024.webp`,
    srcSet: `${M}nc-sede-fachada-640.webp 640w, ${M}nc-sede-fachada-1024.webp 1024w, ${M}nc-sede-fachada-1440.webp 1440w`,
    width: 1024,
    height: 592,
  },
}

// Las tres preguntas cortas de /vikar-eller-fast-sykepleier: vikarer, arbeidsgiver, plazo.
export const SPORSMAL = {
  tittel: VIKAR_SPORSMAL.tittel,
  punkter: VIKAR_SPORSMAL.punkter.slice(0, 3),
}

/**
 * «Teamet bak»: el equipo que publica la propia empresa en
 * https://globalworking.net/quienes-somos/ (comprobado el 16/12/2026), en el
 * mismo orden y por los mismos grupos: dirección, selección, profesorado y
 * marketing/IA/administración. Miriam (consultora) y Gro no se repiten: ya
 * salen arriba con su contacto. Solo nombre y cargo: sin correos ni
 * teléfonos. Fotos: public/assets/media/gwk-team-<slug>-160/320.webp (las de
 * esa página). Cargo original en castellano en el comentario de cada línea.
 * PENDIENTE: que la empresa confirme que pueden salir en la web noruega.
 */
const person = (slug, navn, rolle) => ({
  slug,
  navn,
  rolle,
  src: `${M}gwk-team-${slug}-160.webp`,
  srcSet: `${M}gwk-team-${slug}-160.webp 160w, ${M}gwk-team-${slug}-320.webp 320w`,
})

const SPES = 'Spesialist i rekruttering og talentutvikling' // Especialista en Selección y Desarrollo del Talento
const MARKED = 'Rådgiver for det norske markedet'          // Consultora del mercado noruego

export const TEAM = {
  tittel: 'Teamet bak', // NY
  ingress: 'Rekrutterere, norsklærere og administrasjon i Alicante: de som finner, lærer opp og følger opp sykepleierne dere ansetter.', // NY
  folk: [
    person('pablo', 'Pablo Lanza', 'Gründer og daglig leder'),                          // Fundador y Director General
    person('francisco', 'Francisco', 'Leder for rekruttering og talentutvikling'),       // Director de Selección y Desarrollo del Talento
    person('lorena', 'Lorena', SPES),
    person('amalia', 'Amalia', SPES),
    person('carlos', 'Carlos', SPES),
    person('amanda', 'Amanda', SPES),
    person('lidia', 'Lidia', 'Konsulent i rekruttering og talentutvikling'),            // Técnico en Selección y Desarrollo del Talento
    person('frida', 'Frida', MARKED),
    person('laura', 'Laura', SPES),
    person('francesco', 'Francesco', SPES),
    person('delphine', 'Delphine', SPES),
    person('jagna', 'Jagna', 'Norsklærer'),                                             // Profesora de noruego
    person('claudio', 'Claudio', 'Norsklærer'),                                         // Profesor de noruego
    person('danai', 'Danai', 'Norsklærer'),                                             // Profesora de noruego
    person('miriam', 'Miriam', 'Norsklærer'),                                           // Profesora de noruego
    person('carina', 'Carina', 'Norsklærer'),                                           // Profesora de noruego
    person('carina-jacobsen', 'Carina Jacobsen', MARKED),
    person('nicola', 'Nicola', 'Norsklærer'),                                           // Profesor de noruego
    person('matteo', 'Matteo', 'Norsklærer'),                                           // Profesor de noruego
    person('johannes', 'Johannes', 'Tysklærer'),                                        // Profesor de alemán
    person('mani', 'Mani', 'Tysklærer'),                                                // Profesor de alemán
    person('rebeca', 'Rebeca', 'Tysklærer'),                                            // Profesora de alemán
    person('elsa', 'Elsa', 'Norsklærer'),                                               // Profesora de noruego
    person('lara', 'Lara', 'Spesialist i markedsføring og kommunikasjon'),              // Especialista en Marketing y Comunicación
    person('youssef', 'Youssef', 'Spesialist i markedsføring og kommunikasjon'),        // Especialista en Marketing y Comunicación
    person('miguel', 'Miguel', 'Spesialist i prosessautomatisering og KI'),             // Especialista en automatización de procesos e integración de IA
    person('cristina', 'Cristina', 'Administrasjon'),                                   // Administración
    person('lourdes', 'Lourdes', 'Administrasjon'),                                     // Administración
  ],
}

export const GENERELL = {
  telefon: { href: 'tel:+4740898448', label: '+47 408 98 448' },
  epost: { href: 'mailto:kontakt@globalworking.no', label: 'kontakt@globalworking.no' },
}
