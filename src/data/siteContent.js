import { IMAGES } from '../assets/images.js'

// Contenido central de toda la web.
//
// Se edita AQUÍ, en el fichero, y se publica con un commit. El panel /admin que
// mencionaba este comentario se eliminó junto con Supabase y esa ruta devuelve
// 404 desde entonces.
//
// Ojo: lo que escribas aquí puede estar pisado por src/data/publishedContent.js,
// que es el volcado del contenido que estaba publicado y que gana en el merge
// de src/hooks/useContent.js. Si cambias algo y no se ve, miralo ahí.
const siteContent = {
  // Credenciales del primer pantallazo (ver src/components/ui/TrustMarks.jsx).
  // Mismas palabras que la meta description de la portada en src/lib/seo.js.
  trustMarks: {
    label: 'Fakta om Global Working',
    items: [
      'ISO 9001:2015-sertifisert av TÜV Nord',
      'Egen språkskole i Alicante',
      'Over 2 000 sykepleiere har startet i Norge',
      'Ikke et vikarbyrå: dere ansetter kandidaten direkte',
    ],
  },
  hero: {
    badge: 'Norges ledende rekrutteringspartner',
    h1First: 'Har dere behov for',
    h1Highlight: 'arbeidskraft?',
    description: 'Global Working er verdens største språkskole som underviser i norsk utenfor Skandinavia. Vi spesialiserer oss på norsk språk- og kulturopplæring for søreuropeiske fagfolk, og kobler dem med arbeidsgivere i Norge. Vi følger kandidatene fra første norsktime til trygg oppstart i jobb.',
    imageUrl: IMAGES.equipoGw2025,
    imageAlt: 'Rundt 30 ansatte i Global Working smiler og vinker foran en mur med planter og blomster',
    imageCaption: 'Teamet i Global Working.',
    cta1: 'Slik jobber vi',
    cta2: 'Kontakt oss',
    stats: [
      { value: '2014', label: 'Grunnlagt', animate: false },
      { value: '50+', label: 'Ansatte', animate: true },
      { value: '2000+', label: 'Sykepleiere som har startet i Norge', animate: true },
      { value: '95%', label: 'Retensjonsgrad', animate: true },
    ],
  },

  homeServices: {
    label: 'Våre tjenester',
    heading: 'Vårt tilbud til norske arbeidsgivere',
    description: 'Vi kobler norske arbeidsgivere med kvalifiserte fagfolk fra Sør-Europa – forberedt med språk, kultur og fagkompetanse.',
    readMoreLabel: 'Les mer',
    sections: [
      { title: 'Vår rekrutteringsmodell', description: 'Vi finner, forbereder og følger opp fagfolk fra Sør-Europa til trygg oppstart i Norge. Opptil 650 timer norskopplæring.', href: '/vr-rekrutteringsmodell' },
      { title: 'Helsesektor', description: 'Norges største leverandør av sykepleiere utenfra Skandinavia. Spesialisert helsefaglig forberedelse siden 2014.', href: '/' },
      { title: 'Talentportalen', description: 'Se tilgjengelige kandidater for fast ansettelse direkte i vår nye kandidatportal.', href: '/talentportalen' },
      { title: 'Om Global Working', description: 'Grunnlagt i 2014. 50+ ansatte. ISO 9001:2015-sertifisert av TÜV Nord. Hovedkontor i Alicante med kontor i Oslo.', href: '/om-oss' },
    ],
  },

  homeStats: [
    { value: '2000+', label: 'Sykepleiere som har startet i Norge' },
    { value: '95%', label: 'Retensjonsgrad' },
    { value: '25 000+', label: 'Undervisningstimer i norsk' },
  ],

  homeHealth: {
    label: 'Helsesektoren',
    heading: 'Vi støtter det norske helsevesenet',
    description: 'Global Working er den største leverandøren av sykepleiere utenfra Skandinavia til Norge. Siden 2014 har vi spesialisert oss på å utdanne og kvalifisere sykepleiere fra Spania, Italia og Frankrike for arbeid i norsk helsesektor.',
    imageUrl: IMAGES.homeMetricsTeam,
    imageAlt: 'Global Working-teamet i møte med norske arbeidsgivere',
    cta: 'Les mer om helse',
  },

  homeVideos: {
    label: 'Innblikk',
    heading: 'Bli kjent med Global Working',
    description: 'Få et innblikk i hverdagen vår, kandidatene og veien til en trygg oppstart i Norge.',
    watchLabel: 'Se video',
    provider: 'youtube',
    items: [
      {
        id: 'Xw7XZIjUhwg',
        title: 'Bli kjent med Pablo og Belén',
        description: 'Møt Pablo og Belén – to av fagfolkene som har tatt veien fra Sør-Europa til jobb i Norge med Global Working.',
        uploadDate: '2026-06-17',
        poster: '',
      },
      {
        id: '4eaBePOnJYI',
        title: 'Hvordan lærer en sykepleier norsk?',
        description: 'Slik lærer en spansk sykepleier norsk godt nok til å jobbe trygt i den norske helsesektoren.',
        uploadDate: '2026-06-17',
        poster: '',
      },
      {
        id: 'g0PLD0-dcMA',
        title: 'Norsk i praksis: Oliver forteller',
        description: 'Oliver forteller hvordan en sykepleier øver på norsk i praksis i en travel arbeidshverdag.',
        uploadDate: '2026-06-17',
        poster: '',
      },
    ],
  },

  homeContact: {
    label: 'Kontakt',
    heading: 'Ønsker du å vite mer?',
    description: 'Du treffer oss på e-post eller telefon. Vi tar kontakt så snart vi har mulighet.',
    cta: 'Send oss en melding',
  },

  spanskAlicanteTeaser: {
    label: 'Nytt konsept i Alicante',
    heading: 'Bo gratis i Alicante med Spansk i Alicante',
    description: 'Bli en del av hverdagen hos Global Working i Spania. Du bidrar som samtaleassistent rundt 15 timer i uken og får bolig, sosialt miljø og internasjonal erfaring tilbake.',
    imageUrl: IMAGES.spanskClaseBandera,
    imageAlt: 'Klasserom i Alicante med lærer foran en tavle og et spansk flagg på veggen',
    cta: 'Utforsk Spansk i Alicante',
  },

  spanskAlicantePage: {
    breadcrumb: 'Spansk i Alicante',
    heroTitle: 'Bo gratis i Alicante',
    heroSubtitle: 'Bli en del av hverdagen til Global Working i Spania',
    heroImageUrl: IMAGES.spanskAlicanteBeachPalms,
    heroImageAlt: 'Strand og palmer i Alicante',
    intro: 'Spansk i Alicante er en enkel måte å teste livet i Spania på, med bolig, mennesker og en hverdag allerede på plass. Du bor sammen med 2 til 3 spanske studenter som lærer norsk og bidrar sosialt i miljøet rundt skolen.',
    exchangeNote: 'Tenk deg en hverdag hvor du våkner opp i Alicante, går ned til en kaffe i sola, og vet at du allerede har et sosialt miljø rundt deg. Spansk i Alicante er ikke et typisk opphold. Det er en enkel måte å teste livet i Spania på, med bolig, mennesker og en hverdag allerede på plass. Dette er et opphold hvor du bor gratis i Alicante sammen med 2 til 3 spanske studenter som lærer norsk.\n\nHos språkskolen Global Working lærer spanske fagfolk norsk. I bytte mot gratis bolig bidrar du i hverdagen rundt skolen, og har samtaler med våre studenter på norsk. Du jobber rundt 15 timer i uken, og resten av tiden er din egen. Du kan fylle fritiden din med spansk kurs, deltidsjobb, studier eller bare livet i Alicante. Hvis du ønsker spanskkurs, så hjelper vi deg med å finne det. Dette programmet kan du være en del av fra september til desember eller januar til mai.',
    roleImageUrl: IMAGES.spanskAlicantePromenade,
    roleImageAlt: 'Sosial hverdag og samtaler i Alicante',
    roleTitle: 'Hva gjør du som samtaleassistent?',
    roleItems: [
      'Ha samtaletimer eller språkkafé på norsk',
      'Være litt lærerassistent i undervisning',
      'Delta i lunsj med elevene',
      'Hjelpe med CV og søknader',
      'Arrangere små sosiale aktiviteter',
    ],
    benefitsTitle: 'Hva får du?',
    benefitsItems: [
      'Gratis bolig i Alicante sammen med spanjoler',
      'Et sosialt miljø fra dag én',
      'Internasjonal erfaring',
      'En hverdag med struktur og frihet',
      'Erfaring som er relevant å ha på CV',
    ],
    weekTitle: 'Hvordan ser en vanlig uke ut?',
    weekItems: [
      'Ca 13 timer bidrag på skolen',
      '2 timer lunsj og sosial tid med elevene',
      'Resten av tiden og helgene er fri',
      'Mange kombinerer med spanskkurs, studier på nett eller deltidsjobb',
    ],
    testimonialQuote: 'Det har vært en sann glede å ha vært i Alicante sammen med Global Working. Jeg har fått gode venner, praktisert mye spansk og hatt stor frihet i samtaletimene.',
    testimonialAuthor: 'Oliver Payne, samtaleassistent vår 2026',
    testimonialImageUrl: 'https://hahqimviirkkzkvmusga.supabase.co/storage/v1/object/public/content-media/spansk-alicante/testimonial-oliver.jpg',
    testimonialImageAlt: 'Oliver Payne',
    beachCollageUrl: 'https://hahqimviirkkzkvmusga.supabase.co/storage/v1/object/public/content-media/spansk-alicante/beach-collage.jpg',
    beachCollageAlt: 'Hverdagen i Alicante – strand, surf og sosialt miljø',
    spanishCourseTitle: 'Spanskkurs',
    spanishCourseItems: [
      '2 til 15 timer i uken',
      'Du velger nivå og intensitet selv',
      'Kursene betales av deg',
    ],
    fitTitle: 'Hvem passer dette for?',
    fitItems: [
      'Deg som har friår',
      'Deg som studerer på nett',
      'Deg som vil teste livet i Spania uten for mye risiko',
      'Deg som vil lære spansk i praksis',
      'Deg som vil ha en sosial hverdag, ikke bare et opphold',
    ],
    cityTitle: 'Litt om livet i Alicante',
    cityImageUrl: IMAGES.spanskAlicanteCityView,
    cityImageAlt: 'Byliv og utsikt i Alicante',
    cityItems: [
      'Strand og promenade',
      'Mange unge og studenter',
      'Kafeer, restauranter og uteliv',
      'Lett å bli kjent med folk',
    ],
    socialTitle: 'Følg hverdagen',
    socialInstagram: 'Instagram: Spansk i Alicante',
    socialTikTok: 'TikTok: Spansk i Alicante',
    instagramUrl: 'https://www.instagram.com/globalworking',
    tiktokUrl: 'https://www.tiktok.com/@globalworking',
    processTitle: 'Klar for å teste livet i Spania?',
    processSteps: [
      'Send inn interesse',
      'Kort prat med oss',
      'Vi ser om dette passer for deg',
      'Klar for Alicante',
    ],
    ctaPrimary: 'Søk nå!',
    ctaSecondary: 'Send oss en melding',
    visionLinkLabel: 'Les hvorfor Spansk i Alicante finnes',
    livetSomStudentLinkLabel: 'Livet som student i Alicante',
  },

  spanskAlicanteVision: {
    breadcrumb: 'Hvorfor finnes Spansk i Alicante?',
    title: 'Hvorfor finnes Spansk i Alicante?',
    imageUrl: IMAGES.spanskAlicanteCastleArch,
    imageAlt: 'Historisk arkitektur og stemning i Alicante',
    sidebarImageUrl: 'https://hahqimviirkkzkvmusga.supabase.co/storage/v1/object/public/content-media/spansk-alicante/group-office.jpg',
    sidebarImageAlt: 'Gruppe hos Global Working i Alicante',
    intro: 'Spansk i Alicante er en viktig del av hvordan vi forbereder sykepleiere fra Sør-Europa på et liv og en jobb i Norge. Språk alene er ikke nok. Det som ofte mangler er det som skjer mellom linjene i hverdagen.',
    sections: [
      {
        heading: 'Din rolle i det',
        body: 'Som samtaleassistent blir du en naturlig del av læringsprosessen. Gjennom samtaler, lunsj og sosiale initiativ gjør du språket levende og gir deltakerne et første møte med norsk kultur og kommunikasjon.',
      },
      {
        heading: 'Hva får du igjen?',
        body: 'Du blir en del av et sosialt miljø fra start, bor sammen med deltakere og bygger relasjoner på tvers av språk og kultur. Oppholdet gir perspektiv, internasjonal erfaring og praktisk språkbruk.',
      },
    ],
    highlights: [
      'Innsikt i en annen kultur på nært hold',
      'Mulighet til å lære språk i praksis',
      'Erfaring som er relevant både personlig og profesjonelt',
    ],
  },

  contacts: [
    { name: 'Miriam Svendsen', role: 'Rekrutteringsansvarlig', email: 'miriam.svendsen@globalworking.net', phone: '+47 919 00 649', imageUrl: IMAGES.contactMiriam, imageAlt: 'Miriam Svendsen' },
    { name: 'Gro Anette Nordskog', role: 'Kandidatoppfølging', email: 'gro.anette@globalworking.net', phone: '+47 408 98 448', imageUrl: IMAGES.contactGro, imageAlt: 'Gro Anette Nordskog' },
  ],

  rekrutteringHero: {
    breadcrumb: 'Vår rekrutteringsmodell',
    h1: 'Hva gjør Global Working?',
    description: 'Vi finner og presenterer de mest relevante menneskene til din virksomhet, og følger prosessen helt frem til trygg oppstart.',
  },

  rekrutteringCollab: {
    label: 'Samarbeidsmodell',
    heading: 'Slik samarbeider vi med dere',
    p1: 'Global Working er ikke et bemanningsbyrå. Vi forbereder kandidatene gjennom strukturert opplæring. Deretter ansetter dere kandidaten direkte – uten mellomledd.',
    p2: 'Samarbeidet starter med en uforpliktende kartlegging av ditt behov. Vi presenterer så kvalifiserte kandidater som matcher kravene dere har satt.',
    p3: 'Gjennom vår nye kandidatportal kan arbeidsgivere selv se tilgjengelige kandidater og invitere til intervju.',
    imageUrl: IMAGES.oficinaAbierta,
    imageAlt: 'Ansatte ved arbeidsplassene sine i kontorlandskapet til Global Working i Alicante',
    cta1: 'Kontakt oss',
    cta2: 'Se kandidatportalen',
  },

  helseHero: {
    breadcrumb: 'Helsesektor',
    h1: 'Rekruttering av helsepersonell',
    description: 'Vår rekruttering av helsepersonell dekker hele prosessen – fra utvelgelse og språkopplæring til trygg oppstart i norske kommuner og helseforetak.',
    imageUrl: IMAGES.enfermeria,
    imageAlt: 'Helsepersonell i opplæring gjennom Global Working',
  },

  helsePhases: {
    label: 'Rekrutteringsprosessen',
    heading: 'Slik rekrutterer vi sykepleiere til Norge',
    description: 'Prosessen vår er delt inn i tydelige faser, fra språkopplæring til oppfølging i jobb, slik at både kandidat og arbeidsgiver får en trygg start.',
    phases: [
      {
        number: '01',
        title: 'Språk og faglig forberedelse',
        description: 'Kandidatene gjennomfører opptil 650 undervisningstimer i norsk, helseterminologi og praktisk språkbruk i kliniske situasjoner. Undervisningen dekker alt fra dagligdagse samtaler til faglig dokumentasjon og kommunikasjon med pasienter og kollegaer. Kandidatene øver på reelle situasjoner fra norsk helsevesen slik at de er klare for arbeidslivet fra første dag.',
        formats: [
          { label: 'Fysisk i Alicante', duration: '5 måneder' },
          { label: 'Kombinasjon fysisk og nett', duration: '7 måneder' },
          { label: 'Full nettbasert opplæring', duration: '9 måneder' },
        ],
      },
      {
        number: '02',
        title: 'Strukturert overgang til jobb',
        description: 'Mot slutten av opplæringen gjennomføres intervju med arbeidsgiver, og oppstart og avreisedato avtales med begge parter. Kandidatene reiser til Norge når kurset er fullført.',
        formats: null,
      },
      {
        number: '03',
        title: 'Ekstra oppfølging ved behov',
        description: 'Ved behov tilrettelegger vi individuell språktrening før og etter avreise. Vi kjører 17–20 opplæringsgrupper årlig for å sikre kontinuitet.',
        formats: null,
      },
    ],
  },

  livetSomStudent: {
    breadcrumb: 'Livet som student',
    heroTitle: 'Livet som student',
    heroSubtitle: 'Slik forbereder vi kandidatene våre til livet og arbeidet i Norge.',
    heroImageUrl: IMAGES.spanskAlicanteBeachPalms,
    heroImageAlt: 'Studentlivet i Alicante',
    introTitle: 'Livet som student i Alicante',
    introP1: 'Før kandidatene våre kommer til Norge, gjennomfører de en opplæringsperiode i Alicante med fokus på språk, kultur og forberedelse til arbeid i Norge.',
    introP2: 'Dette er mer enn et kursopphold. Kandidatene går inn i et strukturert pensum med mål for å lære norsk til å bruke språket aktivt i praksis. Samtidig får de en forståelse for hvordan det er å leve og arbeide i Norge.',
    undervisningTitle: 'Undervisningen',
    undervisningP1: 'Undervisningen i Alicante omfatter 650 timer norsk og er lagt opp som en strukturert og praktisk opplæring. Fokuset er på hvordan språket brukes i arbeidshverdagen. Kandidatene jobber med situasjoner de vil møte i helsetjenester, og utvikler gode ferdigheter i både muntlig og skriftlig kommunikasjon.',
    undervisningP2: 'Dette gir et solid grunnlag for en mer fruktbar overgang til norsk arbeidsliv.',
    undervisningImageUrl: IMAGES.spanskAlicantePromenade,
    undervisningImageAlt: 'Undervisning i Alicante',
    helseTitle: 'Norsk for helsesektoren',
    helseP1: 'Som en del av programmet har Global Working utviklet en egen pensumbok som brukes i undervisningen. Boken er laget spesielt for dette programmet og er yrkesrettet mot stillinger som sykepleier og helsefagarbeider – med fokus på hverdagssituasjoner kandidatene faktisk vil møte i norsk helsetjeneste, som i hjemmesykepleien.',
    helseP2: 'Parallelt med den ordinære undervisningen følger kandidatene også et eget helsenorskfokus. Det som gjør undervisningen ekstra konkret, er at helsenorsk undervises av spanske sykepleiere som selv har gått gjennom Global Working-programmet og siden vendt tilbake til Spania for å lære opp nye kandidater. De kjenner språket, kulturen og overgangen til norsk arbeidsliv på nært hold og det gjenspeiles i undervisningen.',
    helseP3: 'Helsenorsk er en sentral del av programmet. Her jobber kandidatene målrettet med språk som brukes i norsk helsetjeneste, blant annet:',
    helseItems: [
      'Dialog med pasienter',
      'Fagterminologi',
      'Dokumentasjon og rapportering',
      'Samhandling med kollegaer',
    ],
    helseP4: 'Målet er at kandidatene ikke bare skal forstå språket, men kunne bruke det aktivt i relevante arbeidssituasjoner. Undervisningen inkluderer også simuleringer, hvor kandidatene øver på realistiske situasjoner de vil møte i møte med pasienter.',
    helseImageUrl: IMAGES.spanskAlicantePromenade,
    helseImageAlt: 'Helsenorsk undervisning',
    samtaleTitle: 'Samtaleassistenter',
    samtaleP1: 'En viktig del av oppholdet er møtet med våre norske samtaleassistenter. Dette er unge nordmenn som bor sammen med kandidatene i Spania og bidrar til språktrening gjennom daglige samtaler.',
    samtaleP2: 'Dette gir kandidatene mulighet til å bruke språket i mer uformelle situasjoner. Gjennom samtaler, felles måltider og aktiviteter får de innsikt i hvordan nordmenn kommuniserer i praksis. Det bidrar til:',
    samtaleItems: [
      'Mer naturlig språkflyt',
      'Bedre forståelse av norsk kultur',
      'Større trygghet i sosiale og profesjonelle situasjoner',
    ],
    samtaleP3: 'De som har rollen som samtaleassistenter er med på å gjøre språket levende i hverdagen. De bor sammen med deltakerne og bidrar til gode, felles opplevelser.',
    samtaleP4: 'Dette er en viktig del av hvordan vi forbereder kandidatene på livet og arbeidshverdagen i Norge.',
    samtaleImageUrl: IMAGES.spanskAlicantePromenade,
    samtaleImageAlt: 'Samtaleassistenter i Alicante',
    fellesskapTitle: 'Fellesskap og aktiviteter',
    fellesskapP1: 'En viktig del av oppholdet er miljøet rundt skolen. Kandidatene bor og tilbringer mye tid sammen, noe som skaper et sterkt sosialt fellesskap. Dette gir både støtte i læringsprosessen og en trygg ramme i en periode hvor mye er nytt.',
    fellesskapP2: 'Mange beskriver dette som en av de viktigste delene av oppholdet. Ved siden av undervisningen legges det til rette for aktiviteter som gir avkobling og sosialt samspill.',
    fellesskapLabel: 'Dette kan være:',
    fellesskapItems: [
      'Felles middager',
      'Utflukter i området',
      'Sosiale arrangementer',
      'Enkle aktiviteter organisert av skolen eller deltakerne selv',
    ],
    fellesskapP3: 'Aktivitetene er ikke hovedfokuset, men en viktig del av helheten.',
    fellesskapImageUrl: IMAGES.spanskAlicanteBeachPalms,
    fellesskapImageAlt: 'Fellesskap og aktiviteter i Alicante',
    ctaLabel: 'Kontakt',
    ctaTitle: 'Ønsker du å bli kjent med våre kandidater?',
    ctaP1: 'Oppholdet i Alicante er en viktig del av vår rekrutteringsmodell. Det er her kandidatene utvikler språk, ferdigheter og kunnskaper for å lykkes i norsk arbeidsliv. Bak hver kandidat ligger det en individuell motivasjon for å jobbe i Norge og bidra i kommunene de ansettes i.',
    ctaP2: 'Ta kontakt med oss for å få oversikt over kandidater som er tilgjengelige for intervju i deres kommune.',
    ctaButton: 'Send oss en melding',
  },

  helsenorsk: {
    breadcrumb: 'Helsenorsk',
    heroTitle: 'Helsenorsk',
    heroSubtitle: 'Helsenorsk er yrkesrettet norsk for helsepersonell: fagterminologi og pasientkommunikasjon for jobb i norsk helsetjeneste. Helsenorsk inngår i opptil 650 timer norskopplæring på vår egen språkskole i Alicante, og undervises av sykepleiere som har jobbet i Norge.',
    heroImageUrl: IMAGES.enfermeria,
    heroImageAlt: 'Helsenorsk undervisning i Alicante',
    introTitle: 'Helsenorsk: yrkesrettet norsk for arbeid i helsesektoren',
    introP1: 'Hos Global Working lærer kandidatene norsk med et tydelig mål: å kunne bruke språket trygt i arbeidshverdagen i norsk helsetjeneste.',
    introP2: 'Derfor er helsenorsk en sentral del av språkopplæringen vår. Her får sykepleiere, helsefagarbeidere og annet helsepersonell undervisning som er spesielt rettet mot de ulike situasjonene de vil møte i jobb i norske kommuner.',
    introP3: 'Gjennom programmet gjennomfører kandidatene opptil 650 undervisningstimer i norsk. I tillegg til ordinær språkundervisning jobber de målrettet med helsefaglig språk, fagterminologi og kommunikasjon i relevante arbeidssituasjoner.',
    praksisTitle: 'Språk som kan brukes i praksis',
    praksisP1: 'Helsenorsk handler ikke bare om å lære medisinske ord og uttrykk. Kandidatene øver på å forstå, forklare og bruke språket aktivt i situasjoner fra norsk helsevesen.',
    praksisP2: 'Undervisningen er delt inn i relevante temaer og moduler som speiler arbeidshverdagen i kommunale helsetjenester.',
    praksisP3: 'I én modul kan kandidatene for eksempel jobbe med norsk språk knyttet til ulike typer smerter, smertebehandling, livets sluttfase, sorg og kommunikasjon med pasienter og pårørende. De lærer også ord og uttrykk knyttet til tiltaksplaner, ulike typer sår og praktiske caseoppgaver.',
    praksisListIntro: 'I undervisningen jobber de blant annet med:',
    praksisItems: [
      'dialog med pasienter og pårørende',
      'rapportering og dokumentasjon',
      'fagterminologi og helserelaterte uttrykk',
      'samarbeid og kommunikasjon med kollegaer',
      'vanlige situasjoner fra hjemmesykepleie, sykehjem og kommunale helsetjenester',
    ],
    praksisP4: 'Målet er at kandidatene skal kunne kommunisere tydelig, forstå beskjeder og bidra aktivt i arbeidshverdagen fra første periode i jobb.',
    situasjonerTitle: 'Realistiske situasjoner fra norsk helsevesen',
    situasjonerP1: 'Undervisningen er praktisk lagt opp. Kandidatene øver på scenarier de kan møte i norsk helsetjeneste, som samtaler med pasienter, rapportering til kollegaer, forståelse av helseinformasjon og håndtering av ulike behov hos brukere og pasienter.',
    situasjonerP2: 'Gjennom simuleringer og muntlige øvelser får kandidatene trene på både språk, trygghet og faglig kommunikasjon. Dette gir dem et mer realistisk møte med norsk arbeidsliv og gjør overgangen til jobb i Norge lettere.',
    situasjonerImageUrl: IMAGES.helseSituasjon,
    situasjonerImageAlt: 'Sykepleier i samtale med eldre pasient på sykehjem',
    undervisereTitle: 'Undervist av helsepersonell med erfaring fra Norge',
    undervisereP1: 'En viktig del av helsenorskundervisningen er at den ledes av spanske sykepleiere som selv har gått gjennom Global Working-programmet og senere jobbet i Norge.',
    undervisereP2: 'De kjenner både språket, kulturen og overgangen til norsk arbeidsliv. Denne erfaringen gjør undervisningen konkret, relevant og tett knyttet til situasjonene kandidatene faktisk vil møte i jobb.',
    grunnlagTitle: 'Et solid språklig grunnlag før oppstart',
    grunnlagP1: 'Global Working har utviklet egne undervisningsressurser og en egen pensumbok tilpasset helsepersonell som skal jobbe i Norge. Innholdet bygger på mange års erfaring med språkopplæring, rekruttering og oppfølging av kandidater til norsk helsesektor.',
    grunnlagP2: 'Gjennom kombinasjonen av norskundervisning, helsenorsk, samtaletrening og kulturforståelse får kandidatene et solid grunnlag før de starter i jobb. Det gir både kandidat og arbeidsgiver en tryggere start.',
    grunnlagItems: [],
    grunnlagImageUrl: IMAGES.helsenorskClase,
    grunnlagImageAlt: 'Norskundervisning for sykepleiere i Global Workings språkskole i Alicante',
    ctaLabel: 'Kontakt',
    ctaTitle: 'Vil du vite mer om oss?',
    ctaP1: 'Helsenorsk er en viktig del av vår rekrutteringsmodell. Det er her kandidatene utvikler det fagspråket som gjør dem trygge og profesjonelle i møte med norske pasienter og kollegaer.',
    ctaP2: 'Ta kontakt med oss for å lære mer om programmet eller for å se tilgjengelige kandidater.',
    ctaButton: 'Kontakt oss',
  },

  helsePartnership: {
    label: 'Samarbeidsmodell',
    heading: 'Slik samarbeider vi med dere',
    p1: 'Global Working er ikke et bemanningsbyrå. Vi forbereder kandidatene gjennom strukturert opplæring. Deretter ansetter dere kandidaten direkte – uten mellomledd.',
    p2: 'Gjennom vår nye kandidatportal kan arbeidsgivere selv se tilgjengelige kandidater og invitere til intervju.',
    cta1: 'Kontakt oss',
    cta2: 'Se kandidatportalen',
    imageUrl: IMAGES.claseNoruegoAula,
    imageAlt: 'Kandidater følger en norsktime i et klasserom hos Global Working',
  },

  omOssHero: {
    breadcrumb: 'Om oss',
    h1: 'Om oss',
    description: 'Global Working er en spesialisert aktør innen språkopplæring og internasjonal rekruttering.',
  },

  omOssTeam: {
    label: 'Vårt team',
    heading: 'Møt teamet i Global Working',
    description: 'Vårt flerfaglige team av psykologer, språklærere og rekrutteringsspesialister sikrer en helhetlig prosess – fra utvelgelse og opplæring til oppfølging i Norge.',
    videoHeading: 'Bli med rundt på kontoret vårt i Alicante',
    members: [
      { initials: 'PL', name: 'Pablo Lanza', role: 'CEO & Grunnlegger', hasImage: true, imageUrl: IMAGES.pabloLanza, imageAlt: 'Pablo Lanza, CEO og grunnlegger av Global Working' },
      { initials: 'MS', name: 'Miriam Svendsen', role: 'Rekrutteringsansvarlig', hasImage: false, imageUrl: IMAGES.contactMiriam, imageAlt: 'Miriam Svendsen' },
      { initials: 'GA', name: 'Gro Anette Nordskog', role: 'Kandidatoppfølging', hasImage: false, imageUrl: IMAGES.contactGro, imageAlt: 'Gro Anette Nordskog' },
      { initials: 'T', name: 'Teamet', role: '50+ ansatte i Alicante og Oslo', hasImage: true, imageUrl: IMAGES.teamHero, imageAlt: 'Teamet i Global Working' },
    ],
  },

  omOssOffices: {
    label: 'Lokasjon',
    heading: 'Våre kontorer',
    description: 'Global Working har hovedkontor i Alicante, Spania, med kontor i Oslo.',
    imageUrl: IMAGES.sedeFachada,
    imageAlt: 'Kontorbygget på Avenida de la Albufereta i Alicante der Global Working har hovedkontor',
    officeName: 'Hovedkontor – Alicante',
    officeAddress: 'Avenida de la Albufereta 44, Alicante, España',
  },

  talentportalenHero: {
    breadcrumb: 'Talentportalen',
    h1: 'Kandidatportal for arbeidsgivere',
    description: 'Se tilgjengelige kandidater og inviter til intervju direkte gjennom vår nye plattform.',
  },

  talentportalenSteps: {
    label: 'Steg for steg',
    heading: 'Slik bruker du portalen',
    steps: [
      { number: '01', title: 'Opprett konto', desc: 'Ta kontakt med oss for å få tilgang til kandidatportalen.' },
      { number: '02', title: 'Bla gjennom kandidater', desc: 'Se profiler, språknivå, fagbakgrunn og tilgjengelighet.' },
      { number: '03', title: 'Inviter til intervju', desc: 'Velg kandidater som passer og inviter dem direkte til intervju.' },
      { number: '04', title: 'Ansett direkte', desc: 'Dere ansetter kandidaten direkte – uten mellomledd.' },
    ],
  },

  talentportalenBenefits: {
    label: 'Hvorfor portalen',
    heading: 'Fordeler med kandidatportalen',
    items: [
      'Sanntidsoversikt over tilgjengelige kandidater',
      'Detaljerte profiler med språknivå og erfaring',
      'Direkte kommunikasjon med rekrutteringsteamet',
      'Gratis tilgang for arbeidsgivere som samarbeider med oss',
    ],
  },

  kontaktHero: {
    breadcrumb: 'Kontakt',
    h1: 'Kontakt oss',
    description: 'Vi er tilgjengelige for spørsmål om rekruttering, samarbeid og kandidatportal. Ta kontakt – vi svarer normalt innen 1 virkedag.',
  },

  nyheterHero: {
    breadcrumb: 'Nyheter',
    h1: 'Nyheter & Artikler',
    description: 'Følg med på siste nytt fra Global Working – artikler, oppdateringer og historier fra vårt arbeid med rekruttering og språkopplæring.',
  },

  hvaGjor: {
    label: 'Vår prosess',
    heading: 'Hva gjør Global Working?',
    description: 'Vi finner og presenterer de mest relevante menneskene til din virksomhet, og følger prosessen helt frem til trygg oppstart.',
    services: [
      { title: 'Rekrutterer kompetanse', description: 'Vi rekrutterer kompetansen dere trenger innen flere sektorer, blant annet helse og omsorg, industri og bygg, samt utdanning og barneomsorg.' },
      { title: 'Sørger for ønsket språknivå', description: 'Vi underviser fra ingen forkunnskaper til opptil B2-nivå, og tilpasser språk, rolle og arbeidshverdag til målene dere har satt.' },
      { title: 'Trygg oppstart i Norge', description: 'Vi hjelper kandidatene gjennom hele prosessen med nødvendige dokumenter og riktig papirarbeid, med ekstra språktimer ved behov.' },
    ],
    ctaLabel: 'Book et møte med oss',
    ctaNote: 'Uforpliktende kartlegging av behov',
    sectionImageUrl: 'https://hahqimviirkkzkvmusga.supabase.co/storage/v1/object/public/content-media/hvagjor/classroom-rekruttering.jpg',
    sectionImageAlt: 'Norskklasse hos Global Working i Alicante',
  },

  rekrutteringComp: {
    label: 'Vår rekrutteringsmodell',
    heading: 'Slik rekrutterer vi fagfolk til Norge',
    p1: 'Våre kandidater kommer hovedsakelig fra Spania, Italia og Frankrike, og er motiverte fagpersoner som ønsker å jobbe i Norge over lengre tid eller etablere seg her på sikt.',
    p2: 'Undervisningen kan gjennomføres fysisk i Alicante (5 måneder), som kombinasjon av fysisk og nettbasert undervisning (7 måneder), eller fullt nettbasert (9 måneder).',
    p3: '',
    sectors: ['Helse og omsorg', 'Industri og bygg', 'Utdanning', 'Barneomsorg'],
    badge: 'Strukturert modell siden 2014',
    steps: [
      { title: 'Rekrutterer kompetansen du trenger', description: 'Vi kartlegger kompetanse, motivasjon og ønsker før kandidatene presenteres for arbeidsgiver.' },
      { title: 'Språk og faglig forberedelse', description: 'Alle kandidater følger et strukturert løp med opptil 650 timer norsk, bransjeterminologi og arbeidskultur.' },
      { title: 'Strukturert overgang', description: 'Mot slutten av opplæringen gjennomføres intervju med arbeidsgivere, og oppstart og avreisedato avtales. Kandidatene reiser når kurset er fullført.' },
      { title: 'Ekstra oppfølging ved behov', description: 'Ved behov tilrettelegger vi individuelt opplegg med ekstra språktrening før eller etter avreise.' },
    ],
  },

  helsesektorComp: {
    label: 'Tjenester for helseinstitusjoner',
    heading: 'Vi forbereder helsepersonell for den norske helsesektoren',
    description: 'Global Working er den største leverandøren av sykepleiere utenfor Skandinavia til Norge. Siden 2014 har vi spesialisert oss på å utdanne og kvalifisere sykepleiere for arbeid i norsk helsesektor.',
    imageUrl: IMAGES.helseEquipoNoruega,
    imageAlt: 'Global Working-teamet samlet utendørs i Norge, ved sjøen',
    stats: [
      { value: '10+ år', label: 'erfaring i Norge' },
      { value: '25 000+', label: 'undervisningstimer i norsk' },
      { value: '650', label: 'timer opplæring (opptil)' },
    ],
    features: [
      { title: 'Språk og faglig forberedelse før ansettelse', description: 'Kandidatene får opptil 650 undervisningstimer i norsk, helseterminologi og praktisk språkbruk i kliniske situasjoner.' },
      { title: 'Tre opplæringsmodeller', description: 'Fysisk i Alicante (5 måneder), kombinasjon fysisk og nett (7 måneder), eller full nettbasert opplæring (9 måneder).' },
      { title: 'Strukturert overgang til arbeidsgiver', description: 'Intervjuene skjer mot slutten av opplæringen. Vi koordinerer oppstart og avreisedato med begge parter, og kandidatene reiser når kurset er fullført.' },
      { title: 'Ekstra oppfølging ved behov', description: 'Vi kan tilrettelegge individuell språktrening før og etter avreise for å redusere usikkerhet i oppstarten.' },
    ],
    groupsValue: '17–20',
    groupsLabel: 'grupper årlig',
    ctaLabel: 'Be om kandidater',
  },

  omOssComp: {
    label: 'Om oss',
    heading: 'Hvem er Global Working?',
    p1: 'Global Working er en spesialisert aktør innen språkopplæring og internasjonal rekruttering i Europa. Vi forbereder kandidater før ansettelse, slik at arbeidsgivere får medarbeidere og grunnlag for varige ansettelser.',
    p2: 'Global Working ble etablert i 2014 med mål om å gjøre det enklere for fagpersoner å bevege seg i det europeiske arbeidsmarkedet. I dag kombinerer vi rekruttering, språkopplæring og tett oppfølging for å sikre forutsigbare og bærekraftige ansettelser.',
    blockquote: { text: 'For oss handler internasjonal rekruttering ikke bare om å fylle en stilling. Det handler om å forberede mennesker grundig, slik at både arbeidsgiver og kandidat får en trygg start og et langsiktig samarbeid.', author: 'Pablo, CEO Global Working' },
    teamImageUrl: IMAGES.oficinaAbierta,
    teamImageAlt: 'Ansatte ved arbeidsplassene sine i kontorlandskapet til Global Working i Alicante',
    officeImageUrl: IMAGES.oficina,
    officeImageAlt: 'Global Working-kontor',
    stats: [
      { value: '2014', label: 'Etablert' },
      { value: '50', label: 'Ansatte' },
      { value: 'ISO 9001', label: 'Sertifisert av TÜV Nord' },
    ],
    locationLabel: 'Alicante',
    locationSub: 'Hovedkontor med kontor i Oslo',
    values: [
      { title: 'Seleksjon med faglig vurdering', desc: '25 % av teamet er psykologer som jobber med seleksjon, vurdering og oppfølging av kandidater.' },
      { title: 'Yrkesrettet språkopplæring', desc: '55 % av teamet er språklærere med spesialisering i yrkesrettet språkopplæring.' },
      { title: 'Kvalitetssikret prosess', desc: 'Vi er ISO 9001:2015-sertifisert av TÜV Nord for språkundervisning og internasjonal rekruttering i Europa.' },
    ],
  },

  talentportalenComp: {
    label: 'Talentportalen',
    heading: 'Ny kandidatportal for arbeidsgivere',
    description: 'Global Working har fått ny kandidatportal. Nå kan du selv gå inn og se hvilke kandidater vi har tilgjengelig for fast ansettelse.',
    portalUrl: 'https://talentportal.globalworking.net/',
    ctaLogin: 'Logg inn på portalen',
    ctaContact: 'Kontakt oss',
    benefits: [
      { title: 'Se kandidater for fast ansettelse', desc: 'Få oversikt over tilgjengelige kandidater og finn profiler som passer deres behov.' },
      { title: 'Inviter til intervju direkte', desc: 'Arbeidsgivere kan selv gå gjennom profiler og invitere aktuelle kandidater til intervju.' },
      { title: 'Oversikt over språkforberedelse', desc: 'Se status i språk- og faglig forberedelse, slik at oppstarten kan planlegges tryggere.' },
      { title: 'Rask dialog med oss', desc: 'Portalen er koblet til rekrutteringsteamet vårt for korte avklaringer underveis.' },
    ],
  },

  godeGrunner: {
    label: 'Gode grunner til å samarbeide med oss',
    heading: 'Kommuner som lykkes med langsiktig rekruttering',
    description: 'Mangel på helsepersonell krever varige løsninger. Vi kombinerer rekruttering, språk og tett oppfølging slik at både arbeidsgiver og kandidat får en trygg start.',
    imageUrl: IMAGES.equipoGw2025,
    imageAlt: 'Rundt 30 ansatte i Global Working smiler og vinker foran en mur med planter og blomster',
    articleLink: '/om-oss',
    articleLinkLabel: 'Les mer om oss',
    // Aquí había tres testimonios de kommuner («Karin, Åmot kommune»,
    // «Daniel, Kautokeino kommune», «Anne, Trondheim kommune») que el cliente
    // confirmó que no eran reales; se quitaron el 25/11/2026. GodeGrunner pinta
    // el bloque solo si hay alguno: para volver a ponerlo, testimonios reales
    // con nombre completo, cargo y permiso por escrito para publicarlos.
    testimonials: [],
  },

  ctaBanner: {
    badge: 'Klar til å starte?',
    heading: 'Finn riktig kompetanse for din virksomhet i dag',
    description: 'Vi kobler norske arbeidsgivere med kandidater som er språklig og faglig forberedt for trygg oppstart.',
    imageUrl: IMAGES.equipoCompleto,
    imageAlt: 'Hele Global Working-teamet samlet til gruppebilde utendørs',
    cta1: 'Kontakt oss nå',
    cta2: 'Se kandidater',
  },

  faq: {
    label: 'Spørsmål & svar',
    heading: 'Ofte stilte spørsmål',
    description: 'Finn svar på de vanligste spørsmålene om rekruttering og samarbeid med Global Working.',
    ctaText: 'Fant du ikke svaret? Kontakt oss',
    items: [
      { q: 'Hvor lang tid tar rekrutteringsprosessen?', a: 'Tidslinjen avhenger av valgt opplæringsløp: fysisk (5 måneder), hybrid (7 måneder) eller fullt nettbasert (9 måneder). Intervjuer med arbeidsgiver skjer normalt 1–4 uker etter opplæring.' },
      { q: 'Hvilket språknivå har kandidatene når de ankommer Norge?', a: 'Kandidatene følger et strukturert løp med opptil 650 undervisningstimer i norsk, bransjespesifikk terminologi og innføring i norsk arbeidskultur. Målet settes ut fra rollekrav, ofte opp mot B2.' },
      { q: 'Hvilke sektorer dekker dere?', a: 'Vi rekrutterer primært til helse og omsorg, industri og bygg, samt utdanning og barneomsorg. Helsesektoren er vårt spesialfelt, der vi har levert kvalifiserte sykepleiere siden 2015.' },
      { q: 'Hva koster det å bruke Global Working?', a: 'Pris avhenger av behov og omfang. Vi går gjennom modell og priser i et uforpliktende kartleggingsmøte, slik at løsningen tilpasses virksomheten deres.' },
      { q: 'Hvordan sikrer dere kvaliteten på kandidatene?', a: 'Vi kombinerer seleksjon, språkforberedelse og tett oppfølging før oppstart. Teamet vårt inkluderer både psykologer og språklærere, og prosessene er ISO 9001:2015-sertifiserte av TÜV Nord.' },
      { q: 'Tilbyr dere oppfølging etter ansettelse?', a: 'Ja. Vi følger opp kandidaten og arbeidsgiveren gjennom prøveperioden med ekstra språktimer, støtte med dokumentasjon og jevnlige samtalepunkter for å sikre en vellykket integrering.' },
    ],
  },

  navbar: {
    links: [
      { label: 'Rekruttering', href: '/vr-rekrutteringsmodell' },
      { label: 'Helsesektor', href: '/' },
      { label: 'Spansk i Alicante', href: '/spansk-i-alicante' },
      { label: 'Livet som student', href: '/spansk-i-alicante/livet-som-student' },
      { label: 'Helsenorsk', href: '/spansk-i-alicante/helsenorsk' },
      { label: 'Nyheter og Artikler', href: '/nyheter' },
      { label: 'Talentportalen', href: '/talentportalen' },
      { label: 'Om oss', href: '/om-oss' },
      { label: 'Kontakt', href: '/kontakt', cta: true },
    ],
    ctaLabel: 'Kom i gang',
  },

  footer: {
    description: 'Rekruttering og språkopplæring for kvalifiserte fagfolk til det norske arbeidsmarkedet, med strukturert oppfølging fra første kontakt til oppstart.',
    copyright: 'Global Working Norway AS · Org.nr. 918 941 851. Alle rettigheter forbeholdt.',
    bottomLinks: [
      { label: 'Personvern', href: '/personvern' },
      { label: 'Kvalitetspolicy', href: '/kvalitetspolicy' },
      { label: 'Vilkår', href: '/vilkar' },
      { label: 'Informasjonskapsler', href: '/cookies' },
    ],
    social: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/globalworking-norge' },
      { label: 'Instagram', href: 'https://www.instagram.com/globalworkingnorge' },
      { label: 'YouTube', href: 'https://www.youtube.com/@GlobalWorkingNorge/featured' },
    ],
    links: {
      Tjenester: [
        { label: 'Rekruttering', href: '/vr-rekrutteringsmodell' },
        { label: 'Helsesektor', href: '/' },
        { label: 'Spansk i Alicante', href: '/spansk-i-alicante' },
        { label: 'Talentportalen', href: '/talentportalen' },
        { label: 'Kontakt', href: '/kontakt' },
      ],
      Selskapet: [
        { label: 'Om oss', href: '/om-oss' },
        { label: 'Nyheter og Artikler', href: '/nyheter' },
        { label: 'Kontakt', href: '/kontakt' },
        { label: 'Kvalitetspolicy', href: '/kvalitetspolicy' },
        { label: 'Personvern', href: '/personvern' },
      ],
      Kontakt: [
        { label: 'Miriam.Svendsen@globalworking.net', href: 'mailto:Miriam.Svendsen@globalworking.net' },
        { label: '+47 408 98 448', href: 'tel:+4740898448' },
        { label: 'Gro.anette@globalworking.net', href: 'mailto:Gro.anette@globalworking.net' },
        { label: '+47 408 98 448', href: 'tel:+4740898448' },
      ],
    },
  },

  kontaktComp: {
    label: 'Kontakt',
    heading: 'Ønsker du å vite mer?',
    description: 'Du treffer oss på e-post eller telefon, eller ved å fylle ut skjemaet under. Vi tar kontakt så snart vi har mulighet.',
    imageUrl: IMAGES.sedeFachada,
    imageAlt: 'Kontorbygget på Avenida de la Albufereta i Alicante der Global Working har hovedkontor',
    officeTitle: 'Hovedkontor Alicante',
    officeAddress: 'Avenida de la Albufereta 44, Alicante, España',
    mapsLabel: 'Se i Google Maps',
    formTitle: 'Send oss en melding',
    formSubtitle: 'Vi svarer normalt innen 1 virkedag.',
    successTitle: 'Takk for henvendelsen!',
    successDescription: 'Vi kontakter deg innen 1 virkedag.',
    successReset: 'Send ny melding',
    submitLabel: 'Send melding',
    sendingLabel: 'Sender...',
  },

  legalPersonvern: {
    kicker: 'Personvern',
    breadcrumb: 'Personvern',
    title: 'Personvernerklæring',
    intro: 'Slik behandler Global Working Norway AS personopplysninger når du besøker globalworking.no, sender oss en melding eller kontakter oss på e-post eller telefon.',
    updated: 'Sist oppdatert 16. desember 2026',
    blocks: [
      {
        heading: 'Behandlingsansvarlig',
        body: 'Global Working Norway AS er behandlingsansvarlig for personopplysningene som behandles via dette nettstedet.\n\nGlobal Working Norway AS\nOrg.nr. 918 941 851\nOscars gate 27, 0352 Oslo\nE-post: kontakt@globalworking.no\nTelefon: +47 408 98 448\n\nSpørsmål om personvern sender du til kontakt@globalworking.no. [MÅ BEKREFTES: om selskapet har personvernombud eller en egen kontaktperson for personvern, og i så fall navn og e-post.]',
      },
      {
        heading: 'Hva erklæringen gjelder',
        body: 'Erklæringen gjelder nettstedet globalworking.no. Global Working Norway AS er en del av Global Working, og morselskapet er Global Working Recruitment S.L. i Spania.\n\nTalentportalen (talentportal.globalworking.net) og globalworking.net er egne tjenester. [MÅ BEKREFTES: lenke til personvernerklæringen som gjelder for Talentportalen og for kandidater, og hvem som er behandlingsansvarlig for opplysninger om kandidater.]',
      },
      {
        heading: 'Når du sender oss en melding via skjema',
        body: 'Når du sender en melding via skjemaet på [Kontakt](/kontakt), behandler vi det du skriver inn:',
        list: [
          'navn (må fylles ut)',
          'e-postadresse (må fylles ut)',
          'telefonnummer (frivillig)',
          'meldingen din (må fylles ut)',
          'hva slags henvendelse det er, for eksempel fra en arbeidsgiver',
        ],
        after: 'Det samme gjelder skjemaet på sidene om Spansk i Alicante, der du kan melde interesse som kandidat.\n\nFormålet er å svare på henvendelsen og følge den opp. Uten navn, e-post og melding kan vi ikke svare deg. Rettslig grunnlag er personvernforordningen (GDPR) artikkel 6 nr. 1 bokstav b når du spør om tjenestene våre før en eventuell avtale, og ellers artikkel 6 nr. 1 bokstav f (vår berettigede interesse i å svare på henvendelser).\n\nSkjemaet sendes via tjenesten EmailJS, som videresender meldingen som e-post til oss. Ikke skriv helseopplysninger eller andre sensitive opplysninger i meldingen.\n\nFor å stoppe automatisert spam lagrer skjemaet tidspunktene for innsendingene dine i nettleseren din (se [Informasjonskapsler](/cookies)). Tidspunktene sendes ikke til oss.',
      },
      {
        heading: 'Når du sender e-post eller ringer',
        body: 'Skriver du til oss eller ringer, behandler vi opplysningene du selv gir oss, med samme formål og rettslige grunnlag som for skjemaet. E-post lagres hos e-postleverandøren vår. [MÅ BEKREFTES: hvilken e-postleverandør selskapet bruker (for eksempel Microsoft 365 eller Google Workspace), og om henvendelser legges inn i et kundesystem (CRM).]',
      },
      {
        heading: 'Statistikk med Google Analytics (bare med samtykke)',
        body: 'Hvis du godtar det i samtykkebanneret, bruker vi Google Analytics 4 til å telle besøk og se hvilke sider som brukes. Uten samtykke lastes ikke Google Analytics, og ingenting sendes til Google for statistikk.\n\nMed samtykke registreres blant annet hvilke sider du besøker og når, hvilken side du kom fra, omtrentlig sted (land og by, utledet av IP-adressen), enhetstype, nettleser og om du har sendt skjemaet (ikke hva du skrev). Google Analytics lagrer en tilfeldig ID i informasjonskapsler i nettleseren din. Funksjonene for annonsering er slått av, og opplysningene brukes ikke til markedsføring.\n\nRettslig grunnlag er samtykket ditt (GDPR artikkel 6 nr. 1 bokstav a og ekomloven § 3-15). Du kan trekke samtykket tilbake når som helst med «Endre samtykke» nederst på hver side eller på siden [Informasjonskapsler](/cookies). Da slettes informasjonskapslene fra Google Analytics, og ingenting mer sendes.\n\nStatistikken oppbevares i Google Analytics i [MÅ BEKREFTES: oppbevaringstiden som er valgt for hendelsesdata i Google Analytics, 2 eller 14 måneder].',
      },
      {
        heading: 'Drift av nettstedet',
        body: 'Nettstedet driftes hos Vercel Inc. Når du åpner en side, mottar serverne den tekniske informasjonen nettleseren alltid sender: IP-adresse, hvilken side som ble spurt etter, tidspunkt og nettlesertype. Dette er nødvendig for å levere siden og beskytte den mot misbruk. Rettslig grunnlag er berettiget interesse (GDPR artikkel 6 nr. 1 bokstav f). [MÅ BEKREFTES: hvor lenge Vercel oppbevarer serverloggene med det abonnementet selskapet har.]',
      },
      {
        heading: 'Innhold som hentes fra Google og YouTube',
        body: 'Noe innhold hentes direkte fra Google når du åpner en side. Da får Google IP-adressen din og informasjon om nettleseren din:',
        list: [
          'Skrifttypene (Google Fonts) hentes fra fonts.googleapis.com og fonts.gstatic.com på alle sider.',
          'På sider med video hentes forhåndsbildet fra YouTube (i.ytimg.com).',
          'Selve videoen lastes først når du klikker på den, fra youtube-nocookie.com. YouTube kan da lagre informasjon i nettleseren din.',
        ],
        after: 'Rettslig grunnlag er vår berettigede interesse i å vise nettstedet og videoene (GDPR artikkel 6 nr. 1 bokstav f). Google behandler opplysningene etter [Googles personvernerklæring](https://policies.google.com/privacy).',
      },
      {
        heading: 'Hvem som mottar opplysningene',
        body: 'Vi bruker disse leverandørene:',
        table: {
          caption: 'Leverandører som mottar personopplysninger',
          columns: ['Leverandør', 'Hva de gjør', 'Hvor', 'Grunnlag for overføring ut av EØS'],
          rows: [
            ['Vercel Inc.', 'Drift av nettstedet (hosting og serverlogger)', 'USA', '[MÅ BEKREFTES: EU–US Data Privacy Framework eller EUs standardavtaler]'],
            ['EmailJS', 'Videresender meldinger fra skjemaet som e-post', '[MÅ BEKREFTES: land]', '[MÅ BEKREFTES]'],
            ['Google (Google Ireland Ltd. og Google LLC)', 'Google Analytics (bare med samtykke), Google Fonts og YouTube', 'EØS og USA', 'EU–US Data Privacy Framework'],
            ['E-postleverandør', 'Lagring av e-post', '[MÅ BEKREFTES]', '[MÅ BEKREFTES]'],
          ],
        },
        after: 'Vi selger ikke personopplysninger og deler dem ikke med andre for markedsføring. [MÅ BEKREFTES: at databehandleravtaler med Vercel, EmailJS og Google er inngått eller godtatt.]\n\nHenvendelser om rekruttering kan bli delt med morselskapet Global Working Recruitment S.L. i Spania (innenfor EØS) når det trengs for å svare deg. [MÅ BEKREFTES: at dette stemmer.] Opplysninger kan også bli utlevert når loven krever det.',
      },
      {
        heading: 'Overføring til land utenfor EØS',
        body: 'Vercel og Google LLC er amerikanske selskaper, så opplysninger kan bli behandlet i USA. For selskaper som er sertifisert under EU–US Data Privacy Framework, bygger overføringen på den. Ellers bygger den på EU-kommisjonens standardavtaler (standard contractual clauses). [MÅ BEKREFTES: overføringsgrunnlaget for Vercel og EmailJS.]',
      },
      {
        heading: 'Hvor lenge vi lagrer opplysningene',
        table: {
          caption: 'Lagringstid',
          columns: ['Opplysninger', 'Hvor lenge'],
          rows: [
            ['Henvendelser via skjema, e-post og telefon', '[MÅ BEKREFTES: for eksempel så lenge henvendelsen følges opp og deretter et bestemt antall måneder, eller lenger hvis det blir inngått avtale]'],
            ['Meldinger hos EmailJS', '[MÅ BEKREFTES: om EmailJS lagrer en kopi av sendte meldinger, og hvor lenge]'],
            ['Statistikk i Google Analytics', '[MÅ BEKREFTES: 2 eller 14 måneder]'],
            ['Informasjonskapsler fra Google Analytics', 'Inntil 2 år, eller til du trekker samtykket tilbake eller sletter dem'],
            ['Valget ditt om informasjonskapsler', 'I nettleseren din til du sletter det'],
            ['Serverlogger hos Vercel', '[MÅ BEKREFTES]'],
          ],
        },
      },
      {
        heading: 'Dine rettigheter',
        body: 'Du har rett til å',
        list: [
          'få vite hvilke opplysninger vi har om deg, og få en kopi (GDPR artikkel 15)',
          'få rettet opplysninger som er feil (artikkel 16)',
          'få slettet opplysninger (artikkel 17)',
          'få begrenset behandlingen (artikkel 18)',
          'få utlevert opplysninger du har gitt oss, i et maskinlesbart format (artikkel 20)',
          'protestere mot behandling som bygger på berettiget interesse (artikkel 21)',
          'trekke tilbake et samtykke når som helst, uten at det påvirker behandlingen før du trakk det tilbake (artikkel 7 nr. 3)',
        ],
        after: 'Send en e-post til kontakt@globalworking.no. Vi svarer uten ugrunnet opphold og senest innen én måned. Vi kan be deg bekrefte hvem du er før vi utleverer opplysninger.',
      },
      {
        heading: 'Klage til Datatilsynet',
        body: 'Mener du at vi behandler personopplysninger i strid med regelverket, kan du klage til Datatilsynet. Les mer på [datatilsynet.no](https://www.datatilsynet.no/). Ta gjerne kontakt med oss først, så vi kan rette opp feilen.',
      },
      {
        heading: 'Automatiserte avgjørelser',
        body: 'Vi tar ingen avgjørelser om deg som bare bygger på automatisert behandling, heller ikke profilering, og som har rettsvirkning eller tilsvarende betydning for deg (GDPR artikkel 22).',
      },
      {
        heading: 'Endringer',
        body: 'Vi oppdaterer erklæringen når vi tar i bruk nye tjenester eller endrer hvordan vi behandler opplysninger. Datoen øverst viser når den sist ble endret.',
      },
    ],
  },

  legalKvalitetspolicy: {
    kicker: 'Kvalitet',
    breadcrumb: 'Kvalitetspolicy',
    title: 'Kvalitetspolicy',
    intro: 'Slik arbeider vi for at kunder og kandidater skal kunne stole på tjenestene våre.',
    blocks: [
      {
        heading: 'Vår forpliktelse',
        body: 'Global Working forplikter seg til alltid å levere en tjeneste som svarer til kundenes høye forventninger, og til at kandidatene, opplæringen og de faglige tjenestene våre innfrir tilliten kundene viser oss.',
      },
      {
        heading: 'Slik oppfyller vi den',
        body: 'For å få til dette skal Global Working:',
        list: [
          'Ha et styringssystem som holder mål med kundenes krav.',
          'Sikre at toppledelsen leder an og styrer organisasjonen i dag og fremover.',
          'Holde en løpende, åpen og god kommunikasjon med kundene på alle nivåer, i tråd med våre forpliktelser om fleksibilitet, hurtighet, presisjon og tilgjengelighet.',
          'Bygge relasjoner med kundene som er til gjensidig nytte, for å sikre organisasjonens konkurranseevne og lønnsomhet i dag og vekst i fremtiden.',
          'Gi kandidatene en profesjonell, konfidensiell og objektiv tjeneste, tilby dem muligheter for faglig utvikling og hjelpe dem å bli godt integrert i kundenes organisasjon.',
          'Tilby samfunnet bærekraftige og varige muligheter for arbeid og utdanning.',
          'Motivere, involvere og belønne alle medarbeidere for innsatsen deres.',
          'Godtgjøre selskapets eiere for tilliten, innsatsen og ressursene de har bidratt med.',
          'Ha et system for kontinuerlig forbedring, slik at organisasjonen lærer av egne resultater og blir stadig bedre.',
          'Oppfylle alle lovkrav, arbeidsrettslige krav og forskrifter som gjelder for organisasjonen.',
        ],
      },
      {
        heading: 'Sertifisering',
        body: 'Kvalitetsstyringssystemet til Global Working Recruitment S.L., morselskapet vårt i Spania, er sertifisert etter ISO 9001:2015 av TÜV NORD CERT. Sertifikatet har nr. 4410015510134 og gjelder fra 6. februar 2025 til 7. januar 2028.\n\nSertifiseringen omfatter utvelgelse av personell for internasjonal rekruttering og opplæring i språk og kultur som hjelpemiddel til internasjonal rekruttering.',
      },
    ],
  },

  legalVilkar: {
    kicker: 'Vilkår',
    breadcrumb: 'Vilkår',
    title: 'Vilkår for bruk av nettstedet',
    intro: 'Disse vilkårene gjelder for bruk av globalworking.no, som drives av Global Working Norway AS (org.nr. 918 941 851).',
    updated: 'Sist oppdatert 16. desember 2026',
    blocks: [
      {
        heading: 'Generelt',
        body: 'Ved å bruke dette nettstedet aksepterer du disse vilkårene. Dersom du ikke aksepterer vilkårene, ber vi deg avstå fra bruk.',
      },
      {
        heading: 'Informasjon om tjenestene',
        body: 'Nettstedet gir generell informasjon om tjenestene til Global Working. Det er ikke et bindende tilbud. Hva som gjelder for et konkret oppdrag, for eksempel pris, garantier og oppfølging, står i avtalen mellom kunden og Global Working.',
      },
      {
        heading: 'Innhold og immaterielle rettigheter',
        body: 'Alt innhold på nettstedet tilhører Global Working eller våre lisensgivere, med mindre annet er oppgitt.',
      },
      {
        heading: 'Ansvarsbegrensning',
        body: 'Vi tilstreber korrekt og oppdatert informasjon, men kan ikke garantere at alt innhold alltid er feilfritt. Bruk av nettstedet skjer på eget ansvar.',
      },
      {
        heading: 'Lenker til tredjepart',
        body: 'Nettstedet kan inneholde lenker til eksterne nettsteder. Vi er ikke ansvarlige for innhold eller praksis på slike nettsteder.',
      },
      {
        heading: 'Personvern og informasjonskapsler',
        body: 'Hvordan vi behandler personopplysninger, står i [personvernerklæringen](/personvern). Hvilke informasjonskapsler vi bruker, står på siden [Informasjonskapsler](/cookies).',
      },
      {
        heading: 'Endringer i vilkår',
        body: 'Vi kan oppdatere vilkårene ved behov. Oppdatert versjon publiseres på denne siden med virkning fra publiseringsdato.',
      },
      {
        heading: 'Kontakt',
        body: 'Global Working Norway AS, Oscars gate 27, 0352 Oslo. E-post: kontakt@globalworking.no.',
      },
    ],
  },

  legalCookies: {
    kicker: 'Informasjonskapsler',
    breadcrumb: 'Informasjonskapsler',
    title: 'Informasjonskapsler',
    intro: 'Her er alle informasjonskapslene og all annen lagring i nettleseren som globalworking.no bruker: hva de heter, hva de gjør, hvem som setter dem og hvor lenge de varer.',
    updated: 'Sist oppdatert 16. desember 2026',
    blocks: [
      {
        heading: 'Kort fortalt',
        body: 'Vi bruker informasjonskapsler bare til statistikk, og bare hvis du sier ja. Sier du nei, eller ikke svarer, lastes ikke Google Analytics, og ingenting sendes til Google for statistikk. Vi bruker ingen informasjonskapsler til annonser eller markedsføring.\n\nI tillegg lagrer nettstedet to små opplysninger i nettleseren din som trengs for at det skal fungere: valget ditt om informasjonskapsler, og en sperre mot spam i skjemaet.',
      },
      {
        heading: 'Ditt valg',
        body: 'Du kan endre eller trekke tilbake samtykket når som helst, like enkelt som du ga det. Knappen «Endre samtykke» finnes også nederst på alle sider. Trekker du samtykket tilbake, sletter vi informasjonskapslene fra Google Analytics med en gang.',
        action: 'samtykke',
      },
      {
        heading: 'Nødvendig lagring (krever ikke samtykke)',
        body: 'Ekomloven § 3-15 tillater lagring som er strengt nødvendig for å levere en tjeneste du har bedt om. Disse to opplysningene lagres i nettleserens lokale lagring (local storage), ikke som informasjonskapsler, og sendes aldri til oss eller andre.',
        table: {
          caption: 'Nødvendig lagring',
          kode: true,
          columns: ['Navn', 'Formål', 'Varighet', 'Levert av'],
          rows: [
            ['gw-cookies', 'Husker om du har godtatt eller avslått statistikk, så vi ikke spør på hver side.', 'Til du sletter nettleserdata', 'Global Working (globalworking.no)'],
            ['gw_contact_rate_limit_v1', 'Tidspunktene for innsendinger fra skjemaet, for å stoppe automatisert spam (høyst tre meldinger på ti minutter). Settes bare når du sender et skjema.', 'Til du sletter nettleserdata. Tidspunkter eldre enn ti minutter brukes ikke.', 'Global Working (globalworking.no)'],
          ],
        },
      },
      {
        heading: 'Statistikk (bare med samtykke)',
        body: 'Disse informasjonskapslene settes bare hvis du godtar statistikk.',
        table: {
          caption: 'Informasjonskapsler for statistikk',
          kode: true,
          columns: ['Navn', 'Formål', 'Varighet', 'Levert av'],
          rows: [
            ['_ga', 'Skiller besøkende fra hverandre med en tilfeldig ID, slik at vi kan telle besøk.', 'Inntil 2 år', 'Google Analytics (Google)'],
            ['_ga_<ID>', 'Husker økten din, for eksempel hvor mange sider du har sett. <ID> er målings-ID-en til nettstedet.', 'Inntil 2 år', 'Google Analytics (Google)'],
          ],
        },
        after: 'Varigheten er den Google oppgir. Noen nettlesere, som Chrome, har en kortere øvre grense (400 dager). Les mer i [Googles personvernerklæring](https://policies.google.com/privacy).',
      },
      {
        heading: 'Videoer fra YouTube',
        body: 'Forhåndsbildene av videoene hentes fra YouTube (i.ytimg.com). Selve videoen lastes først når du klikker på den, fra youtube-nocookie.com. Når videoen spilles av, kan YouTube lagre informasjon i nettleseren din (informasjonskapsler eller lokal lagring) etter Googles egne regler. Starter du ikke videoen, lastes ikke YouTube-spilleren.',
      },
      {
        heading: 'Skrifttyper fra Google Fonts',
        body: 'Skrifttypene på nettstedet hentes fra Google Fonts. Det setter ingen informasjonskapsler, men Google får IP-adressen din når skrifttypene lastes. Se [personvernerklæringen](/personvern).',
      },
      {
        heading: 'Slette informasjonskapsler i nettleseren',
        body: 'Du kan også slette informasjonskapsler og lokal lagring i innstillingene i nettleseren din. Da spør vi deg på nytt neste gang du besøker nettstedet.',
      },
      {
        heading: 'Spørsmål',
        body: 'Spørsmål om informasjonskapsler sender du til kontakt@globalworking.no. Les også [personvernerklæringen](/personvern).',
      },
    ],
  },

  legalTilgjengelighet: {
    kicker: 'Tilgjengelighet',
    breadcrumb: 'Tilgjengelighet',
    title: 'Tilgjengelighetserklæring',
    intro: 'Vi vil at alle skal kunne bruke globalworking.no, uansett funksjonsevne og hjelpemiddel. Her står det hva vi har gjort, hva vi vet at ikke er godt nok ennå, og hvordan du sier fra.',
    updated: 'Sist oppdatert 16. desember 2026',
    blocks: [
      {
        heading: 'Hvilket nivå vi sikter mot',
        body: 'Nettstedet skal oppfylle kravene til universell utforming i Norge. Målet er WCAG 2.1 nivå AA, som går lenger enn minstekravet for private virksomheter (WCAG 2.0 nivå A og AA).\n\nErklæringen bygger på vår egen gjennomgang av koden og testing i nettleseren i desember 2026. Den er ikke en uavhengig revisjon.',
      },
      {
        heading: 'Dette har vi gjort',
        list: [
          'Alle bilder har tekstalternativ. Bilder som bare er pynt, har tom alt-tekst, så skjermlesere hopper over dem.',
          'Meny, lenker, knapper, skjema og videoavspiller kan brukes med tastatur, og alt som kan velges, får en tydelig fokusmarkering.',
          'Lenken «Hopp til hovedinnhold» lar deg hoppe over menyen.',
          'Knapper og lenker i meny og navigasjon er minst 44 × 44 piksler, så de er lette å treffe på mobil.',
          'Fargene på tekst og knapper har kontrast på minst 4,5:1 mot bakgrunnen (nivå AA). Den oransje knappefargen er gjort mørkere for å nå kravet.',
          'Animasjoner slås av eller dempes når du har valgt redusert bevegelse i innstillingene på enheten din.',
          'Alle skjemafelt har synlige etiketter. Feilmeldinger knyttes til feltet de gjelder, og markøren flyttes til den første feilen.',
          'Sidene er merket med riktig språk (norsk bokmål) og har én hovedoverskrift.',
          'Tabeller har overskrifter for rader og kolonner.',
          'Videoer starter aldri av seg selv. De åpnes i et eget vindu som lukkes med Escape, og markøren går tilbake dit du var.',
        ],
      },
      {
        heading: 'Kjente begrensninger',
        list: [
          'Kartet på forsiden viser hvor mange sykepleiere hver kommune har fått. Tallet for hver kommune vises bare når du holder musepekeren over punktet, og er ikke tilgjengelig med tastatur eller skjermleser. Teksten ved siden av kartet og beskrivelsen av kartet gir hovedtallene.',
          'Lenker inne i brødtekst er vanlige tekstlenker og kan være lavere enn 44 piksler.',
          'Videoene ligger på YouTube. [MÅ BEKREFTES: om alle videoene har teksting.]',
          'Sidene om Spansk i Alicante har eldre utforming og er ikke gått like grundig gjennom.',
          'Talentportalen (talentportal.globalworking.net) er en egen tjeneste og omfattes ikke av denne erklæringen.',
        ],
      },
      {
        heading: 'Si fra om noe ikke fungerer',
        body: 'Opplever du noe som er vanskelig å bruke, vil vi gjerne vite det. Skriv til kontakt@globalworking.no eller ring +47 408 98 448, og fortell hvilken side det gjelder og hva som ikke fungerte.',
      },
      {
        heading: 'Tilsyn',
        body: 'Tilsynet for universell utforming av ikt (Uutilsynet) fører tilsyn med at nettsteder i Norge følger regelverket. Les mer på [uutilsynet.no](https://www.uutilsynet.no/).',
      },
    ],
  },

  nyheterSection: {
    label: 'Nyheter & artikler',
    heading: 'Siste nytt fra Global Working',
    headingPreview: 'Siste nytt',
    ctaLabel: 'Se alle nyheter',
    imageUrl: IMAGES.platformHero,
    imageAlt: 'Global Working plattformvisning',
    loadingLabel: 'Laster nyheter...',
    readTimeSuffix: 'lesetid',
    readMoreLabel: 'Les mer',
    readArticleLabel: 'Les artikkel',
    backToNewsLabel: 'Tilbake til nyheter',
    relatedLabel: 'Relaterte nyheter',
    jumpToSectionLabel: 'Hopp til seksjon',
    notFoundTitle: 'Nyhet ikke funnet',
    notFoundDescription: 'Artikkelen finnes ikke eller er ikke publisert.',
    loadingTitle: 'Laster nyhet',
    loadingDescription: 'Henter publisert innhold...',
  },

  pageEndNav: {
    homeLabel: 'Hjem',
    backLabel: 'Tilbake til forsiden',
    contactLabel: 'Kontakt oss',
    sections: [
      // Las mismas entradas y etiquetas del menú (src/data/jefe/felles.js):
      // /vr-rekrutteringsmodell está oculta (noindex) y no se enlaza.
      { label: 'Hvorfor fast?', href: '/vikar-eller-fast-sykepleier' },
      { label: 'Sykepleierne', href: '/sykepleierne' },
      { label: 'Helsesektor', href: '/' },
      { label: 'Nyheter og Artikler', href: '/nyheter' },
      { label: 'Talentportalen', href: '/talentportalen' },
      { label: 'Om oss', href: '/om-oss' },
      { label: 'Kontakt', href: '/kontakt' },
    ],
  },

  cookieConsent: {
    title: 'Får vi telle besøket ditt?',
    description: 'Med ditt samtykke bruker vi Google Analytics til å se hvor mange som besøker nettstedet og hvilke sider som leses. Da settes informasjonskapsler fra Google. Vi bruker ikke informasjonskapsler til annonser. Du kan endre valget når som helst under «Endre samtykke» nederst på siden.',
    moreLabel: 'Les mer om informasjonskapsler',
    moreHref: '/cookies',
    acceptLabel: 'Godta statistikk',
    declineLabel: 'Avslå',
  },

  partners: {
    label: 'Samarbeidspartnere',
    heading: 'Vi jobber med',
    row1Alt: 'Partnere innen helse og rekruttering',
    row2Alt: 'Norske kommune- og helsepartnere',
    caption: 'Vi samarbeider med en rekke norske kommuner og helseforetak over hele landet.',
  },

  spanskAlicanteTeaserExtra: {
    secondaryCtaLabel: 'Les hvorfor det finnes',
    cardLabel: 'Alicante',
    cardText: 'Gratis bolig, sosialt miljø og en hverdag med struktur fra første dag.',
  },

  spanskAlicanteHvorfor: {
    sidebarHeading: 'Hva gir oppholdet deg?',
    backLabel: 'Tilbake til programmet',
  },
}

export default siteContent
