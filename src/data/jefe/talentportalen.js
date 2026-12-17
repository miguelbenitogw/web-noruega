/**
 * /talentportalen — textos literales de design/jefe/talentportalen.html.
 *
 * Se editan aquí sin tocar JSX. Los iconos (SVG) viven en la página.
 */

// Dónde viven el portal real y la omvisning (recorrido guiado) del sitio.
export const PORTAL_URL = 'https://talentportal.globalworking.net/'
export const TUR_URL = '/tutorial-talent-portal/index.html'

export const HERO = {
  bilde: { src: '/assets/media/gwk-sidehero-banner-1536.webp', width: 1536, height: 560 },
  brodsmule: { lenke: { href: '/', label: 'Forside' }, aktuell: 'Talentportalen' },
  tittel: 'Velg sykepleieren selv',
  tittelUthevet: '– i Talentportalen',
  ingress: 'Se hvilke sykepleiere som er klare for fast ansettelse, les profilene og inviter dem til intervju direkte.',
  ingressUthevet: 'Tilgangen er gratis for alle kommuner.',
  knapper: [
    { href: PORTAL_URL, label: 'Logg inn på portalen', stil: 'oransje' },
    { href: '#kontakt', label: 'Be om tilgang', stil: 'linje', track: 'portal_access_click', cta: 'be_om_tilgang' },
  ],
  // Antes gwk-kandidat-videopresentasjon (hecha con IA): ahora una sykepleier
  // real de Global Working en su trabajo en Noruega.
  foto: {
    src: '/assets/media/gwk-no-vakt-smil-1080.webp',
    srcSet: '/assets/media/gwk-no-vakt-smil-640.webp 640w, /assets/media/gwk-no-vakt-smil-1080.webp 1080w',
    sizes: '(min-width: 1024px) 320px, 100vw',
    width: 1080,
    height: 1440,
    alt: 'Smilende sykepleier fra Global Working på jobb i Norge',
    objectPosition: '50% 25%',
  },
  merkeTittel: 'CV og video',
  merkeTekst: 'Se kandidaten før intervjuet',
}

export const TALL = {
  label: 'Hvorfor stole på Talentportalen',
  punkter: [
    { tittel: 'ISO 9001:2015', tekst: 'sertifisert av TÜV Nord' },
    { tittel: 'Egen språkskole', tekst: 'i Alicante, med norsk og helsenorsk' },
    { tittel: 'Ikke et vikarbyrå', tekst: 'kommunen ansetter sykepleieren direkte' },
  ],
}

export const TUR = {
  kicker: 'Omvisning',
  tittel: 'Se Talentportalen i praksis',
  tekst: 'Se hvordan portalen fungerer med eksempelkandidater – fra innlogging til ansettelse. Omvisningen tar et par minutter.',
  href: TUR_URL,
  bilde: {
    src: '/assets/media/gwk-tp-oversikt-kandidater-1500.webp',
    width: 1500,
    height: 768,
    alt: 'Talentportalen: oversikt over tilgjengelige kandidater med status og filtre',
  },
  knapp: 'Start omvisningen',
  // Texto accesible del botón de cerrar del modal (mismo patrón que «Lukk video»)
  lukk: 'Lukk omvisningen',
}

export const FUNKSJONER = {
  tittel: 'Alt kommunen trenger for å velge riktig sykepleier',
  // ikon: nøkkel til SVG-ikonet i siden
  punkter: [
    { ikon: 'sok', tittel: 'Søk og filtre', tekst: 'Søk på navn, yrke eller kompetanse, for eksempel «intensiv». Filtrer på nasjonalitet, erfaring og førerkort.' },
    { ikon: 'kalender', tittel: 'Tilgjengelig fra', tekst: 'Se også sykepleiere som fortsatt er i norskopplæring, og hvilken måned de blir tilgjengelige. Planlegg oppstart i god tid.' },
    {
      ikon: 'kort',
      tittel: 'Tydelig status',
      tekst: 'Kandidatkort med foto, land, yrke og alder – og en farge som viser status.',
      status: [
        { farge: '#2E9E5B', label: 'Tilgjengelig' },
        { farge: '#E0B326', label: 'I opplæring' },
        { farge: '#8B5CC7', label: 'I prosess' },
      ],
    },
    { ikon: 'profil', tittel: 'Hele profilen', tekst: 'Anonymisert CV, språknivå, utdanning, arbeidserfaring og videopresentasjon samlet på ett sted.' },
    { ikon: 'hjerte', tittel: 'Favoritter', tekst: 'Merk kandidatene med hjertet, så ligger de samlet når teamet skal bestemme seg.' },
    { ikon: 'chat', tittel: 'Meld interesse og chat', tekst: 'Ett klikk sender en forespørsel til oss. Still spørsmål om kandidaten direkte i chatten med rekrutteringsteamet.' },
    { ikon: 'graf', tittel: 'Mine kandidater', tekst: 'Følg hver kandidat gjennom prosessen.', trinn: ['Presentert', 'Intervju', 'Tilbud', 'Ansatt'] },
    { ikon: 'las', tittel: 'Personvern i fokus', tekst: 'Profilene deles uten kontaktinformasjon, fødselsdato eller interne notater. Tilgangen er personlig og logges.' },
  ],
}

export const SLIK = {
  tittel: 'Slik bruker kommunen portalen',
  steg: [
    { nr: '01', tittel: 'Få tilgang', tekst: 'Ta kontakt med oss, så oppretter vi en personlig konto til kommunen.' },
    { nr: '02', tittel: 'Se kandidatene', tekst: 'Bla gjennom profiler med språknivå, fagbakgrunn, tilgjengelighet og video.' },
    { nr: '03', tittel: 'Inviter til intervju', tekst: 'Velg sykepleierne som passer, og inviter dem til intervju direkte.' },
    { nr: '04', tittel: 'Ansett fast', tekst: 'Kommunen ansetter sykepleieren direkte i fast stilling – uten mellomledd.' },
  ],
}

export const FORDELER = {
  tittel: 'Oversikt i sanntid – og kort vei til oss',
  punkter: [
    'Sanntidsoversikt over sykepleiere som er klare for fast ansettelse',
    'Detaljerte profiler med språknivå og erfaring',
    'Status på språk- og fagforberedelsen, så oppstarten kan planlegges tryggere',
    'Direkte dialog med rekrutteringsteamet underveis',
  ],
  gratis: 'Tilgangen er gratis for alle kommuner.',
  knapper: [
    { href: PORTAL_URL, label: 'Logg inn på portalen', stil: 'oransje' },
    { href: '#kontakt', label: 'Be om tilgang', stil: 'navy', track: 'portal_access_click', cta: 'be_om_tilgang' },
  ],
  bilde: {
    src: '/assets/media/gwk-tp-kandidatprofil-1500.webp',
    width: 1500,
    height: 768,
    alt: 'Talentportalen: kandidatprofil med sammendrag, språknivå og utdanning',
  },
}

// Variant del bloque Kontakt (claves como KONTAKT en felles.js)
export const KONTAKT_TAL = {
  kicker: 'Kontakt',
  tittel: 'Vil kommunen få tilgang til Talentportalen?',
  tekst: 'Ta kontakt, så oppretter vi en personlig konto og viser dere hvilke sykepleiere som er klare nå.',
  knapper: [
    { href: 'mailto:kontakt@globalworking.no?subject=Tilgang%20til%20Talentportalen', label: 'Send oss en e-post', stil: 'oransje' },
    { href: 'tel:+4740898448', label: 'Ring +47 408 98 448', stil: 'linje' },
  ],
}
