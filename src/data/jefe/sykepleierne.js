/**
 * /sykepleierne — textos literales de design/jefe/sykepleierne.html.
 *
 * Se editan aquí sin tocar JSX. Los fragmentos con enlaces o negritas van
 * como listas de trozos: { t: 'texto' }, { b: 'negrita' } y
 * { a: 'texto del enlace', href: '…' }.
 */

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
  foto: {
    src: `${M}gwk-syk-uniform-sykehjem-675.webp`,
    width: 675,
    height: 900,
    alt: 'Sykepleier fra Global Working i uniform på en norsk sykehjemsavdeling',
    objectPosition: '50% 40%',
  },
  merke: { tittel: 'Norsk autorisasjon', tekst: 'Norsk B1+/B2 og helsenorsk' },
}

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
// corto (`sted`) que antes iba en la fila de fotos de debajo.
// Las fotos de la fila de naturaleza (fjelltur, fjellsjø, nordlys) viven ahora aquí.
export const HVORFOR = {
  id: 'hvorfor',
  tittel: 'De kommer for å bli – ikke for en sesong',
  ingress: 'Sykepleierne våre har gjort et bevisst valg. De bruker måneder på å lære et nytt språk før de reiser. Dette er grunnene de oftest nevner.',
  grunner: [
    {
      tittel: 'En fast jobb',
      tekst: 'Mange sykepleiere i Spania går fra kontrakt til kontrakt. I Norge får de en fast stilling og kan planlegge livet.',
      bilde: { src: `${M}gwk-art-sommervikarer-570.webp`, width: 570, height: 760, alt: 'Sykepleier i uniform på jobb', pos: '50% 30%' },
    },
    {
      tittel: 'Tid til pasientene',
      tekst: 'De ønsker en hverdag der det er tid til god pleie, og ikke bare til å rekke over flest mulig pasienter.',
      bilde: { src: `${M}gwk-art-sor-fron-intervju-640.webp`, width: 640, height: 336, alt: 'Sykepleier sammen med en eldre beboer', pos: '30% 35%' },
    },
    {
      tittel: 'Faglig utvikling',
      tekst: 'Selvstendig ansvar, flat struktur og muligheter for videreutdanning er viktig for mange.',
      bilde: {
        src: `${M}nc-helse-equipo-noruega-1024.webp`,
        srcSet: `${M}nc-helse-equipo-noruega-640.webp 640w, ${M}nc-helse-equipo-noruega-1024.webp 1024w`,
        width: 1024,
        height: 768,
        alt: 'Helsepersonell fra Global Working samlet utendørs i Norge',
        pos: '45% 50%',
      },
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
      bilde: { src: `${M}gwk-syk-fjelltur-fjord-525.webp`, width: 525, height: 700, alt: 'Sykepleier på fjelltur med utsikt over en fjord', pos: '50% 62%' },
      sted: 'På fjelltur',
    },
    {
      tittel: 'Et nytt liv – på norsk',
      tekst: 'De lærer språket før de reiser og fortsetter å lære etter at de har begynt. Målet er å bli en del av kommunen.',
      bilde: { src: `${M}gwk-syk-fjellsjo-525.webp`, width: 525, height: 700, alt: 'Sykepleier ved en grønn fjellsjø', pos: '50% 58%' },
      sted: 'Oppstryn, Vestland',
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
      bilde: { src: `${M}gwk-syk-norsklaerer-900.webp`, width: 900, height: 599, alt: 'Norsklærer underviser hos Global Working', posSmal: '40% 50%' },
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
      tekst: 'Rapport, ISBAR, NEWS2, legemidler, dokumentasjon og samtaler med pasienter og pårørende – øvd i vårt eget øvingsrom.',
    },
    {
      bilde: { src: `${M}gwk-syk-samtale-nordmenn-525.webp`, width: 525, height: 700, alt: 'Sykepleiere i samtale med nordmenn', pos: '50% 40%', posSmal: '70% 40%' },
      merkelapp: 'Kultur',
      tittel: 'Norsk arbeidsliv',
      tekst: 'Flat struktur, medvirkning, tillit og direkte kommunikasjon. De møter også nordmenn og øver på hverdagssamtaler.',
    },
    {
      bilde: { src: `${M}gwk-syk-autoriserte-avdeling-900.webp`, width: 900, height: 675, alt: 'Autoriserte sykepleiere fra Global Working i uniform på en norsk avdeling', pos: '50% 45%' },
      tittel: 'Norsk autorisasjon',
      tekst: 'Autorisasjon som sykepleier fra Helsedirektoratet før første vakt.',
    },
    {
      bilde: { src: `${M}gwk-kandidat-videopresentasjon-700.webp`, width: 700, height: 524, alt: 'Kandidat spiller inn videopresentasjon til Talentportalen', pos: '62% 45%', posSmal: '72% 45%' },
      tittel: 'Kommunen velger',
      tekst: [
        { t: 'CV-er og videopresentasjoner i ' },
        { a: 'Talentportalen', href: '/talentportalen' },
        { t: ', intervju og fast ansettelse av den som passer best.' },
      ],
    },
    {
      bilde: { src: `${M}gwk-syk-trehus-fjord-420.webp`, width: 420, height: 560, alt: 'Sykepleier fra Global Working foran tradisjonelle trehus og en fjord', pos: '50% 55%' },
      tittel: 'Oppstart og oppfølging',
      tekst: 'Egen koordinator, norsktalende rådgiver og jevnlige møter med sykepleieren og kommunen.',
    },
  ],
  cta: {
    tittel: 'Klar til å møte kandidatene?',
    tekst: 'Se hvem som er klare til å reise nå.',
    knapp: { href: '/talentportalen', label: 'Gå til Talentportalen' },
  },
}

export const SPRAK = {
  id: 'b1',
  tittel: 'Hva betyr B1+/B2 i praksis?',
  ingress: [
    { t: 'Språknivå måles på en felles europeisk skala fra A1 (nybegynner) til C2 (nær morsmål). Sykepleierne våre når ' },
    { b: 'B1+/B2' },
    { t: ' før de reiser – nivået for en ' },
    { b: 'selvstendig språkbruker' },
    { t: '. De klarer seg på norsk i hverdagen og på jobb, og har helsenorsk i tillegg. B2 er nivået Helsedirektoratet anbefaler for helsepersonell. Til sammenligning kreves B1 muntlig for å få norsk statsborgerskap.' },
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
  merknad: 'Språket blir raskt enda bedre i jobb – jo lenger de blir, jo bedre norsk og jo mer integrert. Det er arbeidsgiveren som vurderer hva som er forsvarlig, og kommunen kan selv intervjue sykepleierne og høre språket før de ansetter.',
  // Short vertical de YouTube: miniatura junto a `merknad` y lightbox al hacer clic.
  video: {
    id: '4eaBePOnJYI',
    title: 'Hvordan lærer en spansk sykepleier norsk godt nok til å jobbe?',
    etikett: 'Se video',
    tekst: 'Læreren vår forteller',
  },
}

export const HVERDAG = {
  id: 'hverdag',
  tittel: 'Sykepleierne våre i Norge',
  ingress: 'Bilder sykepleierne selv har delt fra jobb og fritid i norske kommuner.',
  bilder: [
    { src: `${M}gwk-syk-medisinrom-525.webp`, width: 525, height: 700, alt: 'Sykepleier i uniform på medisinrommet', pos: '50% 40%' },
    { src: `${M}gwk-syk-tre-pa-jobb-525.webp`, width: 525, height: 700, alt: 'Tre sykepleiere fra Global Working sammen på jobb', pos: '50% 40%' },
    { src: `${M}gwk-syk-glad-pa-vakt-800.webp`, width: 800, height: 600, alt: 'Glad sykepleier på vakt', pos: '55% 40%' },
    { src: `${M}gwk-syk-lofoten-420.webp`, width: 420, height: 560, alt: 'Sykepleier på fjelltur over en strand i Lofoten', pos: '50% 60%' },
  ],
}

export const TP = {
  tittel: 'Vil du se hvem som er klare nå?',
  tekst: 'I Talentportalen ser kommunen CV-ene til sykepleierne, velger ut favoritter og avtaler intervjuer.',
  knapp: { href: '/talentportalen', label: 'Gå til Talentportalen' },
}
