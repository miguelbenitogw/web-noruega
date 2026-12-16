/**
 * /vikar-eller-fast-sykepleier — textos literales de
 * design/jefe/vikar-eller-fast-sykepleier.html.
 *
 * Se editan aquí sin tocar JSX. Los fragmentos con enlaces o negritas van
 * como listas de trozos: { t: 'texto' }, { b: 'negrita' } y
 * { a: 'texto del enlace', href: '…' }.
 */

export const HERO = {
  bilde: {
    src: '/assets/media/og-sykepleier-bilde.jpg',
    objectPosition: '30% 35%',
  },
  brodsmule: { lenke: { href: '/', label: 'Forside' }, aktuell: 'Hvorfor fast sykepleier?' },
  kicker: 'Hvorfor fast sykepleier?',
  tittel: 'Faste sykepleiere –',
  tittelUthevet: 'ikke vikarer',
  ingress: 'Mange kommuner har dekket ledige stillinger med vikarer. Vi tilbyr noe annet: sykepleiere som kommunen ansetter fast. Her ser du hva det betyr for pasientene, teamet og økonomien.',
}

export const GEVINSTER = {
  label: 'Gevinster med faste sykepleiere',
  punkter: [
    { tittel: 'Trygghet for pasientene', tekst: 'Kjente ansikter fra vakt til vakt gir kontinuitet i pleien og færre overleveringer.' },
    { tittel: 'Avlastning for teamet', tekst: 'Mindre opplæring av nye vikarer – mer tid til pasientene og til hverandre.' },
    { tittel: 'Kompetanse som blir', tekst: 'Kunnskap om pasienter, rutiner og systemer blir i kommunen og vokser over tid.' },
    { tittel: 'Forutsigbar turnus', tekst: 'Stabil bemanning gjør det enklere å planlegge vakter og drive avdelingen.' },
  ],
}

export const BEHOV = {
  kicker: 'Når er vi riktig partner?',
  tittel: 'Når stillingen skal besettes over tid',
  tekst: 'Vi tilbyr ikke vikarer. Kortvarige behov som sykefravær og ferie dekker mange kommuner fortsatt via vikarbyrå. Vi hjelper når kommunen trenger sykepleiere som blir.',
  kortTittel: 'Ta kontakt med oss når',
  kortPunkter: [
    'en stilling står ledig over tid uten kvalifiserte søkere',
    'behovet er varig, ikke sesongbasert',
    'kommunen ønsker mindre innleie og mer stabile team',
  ],
}

export const SAMMENLIGNING = {
  kicker: 'Sammenligning',
  tittel: 'Fast sykepleier eller vikar – forskjellen punkt for punkt',
  kolOmrade: 'Område',
  kolVikar: 'Vikar via byrå',
  kolGw: 'Fast sykepleier via Global Working',
  // data-label de las celdas en móvil
  etikettVikar: 'Vikar via byrå',
  etikettGw: 'Fast via Global Working',
  rader: [
    { omrade: 'Ansettelse', vikar: 'Leid inn for en periode', gw: 'Fast ansatt – kommunen er arbeidsgiver' },
    { omrade: 'Pasientene', vikar: 'Kjente ansikter i perioden – men nye hver gang vikaren byttes ut', gw: 'Kjente ansikter og kontinuitet i pleien over tid' },
    { omrade: 'Pasientsikkerhet', vikar: 'Ny innføring i pasienter og rutiner hver gang vikaren byttes ut', gw: 'Personale som kjenner pasientene og rutinene over tid' },
    { omrade: 'Arbeidsmiljø', vikar: 'De faste ansatte lærer opp nye vikarer igjen og igjen', gw: 'Avlaster de faste ansatte' },
    { omrade: 'Kompetanse', vikar: 'Går ut av kommunen når oppdraget er over', gw: 'Blir i kommunen og vokser over tid' },
    { omrade: 'Turnusplanlegging', vikar: 'Stabil i perioden – men stillingen må dekkes på nytt når oppdraget er over', gw: 'Forutsigbar bemanning over tid' },
    { omrade: 'Bosted', vikar: 'Pendler eller reiser inn til vaktene', gw: 'Bor i kommunen og blir en del av lokalsamfunnet' },
    { omrade: 'Språk', vikar: 'Varierer – og kort tid i teamet gir lite rom til å utvikle språket', gw: 'Norsk B1+ og helsenorsk før første vakt – og stadig bedre norsk og integrering jo lenger de blir' },
    { omrade: 'Oppfølging', vikar: 'Byrået følger opp oppdraget, ikke sykepleierens integrering i kommunen', gw: 'Egen koordinator og norsktalende rådgiver, med jevnlige møter mellom sykepleieren, kommunen og oss' },
    { omrade: 'Kostnad over tid', vikar: 'Løpende innleiekostnad så lenge behovet varer', gw: 'Vanlig lønn som egen ansatt' },
    { omrade: 'Hvis det ikke fungerer', vikar: 'Ny innleie', gw: 'Prøvetid i starten – og ny sykepleier uten ekstra kostnad hvis det ikke fungerer de første månedene' },
  ],
}

export const KONTINUITET = {
  kicker: 'Pasientene og teamet',
  tittel: 'Kontinuitet gir trygghet',
  avsnitt: [
    'Når de samme sykepleierne går vaktene, kjenner de pasientene, journalene og rutinene. Det gir færre overleveringer mellom personer som ikke kjenner hverandre, og tryggere pleie.',
    'For de faste ansatte betyr det mindre opplæring av nye kolleger fra uke til uke, og mer tid til pasientene.',
    'Sykepleierne våre kjenner ISBAR og NEWS2 før de kommer, slik at de kommuniserer om pasienten på samme måte som resten av teamet fra første vakt.',
  ],
  faktum: {
    tall: 'Nesten 17 av 100 vakter',
    tekst: 'som var planlagt for sykepleiere i kommunene, ble ikke dekket av en sykepleier i 2025.',
    kilde: [
      'Kilde: ',
      { a: 'NSF, Planlagt og faktisk bemanning 2025', href: 'https://nyvev.nsf.no/sites/default/files/2025-06/planlagt_og_faktisk_bemanning_resultater_2025.pdf' },
    ],
  },
}

export const KOSTNAD = {
  id: 'kostnad',
  kicker: 'Kostnad over tid',
  tittel: 'Hva koster det å ikke ha faste sykepleiere?',
  avsnitt: [
    'Innleie er en løpende kostnad så lenge behovet varer. En fast sykepleier er en vanlig ansatt i kommunen, med vanlig lønn. I mange tilfeller koster vår løsning mindre enn en tidel av et bemanningsbyrå.',
    'Hos oss betaler kommunen per sykepleier – månedlig mens sykepleieren jobber, eller samlet. Vi har løsninger for alle kommuner, også for kommuner med stram økonomi eller som står i ROBEK-registeret.',
  ],
  uthevet: 'Hvis en sykepleier ikke trives eller slutter i starten, skaffer vi en ny uten ekstra kostnad.',
  faktum: {
    tall: '121 000 kroner',
    tekst: 'koster det i snitt når en sykepleier slutter – 181 000 kroner medregnet vakanse.',
    kilde: 'Kilde: Oslo Economics for KS',
  },
}

export const DISTRIKT = {
  kicker: 'Små kommuner og distrikter',
  tittel: 'En sykepleier som bor i kommunen',
  avsnitt: [
    'En fast sykepleier flytter til kommunen og blir en del av lokalsamfunnet. Det betyr mye i kommuner der det er langt til nærmeste by, og der vikarer ofte må reise inn til vaktene.',
    'Vi har sykepleiere som ønsker å jobbe i små kommuner og distriktene. I sesongen 2025–26 jobbet de blant annet i:',
  ],
  // Sin nombres de kommuner salvo Vågå y Sør-Fron (decisión del cliente, 16-12-2026).
  kommuner: ['Vågå'],
  lenke: { href: '/#kart', label: 'Se kartet over alle kommunene' },
  bilde: { src: '/assets/media/og-vaga.jpg', alt: 'Fjell og vann i Innlandet' },
}

export const OPPFOLGING = {
  id: 'oppfolging',
  kicker: 'Oppfølging',
  tittel: 'Vi slipper ikke taket etter oppstart',
  ingress: 'Ifølge våre anslag blir rundt 80 % av sykepleierne i Norge i mer enn to år. Oppfølgingen er en viktig grunn til det:',
  punkter: [
    'Sykepleieren har egen koordinator fra første dag i Norge',
    'Avdelingslederen har en norsktalende kontaktperson hos oss',
    'Jevnlige samtaler mellom sykepleieren, kommunen og vår norske rådgiver',
    'Vi setter sykepleieren i kontakt med andre spanske sykepleiere i området når det er mulig',
  ],
  bilde: {
    src: '/assets/media/nc-helse-equipo-noruega-640.webp',
    width: 640,
    height: 480,
    alt: 'Global Working-teamet samlet utendørs i Norge, ved sjøen',
  },
}

export const SPORSMAL = {
  kicker: 'Vanlige spørsmål',
  tittel: 'Det kommunene spør om',
  punkter: [
    { sp: 'Tilbyr dere vikarer?', svar: 'Nei. Vi rekrutterer kun sykepleiere som kommunen ansetter fast. Mange kommuner bruker fortsatt vikarbyrå til kortvarige behov, og våre sykepleiere til stillinger som skal besettes over tid.' },
    { sp: 'Hvem er arbeidsgiver?', svar: 'Kommunen. Sykepleieren ansettes direkte hos dere, normalt i fast stilling. Vi er ikke et vikarbyrå.' },
    {
      sp: 'Hvor raskt kan en sykepleier være på plass?',
      svar: [
        'Kommunen logger inn i ',
        { a: 'Talentportalen', href: '/talentportalen' },
        ', ser CV-ene, velger ut favoritter, intervjuer dem og ansetter den som passer best. Når valget er tatt, kan sykepleieren være på plass i løpet av 2–6 uker.',
      ],
    },
    { sp: 'Må vi ha rammeavtale for å bruke dere?', svar: 'Ikke nødvendigvis. Fra 1. juli 2026 er terskelen for offentlige anskaffelser 500 000 kroner eks. mva., og under terskelen kan kommunen kjøpe uten full konkurranse. Rekruttering er en annen tjeneste enn innleie, så en rammeavtale for vikarer dekker ikke nødvendigvis dette. Vi er også med i enkelte rammeavtaler.' },
    { sp: 'Hva skjer hvis sykepleieren slutter?', svar: 'Hvis en sykepleier ikke trives eller slutter i starten, skaffer vi en ny sykepleier uten ekstra kostnad.' },
  ],
}
