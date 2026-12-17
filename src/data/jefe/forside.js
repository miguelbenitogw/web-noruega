/**
 * Portada (/) — textos literales de design/jefe/global-working-kommuner_7.html.
 *
 * Se editan aquí sin tocar JSX. Los fragmentos con enlaces o negritas van
 * como listas de trozos: { t: 'texto' }, { b: 'negrita' } y
 * { a: 'texto del enlace', href: '…' }.
 */

// Hero de la portada (RammeHero). Escritorio: fondo de cielo y montaña con
// velo, sin foto enmarcada, y el hero llena la pantalla menos la cabecera con
// las cuatro cifras al pie. Móvil (movil-v4-hero.css): la foto de las tres
// sykepleiere (`foto`, real, vertical) llena la primera pantalla y el texto va
// encima, abajo; `objectPosition` sube el encuadre para que las caras queden
// por encima del texto.
export const HERO = {
  bilde: { src: '/assets/media/gwk-sidehero-banner-1536.webp', width: 1536, height: 560 },
  foto: {
    src: '/assets/media/gwk-syk-tre-pa-jobb-525.webp',
    srcSet: '/assets/media/gwk-syk-tre-pa-jobb-525.webp 525w',
    sizes: '100vw',
    width: 525,
    height: 700,
    alt: 'Tre sykepleiere fra Global Working sammen på jobb',
    objectPosition: '50% 18%',
  },
  // Se alternan con `foto` en el hero móvil para que se vea personal trabajando.
  fotoEkstra: [
    { src: '/assets/media/gwk-no-sykehjem-flagg-1080.webp', width: 1080, height: 1440, objectPosition: '50% 45%' },
    { src: '/assets/media/gwk-syk-autoriserte-avdeling-900.webp', width: 900, height: 675, objectPosition: '42% 50%' },
    { src: '/assets/media/gwk-no-korridor-to-1080.webp', width: 1080, height: 1440, objectPosition: '50% 35%' },
    { src: '/assets/media/gwk-norskkurs-klasse-1080.webp', width: 1080, height: 719, objectPosition: '55% 50%' },
    { src: '/assets/media/gwk-no-medisinrom-erfaren-640.webp', width: 640, height: 853, objectPosition: '50% 40%' },
  ],
  merke: { tittel: 'Fast ansatt', tekst: 'Kommunen ansetter dem i fast stilling' },
  kicker: 'For helse- og omsorgstjenester i kommune',
  tittelLinje: 'En fast sykepleier',
  tittelUthevet: '– ikke en vikar',
  ingress: 'Sykepleiere fra Spania og Frankrike, med norsk autorisasjon fra Helsedirektoratet, samt opplæring i norsk og helsenorsk.',
  ingressUthevet: 'Kommunen ansetter dem i fast stilling.',
  knappHoved: { href: '/talentportalen', label: 'Se tilgjengelig helsepersonell her' },
  knappLinje: { href: '#kontakt', label: 'Kontakt oss' },
  chipsLabel: 'Der sykepleierne jobber',
  chips: ['Sykehjem', 'Hjemmetjeneste', 'Helsehus og korttid', 'Små kommuner og distrikter'],
}

// Las cuatro cifras van dentro del hero, en una fila al pie (ya no es una franja aparte).
// `kort`: versión corta de cada cifra para el hero en móvil (resume `tekst`).
export const TALL = {
  label: 'Global Working i tall',
  punkter: [
    { tall: 'Nr. 1', tekst: 'Rekrutteringspartneren som har formidlet flest sykepleiere fra utlandet til den offentlige helsetjenesten i Norge hvert år siden 2018', kilde: 'Kilde: Helsedirektoratet', kort: 'formidler flest sykepleiere fra utlandet' },
    { tall: '2 000+', tekst: 'sykepleiere fra Spania, Portugal, Hellas, Italia og Frankrike inn i den norske helsetjenesten de siste 13 årene', kort: 'sykepleiere til Norge' },
    { tall: '120+', tekst: 'nye sykepleiere tilført den norske helsetjenesten hvert år', kort: 'nye sykepleiere hvert år' },
    { tall: '25+', tekst: 'kommuner har fått faste sykepleiere – og flere har bestilt igjen', kort: 'kommuner med faste sykepleiere' },
  ],
}

export const BIDRAG = {
  kicker: 'Vårt bidrag',
  tittel: 'Nye sykepleiere til den norske helsetjenesten – ikke de samme på nytt',
  uthevet: 'Vi tar ikke sykepleiere fra andre kommuner – vi tilfører nye til den norske helsetjenesten.',
  avsnitt: [
    'Mange kommuner får få eller ingen kvalifiserte søkere, og konkurrerer om de samme sykepleierne gang på gang. Når vakter står ubemannet eller dekkes av stadig nye vikarer, går det ut over kontinuiteten i pleien og pasientsikkerheten.',
    'Samtidig finnes det utdannede sykepleiere i Spania og Frankrike som ønsker å jobbe fast i Norge. For mange av dem handler det ikke bare om lønn, men om en fast stilling, faglig utvikling og muligheten til å bygge et stabilt liv her.',
  ],
  avslutning: 'Spania og Frankrike kan være den kanalen – når kandidatene er grundig utvalgt, opplært og forberedt på fast ansettelse.',
  // `oppdelt`: la misma cifra de `tall`, partida para que el número mande
  // (for + tall + etter, unidos con espacio, dan exactamente `tall`). Es solo
  // para la maqueta: el HTML estático (prerender) sigue leyendo `tall` entero.
  fakta: [
    {
      tall: '81 % av kommunene',
      oppdelt: { tall: '81 %', etter: 'av kommunene' },
      tekst: 'sier at det er ganske eller svært vanskelig å rekruttere sykepleiere.',
      kilde: [{ t: 'Kilde: ' }, { a: 'KS Arbeidsgivermonitor 2025', href: 'https://www.altinget.no/helse/artikkel/kommunene-sliter-litt-mindre-med-aa-skaffe-leger-og-sykepleiere' }],
    },
    {
      tall: 'Nesten 17 av 100 vakter',
      oppdelt: { for: 'Nesten', tall: '17 av 100', etter: 'vakter' },
      tekst: 'som var planlagt for sykepleiere i kommunene, ble ikke dekket av en sykepleier i 2025.',
      kilde: [{ t: 'Kilde: ' }, { a: 'NSF, Planlagt og faktisk bemanning 2025', href: 'https://nyvev.nsf.no/sites/default/files/2025-06/planlagt_og_faktisk_bemanning_resultater_2025.pdf' }],
    },
    {
      tall: '121 000 kroner',
      oppdelt: { tall: '121 000', etter: 'kroner' },
      tekst: 'koster det i snitt når en sykepleier slutter – 181 000 kroner medregnet vakanse.',
      kilde: [{ t: 'Kilde: Oslo Economics for KS' }],
    },
  ],
}

export const KART = {
  tittel: 'Fra Berlevåg i nord til Åmli i sør',
  tekst: 'I sesongen 2025–26 begynte sykepleierne våre å jobbe i 52 kommuner – i byene og i distriktene, fra Finnmark til Agder.',
  tall: [
    { tall: '120', tekst: 'sykepleiere i 2025–26' },
    { tall: '52', tekst: 'kommuner over hele landet' },
  ],
  topp: [
    { t: 'Flest sykepleiere i ' }, { b: 'Åfjord' }, { t: ' (8), ' }, { b: 'Voss' }, { t: ' (7) og ' }, { b: 'Vågå' },
    { t: ' (6).' },
    // Solo con ratón: en móvil no se enseña (mv-skjul, movil-v4-hero.css).
    { s: ' Hold musen over et punkt for å se kommunen.', c: 'mv-skjul' },
  ],
  forklaring: 'Jo større punkt, desto flere sykepleiere i kommunen',
  svgTittel: 'Kart over Norge med kommunene der sykepleierne våre jobbet i 2025–26',
  svgBeskrivelse: '120 sykepleiere i 52 kommuner, fra Berlevåg i nord til Åmli i sør. Flest i Åfjord, Voss og Vågå.',
  // Dos fotos reales junto a las cifras, para que se vea que son personas
  // trabajando. Pie solo con lo seguro: sin nombres ni lugares.
  folk: {
    tekst: 'Sykepleierne våre på jobb i Norge',
    bilder: [
      { src: '/assets/media/gwk-no-vakt-smil-640.webp', srcSet: '/assets/media/gwk-no-vakt-smil-640.webp 640w, /assets/media/gwk-no-vakt-smil-1080.webp 1080w', width: 640, height: 853, alt: 'Smilende sykepleier foran et medisinskap på jobb', pos: '50% 28%' },
      { src: '/assets/media/gwk-no-medisinrom-tommel-640.webp', srcSet: '/assets/media/gwk-no-medisinrom-tommel-640.webp 640w, /assets/media/gwk-no-medisinrom-tommel-1080.webp 1080w', width: 640, height: 481, alt: 'Sykepleier gir tommel opp på medisinrommet', pos: '50% 40%' },
    ],
  },
}

export const VIKAR_ELLER_FAST = {
  tittel: 'Vi rekrutterer kun faste sykepleiere',
  tekst: 'Global Working er ikke et vikarbyrå. Sykepleierne vi rekrutterer, ansettes fast i kommunen. Slik skiller det seg fra å leie inn vikarer:',
  kolonner: { omrade: 'Område', vikar: 'Vikar via byrå', gw: 'Fast sykepleier via Global Working', gwKort: 'Fast via Global Working' },
  rader: [
    { omrade: 'Kompetanse', vikar: 'Går ut av kommunen når oppdraget er over', gw: 'Blir i kommunen og vokser over tid' },
    { omrade: 'Bosted', vikar: 'Pendler eller reiser inn til vaktene', gw: 'Bor i kommunen og blir en del av lokalsamfunnet' },
    { omrade: 'Turnusplanlegging', vikar: 'Stabil i perioden – men stillingen må dekkes på nytt når oppdraget er over', gw: 'Forutsigbar bemanning over tid' },
  ],
  knapp: { href: '/vikar-eller-fast-sykepleier', label: 'Hvorfor fast sykepleier?' },
}

/**
 * Las seis preguntas: mosaico de fotos en escritorio y tarjetas en móvil.
 * `bilde` es decorativa (la pregunta es el contenido), así que va sin alt;
 * `pos` es el object-position del recorte. Todas son fotos reales.
 */
export const SPORSMAL = {
  tittel: 'Seks spørsmål vi ofte får – og svarene',
  tekst: 'Dette lurer kommunene oftest på før de ansetter sykepleiere gjennom oss. Velg et spørsmål for å se svaret.',
  kort: [
    {
      // Antes helse-nurses (foto genérica de espaldas): ahora dos sykepleiere reales de guardia en Noruega.
      bilde: { srcSet: '/assets/media/gwk-no-to-pa-vakt-640.webp 640w, /assets/media/gwk-no-to-pa-vakt-1080.webp 1080w', src: '/assets/media/gwk-no-to-pa-vakt-1080.webp', width: 1080, height: 810, pos: '50% 30%' },
      tag: 'Etikk',
      tittel: 'Er det riktig å hente sykepleiere fra et annet land?',
      tekst: [
        { t: 'Vi rekrutterer kun fra EU/EØS-land, og ingen av dem står på ' },
        { a: 'WHOs liste', href: 'https://www.who.int/publications/i/item/9789240069787' },
        { t: ' over land med kritisk mangel på helsepersonell. ' },
        { a: 'Mange sykepleiere i Spania jobber på korte, midlertidige kontrakter', href: '/nyheter/spania-og-sykepleiere' },
        { t: '. Vi tilbyr dem det de ikke får hjemme: en fast stilling.' },
      ],
    },
    {
      bilde: { srcSet: '/assets/media/nc-silje-pizarra-640.webp 640w, /assets/media/nc-silje-pizarra-1024.webp 1024w, /assets/media/nc-silje-pizarra-1440.webp 1440w', src: '/assets/media/nc-silje-pizarra-1024.webp', width: 1024, height: 682, pos: '30% 30%' },
      tag: 'Språk',
      tittel: 'Snakker de godt nok norsk?',
      tekst: [{ t: 'Opptil 650 timer norsk og kurs i helsenorsk på B1 og B2 før første vakt. De kjenner ISBAR, NEWS2 og Felleskatalogen – verktøyene teamet allerede bruker.' }],
      lenke: { href: '/spansk-i-alicante/helsenorsk', label: 'Les om helsenorsk' },
    },
    {
      bilde: { srcSet: '/assets/media/gwk-syk-fjellsjo-525.webp 525w', src: '/assets/media/gwk-syk-fjellsjo-525.webp', width: 525, height: 700, pos: '50% 80%' },
      tag: 'Varighet',
      tittel: 'Blir de, eller reiser de hjem?',
      tekst: [{ t: 'Ifølge våre anslag blir rundt 80 % av sykepleierne i Norge i mer enn to år. Sykepleieren har egen koordinator, en norsktalende rådgiver og kontakt med andre sykepleiere i området. Slutter en sykepleier i starten, skaffer vi en ny uten ekstra kostnad.' }],
      lenke: { href: '/vikar-eller-fast-sykepleier#oppfolging', label: 'Se hvordan vi følger opp' },
    },
    {
      bilde: { srcSet: '/assets/media/gwk-syk-autoriserte-avdeling-900.webp 900w', src: '/assets/media/gwk-syk-autoriserte-avdeling-900.webp', width: 900, height: 675, pos: '50% 40%' },
      tag: 'Pris',
      tittel: 'Blir det like dyrt som vikarbyrå?',
      tekst: [{ t: 'Nei, modellen er en annen. Kommunen betaler per sykepleier – månedlig eller samlet – og sykepleieren får vanlig lønn som egen ansatt. Det er ingen løpende innleiekostnad. I mange tilfeller koster det mindre enn en tidel av et bemanningsbyrå.' }],
      lenke: { href: '/vikar-eller-fast-sykepleier#kostnad', label: 'Se hva fast ansettelse betyr for økonomien' },
    },
    {
      bilde: { srcSet: '/assets/media/gwk-vikar-oppfolging-team-1024.webp 1024w, /assets/media/gwk-vikar-oppfolging-team-1440.webp 1440w, /assets/media/gwk-vikar-oppfolging-team-1920.webp 1920w', src: '/assets/media/gwk-vikar-oppfolging-team-1024.webp', width: 1024, height: 768, pos: '50% 45%' },
      tag: 'Anskaffelse',
      tittel: 'Blir det mye ekstra arbeid for kommunen?',
      tekst: [{ t: 'Fra 1. juli 2026 er terskelen for offentlige anskaffelser 500 000 kroner eks. mva. Under terskelen kan kommunen kjøpe uten full konkurranse. Rekruttering er en annen tjeneste enn innleie, så en rammeavtale for vikarer dekker ikke nødvendigvis dette. Vi er også med i enkelte rammeavtaler.' }],
      lenke: { href: '/nyheter/innkjopsgrense-juli-2026', label: 'Les mer om den nye terskelen' },
    },
    {
      bilde: { srcSet: '/assets/media/gwk-syk-glad-pa-vakt-800.webp 800w', src: '/assets/media/gwk-syk-glad-pa-vakt-800.webp', width: 800, height: 600, pos: '50% 30%' },
      tag: 'Tid',
      tittel: 'Hvor raskt kan vi få en sykepleier?',
      tekst: [{ t: 'Vi har sykepleiere klare til å reise nær sagt hele året. Kommunen logger inn i Talentportalen, ser CV-ene, velger ut favoritter, intervjuer dem og ansetter den som passer best. Når valget er tatt, kan sykepleieren være på plass i løpet av 2–6 uker.' }],
      lenke: { href: '/talentportalen', label: 'Se ledige profiler i Talentportalen' },
    },
  ],
}

/** Palabras de interfaz del botón de cada pregunta (fuera de SPORSMAL para que el prerender no las publique como texto). */
export const SPORSMAL_KNAPP = { apne: 'Se svaret', lukk: 'Lukk' }

export const MEDIA = {
  tittel: 'Kommunene og sykepleierne våre i media',
  tekst: 'Lokale og nasjonale medier har fortalt om sykepleierne våre og kommunene de jobber i.',
  // Nyeste først. Datoene er sjekket mot sakene (16.12.2026). Kommunal Rapport
  // er annonsørinnhold fra Global Working og er merket slik.
  saker: [
    {
      medie: 'kommunalrapport',
      merke: 'Annonsørinnhold',
      kommune: 'Sør-Fron og Vågå',
      dato: '10. november 2026',
      tittel: 'Flere kommuner tenker nytt om rekruttering av helsepersonell',
      href: 'https://annonse.kommunal-rapport.no/annonse/flere-kommuner-tenker-nytt-om-rekruttering-av-helsepersonell/881815',
      tekst: 'Sør-Fron og Vågå forteller hvordan de fikk faste sykepleiere fra Europa.',
      lenketekst: 'Les saken',
    },
    {
      medie: 'snasningen',
      merke: 'For abonnenter',
      kommune: 'Snåsa',
      dato: '26. juli 2026',
      tittel: 'Fra Spania til Snåsa: – Norsk er vanskelig, men snåsisk er vanskeligst',
      href: 'https://www.snasningen.no/fra-spania-til-snasa-norsk-er-vanskelig-men-snasisk-er-vanskeligst/s/5-118-111570',
      tekst: 'Ana og Andrea stortrives i Snåsa og på Snåsa sykeheim.',
      lenketekst: 'Les saken',
    },
    {
      medie: 'nrk',
      merke: 'Video',
      kommune: 'Vågå',
      dato: '20. mai 2026',
      tittel: 'Spanjoler hjelper Vågå',
      href: 'https://www.nrk.no/video/spanjoler-hjelper-vaagaa_9d0dea8c-8b8a-4f14-96d5-389e72da1c50',
      tekst: 'Spanske sykepleiere får fast jobb på Helseheimen i Vågå.',
      lenketekst: 'Se innslaget',
    },
    {
      medie: 'gd',
      merke: 'For abonnenter',
      kommune: 'Vågå',
      dato: '17. mai 2026',
      tittel: '– Det tok to dagar å forstå kva «fjernsyn» var',
      href: 'https://www.gd.no/det-tok-to-dagar-a-forsta-kva-fjernsyn-var/f/5-18-2514844',
      tekst: 'Raúl og Daniel bytta spansk sol med snø og dialekt – og sjarmerer pasientane.',
      lenketekst: 'Les saken',
    },
    {
      medie: 'fagbladet',
      merke: null,
      kommune: 'Larvik',
      dato: '9. juni 2023',
      tittel: 'Sykepleier Violeta tredoblet lønna og fikk halvparten så mange pasienter',
      href: 'https://www.fagbladet.no/nyheter/sykepleier-violeta-tredoblet-lonna-og-fikk-halvparten-sa-mange-pasienter/176335',
      tekst: 'Violeta kom til Norge i 2018 og jobber fast på et kommunalt sykehjem i Larvik.',
      lenketekst: 'Les saken',
    },
  ],
}
