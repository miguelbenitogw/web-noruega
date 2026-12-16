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
 */
import { KONTAKT } from './felles.js'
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
  ingress: KONTAKT.tekst,           // «Fortell oss om behovet. Vi sender gjerne et kundecase …»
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
  oslo: { navn: KONTAKT.firma, adresse: KONTAKT.adresse },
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

export const GENERELL = {
  telefon: { href: 'tel:+4740898448', label: '+47 408 98 448' },
  epost: { href: 'mailto:kontakt@globalworking.no', label: 'kontakt@globalworking.no' },
}
