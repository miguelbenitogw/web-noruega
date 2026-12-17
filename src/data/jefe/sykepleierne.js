/**
 * /sykepleierne — textos literales de design/jefe/sykepleierne.html.
 *
 * Se editan aquí sin tocar JSX. Los fragmentos con enlaces o negritas van
 * como listas de trozos: { t: 'texto' }, { b: 'negrita' } y
 * { a: 'texto del enlace', href: '…' }.
 */

import { KONTAKT } from './felles.js'
import { KLIPP } from './videoklipp.js'

const M = '/assets/media/'
const CAMBRIDGE = 'https://support.cambridgeenglish.org/hc/en-gb/articles/202838506-Guided-learning-hours'

export const HERO = {
  bilde: { src: `${M}gwk-sidehero-banner-1536.webp`, width: 1536, height: 560 },
  brodsmule: { lenke: { href: '/', label: 'Forside' }, aktuell: 'Sykepleierne' },
  tittel: 'Møt sykepleierne',
  tittelUthevet: 'som har valgt Norge',
  ingress: 'Utdannede sykepleiere fra Spania og Frankrike. De lærer norsk og helsenorsk før de reiser, og har norsk autorisasjon fra Helsedirektoratet.',
  ingressUthevet: 'Her ser du hvem de er, hvorfor de kommer og hvordan de forbereder seg.',
  knapper: [
    { href: '#b1', label: 'Hva betyr B1+/B2?', klasse: 'knapp-oransje' },
    { href: '/talentportalen', label: 'Se CV-er i Talentportalen', klasse: 'knapp-linje' },
  ],
  // Antes gwk-syk-uniform-sykehjem (sospechosa de IA): ahora dos sykepleiere
  // reales de uniforme en un pasillo de hospital en Noruega, de cuerpo entero.
  foto: {
    src: `${M}gwk-no-korridor-to-1080.webp`,
    srcSet: `${M}gwk-no-korridor-to-640.webp 640w, ${M}gwk-no-korridor-to-1080.webp 1080w`,
    sizes: '(min-width: 1024px) 320px, 100vw',
    width: 1080,
    height: 1440,
    alt: 'To sykepleiere i uniform i en sykehuskorridor i Norge',
    objectPosition: '50% 12%',
  },
  merke: { tittel: 'Norsk autorisasjon', tekst: 'Norsk B1+/B2 og helsenorsk' },
}

// Las cuatro cifras van dentro del hero, en una fila al pie (ya no es una franja aparte).
export const TALL = {
  label: 'Sykepleierne i tall',
  punkter: [
    { tittel: 'Helsenorsk', tekst: 'fagspråket for jobb: rapport, ISBAR, NEWS2 og legemidler' },
    { tittel: '650+ timer', tekst: 'norskopplæring og kurs i norsk arbeidsliv og kultur før de reiser' },
    { tittel: 'B1+ / B2', tekst: 'i norsk før første vakt' },
    { tittel: 'Autorisert', tekst: 'av Helsedirektoratet før første vakt' },
  ],
}

// «De kommer for å bli»: mosaico editorial. Cada pieza lleva su foto de fondo
// (`bilde`), el encuadre (`pos`) y, si la foto tiene lugar o momento, un pie
// corto (`sted`). Todas son fotos reales que las sykepleierne han compartido
// desde Noruega. La proporción de cada foto va con la de su pieza (ver la
// rejilla en jefe-sykepleierne.css): verticales en las piezas altas,
// horizontales en las anchas, y ninguna se amplía por encima de su resolución
// real a DPR 2 (la de 1080 px cubre la pieza grande de ~555 px).
// «Tid til pasientene» se sustituyó (dic. 2026, Miriam y Gro) por «Mer forsvarlig
// pasientbelastning»: el mismo motivo sin que se lea como crítica a la carga de
// trabajo de las enfermeras noruegas.
export const HVORFOR = {
  id: 'hvorfor',
  tittel: 'De kommer for å bli – ikke for en sesong',
  ingress: 'Sykepleierne våre har gjort et bevisst valg. De bruker måneder på å lære et nytt språk før de reiser. Dette er grunnene de oftest nevner.',
  grunner: [
    {
      tittel: 'En fast jobb',
      tekst: 'Mange sykepleiere i Spania går fra kontrakt til kontrakt. I Norge får de en fast stilling og kan planlegge livet.',
      bilde: { src: `${M}gwk-no-sykehjem-flagg-1080.webp`, width: 1080, height: 1440, alt: 'To sykepleiere fra Global Working på et norsk sykehjem med det norske flagget', pos: '50% 50%' },
    },
    {
      tittel: 'Mer forsvarlig pasientbelastning',
      tekst: 'På akuttmottak har sykepleiere i Spania ansvar for opptil 150–200 pasienter hver per vakt.',
      bilde: { src: `${M}gwk-no-medisinrom-smil-1080.webp`, width: 1080, height: 810, alt: 'Sykepleier fra Global Working på medisinrommet på jobb i Norge', pos: '50% 35%' },
    },
    {
      tittel: 'Faglig utvikling',
      tekst: 'Selvstendig ansvar, flat struktur og muligheter for videreutdanning er viktig for mange.',
      bilde: { src: `${M}gwk-no-undersokelse-1080.webp`, width: 1080, height: 1443, alt: 'Sykepleier fra Global Working på et undersøkelsesrom i Norge', pos: '50% 40%' },
    },
    {
      tittel: 'Balanse i hverdagen',
      tekst: 'En forutsigbar turnus gir tid til familie, venner og fritid.',
      bilde: { src: `${M}gwk-syk-nordlys-675.webp`, width: 675, height: 900, alt: 'Sykepleiere fra Global Working under nordlyset', pos: '50% 45%' },
      sted: 'Nordlys med kollegene',
    },
    {
      tittel: 'Natur og små samfunn',
      tekst: 'Mange søker seg bevisst til mindre steder med fjell, fjord og et lokalsamfunn der de blir kjent med folk.',
      bilde: { src: `${M}gwk-no-utsikt-1080.webp`, width: 1080, height: 810, alt: 'Sykepleier på et utsiktspunkt over en fjord i Norge', pos: '60% 45%' },
    },
    {
      tittel: 'Et nytt liv – på norsk',
      tekst: 'De lærer språket før de reiser og fortsetter å lære etter at de har begynt. Målet er å bli en del av kommunen.',
      bilde: { src: `${M}gwk-no-vinter-fjell-1080.webp`, width: 1080, height: 810, alt: 'Sykepleier på vintertur foran et snødekt fjell i Norge', pos: '50% 18%' },
    },
  ],
}

export const VEIEN = {
  id: 'veien',
  kicker: 'Veien til Norge',
  tittel: 'Slik forbereder vi sykepleierne',
  ingress: 'Før en sykepleier møter på første vakt i kommunen, har hun eller han vært gjennom et løp med språk, fag og kultur.',
  steg: [
    {
      bilde: { src: `${M}gwk-syk-intervju-kandidat-638.webp`, width: 638, height: 399, alt: 'Intervju med en kandidat hos Global Working', pos: '50% 100%', posSmal: '24% 50%' },
      tittel: 'Utvelgelse',
      tekst: 'Intervju om fagbakgrunn, erfaring og språkevne – og ikke minst motivasjonen for å jobbe som sykepleier i Norge. Ikke alle går videre.',
    },
    {
      bilde: { src: `${M}gwk-norskkurs-klasse-1080.webp`, width: 1080, height: 719, alt: 'Norskkurs hos Global Working: læreren underviser klassen', posSmal: '60% 50%' },
      merkelapp: '650+ timer',
      tittel: 'Norskkurs',
      tekst: [
        { t: 'Egne lærere, klasser og små grupper. De når nivå B1+/B2 etter CEFR. ' },
        { a: 'Timer per nivå', href: CAMBRIDGE },
      ],
    },
    {
      bilde: { src: `${M}gwk-syk-ovingsrom-helsenorsk-900.webp`, width: 900, height: 600, alt: 'Øvingsrom der sykepleierne øver på helsenorsk', posSmal: '4% 70%' },
      merkelapp: 'Fagspråk',
      tittel: 'Helsenorsk',
      klipp: KLIPP.helsenorskKlassen,
      tekst: 'Rapport, ISBAR, NEWS2, legemidler, dokumentasjon og samtaler med pasienter og pårørende – øvd i vårt eget øvingsrom.',
    },
    {
      bilde: { src: `${M}gwk-syk-samtale-nordmenn-525.webp`, width: 525, height: 700, alt: 'Sykepleiere i samtale med nordmenn', pos: '50% 40%', posSmal: '70% 40%' },
      merkelapp: 'Kultur',
      tittel: 'Norsk arbeidsliv',
      klipp: KLIPP.samtaleassistent,
      tekst: 'Flat struktur, medvirkning, tillit og direkte kommunikasjon. De møter også nordmenn og øver på hverdagssamtaler.',
    },
    {
      bilde: { src: `${M}gwk-syk-autoriserte-avdeling-900.webp`, width: 900, height: 675, alt: 'Autoriserte sykepleiere fra Global Working i uniform på en norsk avdeling', pos: '50% 45%' },
      tittel: 'Norsk autorisasjon',
      tekst: [
        { a: 'Autorisasjon som sykepleier', href: '/nyheter/autorisasjon-sykepleiere-eu' },
        { t: ' fra Helsedirektoratet før første vakt.' },
      ],
    },
    {
      bilde: { src: `${M}gwk-no-to-pa-vakt-1080.webp`, width: 1080, height: 810, alt: 'To sykepleiere fra Global Working på vakt i Norge', pos: '50% 20%', posSmal: '45% 30%' },
      tittel: 'Kommunen velger',
      tekst: [
        { t: 'CV-er og videopresentasjoner i ' },
        { a: 'Talentportalen', href: '/talentportalen' },
        { t: ', intervju og fast ansettelse av den som passer best.' },
      ],
    },
    {
      bilde: { src: `${M}gwk-no-garderobe-1080.webp`, width: 1080, height: 1440, alt: 'Sykepleier i uniform i garderoben før vakt', pos: '50% 30%' },
      tittel: 'Oppstart og oppfølging',
      tekst: 'Egen koordinator, norsktalende rådgiver og jevnlige møter med sykepleieren og kommunen.',
    },
  ],
}

export const SPRAK = {
  id: 'b1',
  tittel: 'Hva betyr B1+/B2 i praksis?',
  // Dos líneas, con frases del texto anterior. Lo demás vive ya en la barra
  // (A1 nybegynner … C2 nær morsmål), en las listas y en la nota de fuentes.
  ingress: [
    { t: 'Sykepleierne våre når ' },
    { b: 'B1+/B2' },
    { t: ' før de reiser – nivået for en ' },
    { b: 'selvstendig språkbruker' },
    { t: '. B2 er nivået Helsedirektoratet anbefaler for helsepersonell.' },
  ],
  skalaLabel: 'Språkskala fra A1 til C2 med omtrentlige undervisningstimer. Sykepleierne når B1+/B2 etter over 650 timer.',
  skala: [
    { nivaa: 'A1', tekst: 'Nybegynner', timer: 'ca. 90–100 t' },
    { nivaa: 'A2', tekst: 'Grunnleggende', timer: 'ca. 180–200 t' },
    { nivaa: 'B1', tekst: 'Selvstendig', timer: 'ca. 350–400 t' },
    { nivaa: 'B1+ / B2', tekst: 'Her er sykepleierne våre', timer: '650+ t hos oss', her: true },
    { nivaa: 'C1', tekst: 'Avansert', timer: 'ca. 700–800 t' },
    { nivaa: 'C2', tekst: 'Nær morsmål', timer: 'ca. 1 000–1 200 t' },
  ],
  kilde: [
    { t: 'Til sammenligning kreves B1 muntlig for å få norsk statsborgerskap. ' },
    { t: 'Nivåene følger Det felles europeiske rammeverket for språk, slik de brukes i Norskprøven: ' },
    { a: 'HK-dir, Språknivåer', href: 'https://prove.hkdir.no/spraknivaer' },
    { t: '. Timetallene er veiledende og gjelder språkopplæring generelt – norske myndigheter oppgir ikke timer per nivå. B2 krever normalt 500–600 timer (' },
    { a: 'Cambridge', href: CAMBRIDGE },
    { t: ').' },
  ],
  klarer: {
    tittel: 'Dette klarer de fra første dag',
    punkter: [
      'Snakke med pasienter og pårørende om pleie, smerte, mat, søvn og hvordan dagen har vært',
      'Ta imot og gi rapport, og ringe lege med ISBAR',
      'Forstå muntlige beskjeder og skriftlige rutiner',
      'Dokumentere i journal med enkle, tydelige setninger',
      'Si fra når noe er uklart, og spørre til de har forstått',
    ],
  },
  tarTid: {
    tittel: 'Dette tar litt tid',
    punkter: [
      'Sterke dialekter og pasienter som snakker utydelig',
      'Raske samtaler i lunsjen der alle snakker i munnen på hverandre',
      'Humor, ironi og uttrykk',
      'Telefonsamtaler med dårlig lyd',
      'Lengre, mer nyanserte tekster i journalen',
    ],
  },
  // Solo móvil: botón que despliega la nota y las fuentes.
  lesMer: 'Mer om språknivået',
  merknad: 'Språket blir raskt enda bedre i jobb – jo lenger de blir, jo bedre norsk og jo mer integrert. Det er arbeidsgiveren som vurderer hva som er forsvarlig, og kommunen kan selv intervjue sykepleierne og høre språket før de ansetter.',
  // Short vertical de YouTube: miniatura junto a `merknad` y lightbox al hacer clic.
  video: {
    id: '4eaBePOnJYI',
    title: 'Hvordan lærer en spansk sykepleier norsk godt nok til å jobbe?',
    etikett: 'Se video',
    tekst: 'Læreren vår forteller',
  },
}

// TEMPORAL (propuestas para el clip «Hvordan er norsken?», ?norsk=1|2|3 en la
// vista previa): textos nuevos de cada propuesta. Al elegir una, se queda solo
// su parte y se borra el resto. La cita sale literal del .vtt del clip
// (public/assets/media/video/gwk-klipp-hvordan-er-norsken.nb.vtt, 5,2–14,5 s);
// la entradilla de la 2 reutiliza su primera frase («Mange kommuner lurer på
// hvordan språknivået er»).
export const NORSK_KLIPP = {
  // 1: tarjeta del hero sobre el vídeo.
  hero: { tittel: 'Hør selv: hvordan er norsken?', tekst: 'En av sykepleierne våre svarer på norsk' },
  // 2: banda propia justo después del hero.
  seksjon: {
    id: 'hor-selv',
    kicker: 'Hvordan er norsken?',
    tittel: 'Hør dem selv',
    ingress: 'Mange kommuner lurer på hvordan språknivået er. Her svarer en av sykepleierne våre – på norsk.',
    sitat: 'I begynnelsen var det veldig vanskelig, fordi det er et helt nytt språk, men nå trives jeg godt.',
    sitatFra: 'Sykepleier hos Global Working, i klippet',
    lenkeFor: 'Sykepleierne våre når B1+/B2 før de reiser.',
    lenke: { tekst: 'Hva betyr B1+/B2 i praksis?', href: '#b1' },
  },
  // 3: la pareja en #b1, los dos vídeos del mismo tamaño.
  par: {
    tittel: 'Læreren forklarer – sykepleieren viser det',
    ingress: 'Læreren forteller hvordan sykepleierne lærer norsk. Så svarer en av sykepleierne selv – på norsk.',
    laerer: { etikett: 'Læreren forklarer', tekst: 'Slik lærer sykepleierne norsk' },
    sykepleier: { etikett: 'Sykepleieren viser det', tekst: '«Hvordan går det med norsken?»' },
  },
}

// Póster local del Short de la profesora (el mismo que usa /spansk-i-alicante/helsenorsk):
// en la propuesta 3 evita pedir la miniatura a i.ytimg.com hasta el clic.
export const LAERER_POSTER = {
  src: `${M}gwk-video-helsenorsk-poster-540.webp`,
  srcSet: `${M}gwk-video-helsenorsk-poster-360.webp 360w, ${M}gwk-video-helsenorsk-poster-540.webp 540w`,
}

// Cierre único de la página: el bloque «Kontakt» común con el texto que antes
// llevaba la banda «Vil du se hvem som er klare nå?» y dos botones: el CTA de
// contacto de siempre y, como secundario, la Talentportalen. El teléfono sigue
// en la tarjeta de visita y en la barra inferior del móvil.
export const KONTAKT_SYK = {
  ...KONTAKT,
  tekst: `${KONTAKT.tekst} I Talentportalen ser kommunen CV-ene til sykepleierne, velger ut favoritter og avtaler intervjuer.`,
  knapper: [
    KONTAKT.knapper[0],
    { href: '/talentportalen', label: 'Se kandidatene i Talentportalen', stil: 'linje' },
  ],
}
