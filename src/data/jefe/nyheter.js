/**
 * /nyheter — textos literales de design/jefe/artikler.html.
 *
 * La lista de tarjetas NO está aquí: sale de src/content/news/*.md
 * (hook useNewsCollection, orden de src/lib/newsOrder.js). Aquí solo viven los
 * textos fijos y los ajustes por slug del diseño (extracto corto, miniatura).
 */

export const HERO = {
  bilde: { src: '/assets/media/gwk-sidehero-banner-1536.webp', width: 1536, height: 560, objectPosition: '50% 50%' },
  brodsmule: { lenke: { href: '/', label: 'Forside' }, aktuell: 'Artikler' },
  // Artículos y prensa en una sola página. «medieomtale» es texto nuevo
  // (pendiente de aprobar); la entradilla une dos frases que ya existían: la
  // de esta página y la de la sección «I media» de la portada.
  tittel: 'Artikler og',
  tittelUthevet: 'medieomtale',
  ingress: 'Erfaringer fra kommunene, intervjuer og nytt om rekruttering, språkopplæring og regelverk – skrevet av oss i Global Working. Lokale og nasjonale medier har fortalt om sykepleierne våre og kommunene de jobber i.',
}

export const FILTER = {
  label: 'Filtrer artikler',
  alle: 'Alle',
  // Orden del diseño; las etiquetas nuevas que aparezcan en los .md se añaden detrás.
  kategorier: ['Artikkel', 'Intervju', 'Nyhet', 'Plattform', 'Lovgivning'],
}

/**
 * Prensa dentro de /nyheter. Las piezas (medio, fecha, titular, etiqueta) NO
 * se copian aquí: salen de MEDIA en src/data/jefe/forside.js, la misma lista
 * de la portada, ya ordenada de la más nueva a la más antigua.
 * `filter` es la etiqueta que ya usan los .md de prensa (tag: "I media"), así
 * el filtro junta esos artículos y las piezas de los medios.
 * `anker` es el destino del menú: /nyheter#media abre la página con el filtro.
 */
export const MEDIE = {
  filter: 'I media',
  anker: 'media',
  nyFane: '(åpnes i ny fane)',
}

export const KORT = {
  lesStor: 'Les artikkelen →',
  lesMer: 'Les mer →',
  lesetid: 'lesetid',
  antallStore: 2,
  // Móvil, filtro «Alle»: artículos visibles antes de «Vis alle».
  mobilAntall: 6,
}

// Extractos abreviados del diseño, por slug (los demás usan el excerpt del .md).
export const UTDRAG = {
  'spania-og-sykepleiere': '«Er det ikke uetisk å hente sykepleiere fra Spania, når Spania selv mangler dem?» Spania mangler ikke sykepleiere som vil jobbe. Spania mangler faste stillinger å gi dem.',
  'vaga': 'Vågå kommune slet med å rekruttere kvalifiserte helsearbeidere. Løsningen kom fra uventet hold – fra «sørligere strøk».',
  'pablo-intervju': 'Global Working ble startet med et ønske om å gi europeiske helsearbeidere bedre muligheter – og norske kommuner tilgang på kvalifisert personell.',
  'rekrutteringspartner': 'Mange norske kommuner sliter med å rekruttere sykepleiere som ønsker å bli over tid. Vi gir dere tilgang til motiverte og kvalifiserte kandidater fra Sør-Europa.',
  'praktisk-norsk': 'Vi kombinerer strukturert undervisning med ekte samtaletrening. Les hvordan sykepleierne blir virkelig gode i norsk før de starter i jobb.',
  'hvordan-lykkes': 'Les hvilke grep kommuner som Sør-Fron har tatt for å lykkes med internasjonal rekruttering.',
  'sor-fron-intervju': 'Da Sør-Fron kommune sto i en krevende bemanningssituasjon, valgte de å inngå samarbeid med Global Working.',
  'sommervikarer': 'Sliter kommunen med å dekke sommervaktene? Kommunen ansetter sykepleieren selv – ikke via vikarbyrå – med mulighet for fast stilling etterpå.',
  'evaluere-norsk-spraak': 'Er språknivået godt nok? Mange kommuner blir positivt overrasket når de møter kandidatene – i praksis er nivået ofte høyere enn forventet.',
  'kandidatportal-lansert': 'En ny digital plattform der arbeidsgivere enkelt kan søke gjennom forhåndsgodkjente kandidater.',
  'innkjopsgrense-juli-2026': 'Fra 1. juli 2026 økes innkjøpsgrensen. Dette gir nye muligheter for kommuner og helseforetak.',
}

// Títulos abreviados del diseño, por slug (los demás usan el title del .md).
export const TITTEL = {
  'pablo-intervju': 'Historien bak Global Working',
  'rekrutteringspartner': 'Derfor lønner det seg å ha Global Working som rekrutteringspartner',
  'praktisk-norsk': 'Slik trener vi sykepleierne i ekte norsk',
  'hvordan-lykkes': 'Hva skal til for å lykkes med sykepleiere fra Sør-Europa?',
  'sor-fron-intervju': 'Internasjonal rekruttering ga Sør-Fron faste sykepleiere',
  'sommervikarer': 'Sykepleiere til sommervikariater – slik kan Global Working hjelpe',
  'evaluere-norsk-spraak': 'Vurdering av norsk språknivå i praksis',
  'kandidatportal-lansert': 'Global Working lanserer Talentportalen',
  'innkjopsgrense-juli-2026': 'Innkjøpsgrensen heves fra juli 2026',
  'vaga': 'Fra Spania til Vågå: Slik fikk Vågå kommune nye sykepleiere',
  'spania-og-sykepleiere': 'Det du ikke visste om Spania og sykepleiere',
}

// Miniaturas extraídas del diseño (public/assets/media), por slug.
export const MINIATYR = {
  // Fotos reales de sykepleiere de Global Working en Noruega en lugar de las de
  // banco o hechas con IA (pasillo sin caras, manos con estetoscopio, enfermera
  // de IA). `pos`: encuadre en la tarjeta apaisada, para no cortar caras.
  'spania-og-sykepleiere': { src: '/assets/media/gwk-no-korridor-to-640.webp', srcSet: '/assets/media/gwk-no-korridor-to-640.webp 640w, /assets/media/gwk-no-korridor-to-1080.webp 1080w', width: 640, height: 853, pos: '50% 30%' },
  // Tarjeta grande (~550 px): la misma foto del artículo con variantes hasta 1200.
  'vaga': { src: '/assets/media/nyhet-vaga-1200.webp', srcSet: '/assets/media/nyhet-vaga-640.webp 640w, /assets/media/nyhet-vaga-1024.webp 1024w, /assets/media/nyhet-vaga-1200.webp 1200w', width: 1200, height: 798 },
  'pablo-intervju': { src: '/assets/media/gwk-art-pablo-intervju-640.webp', width: 640, height: 336 },
  'rekrutteringspartner': { src: '/assets/media/gwk-art-rekrutteringspartner-760.webp', width: 760, height: 570 },
  'praktisk-norsk': { src: '/assets/media/gwk-art-praktisk-norsk-640.webp', width: 640, height: 336 },
  'hvordan-lykkes': { src: '/assets/media/gwk-no-sykehjem-flagg-640.webp', srcSet: '/assets/media/gwk-no-sykehjem-flagg-640.webp 640w, /assets/media/gwk-no-sykehjem-flagg-1080.webp 1080w', width: 640, height: 853, pos: '50% 38%' },
  // La miniatura del diseño era la foto hecha con IA (enfermera y residente en silla de ruedas): ahora, tres sykepleiere reales en el trabajo.
  'sor-fron-intervju': { src: '/assets/media/gwk-syk-tre-pa-jobb-525.webp', width: 525, height: 700 },
  'sommervikarer': { src: '/assets/media/gwk-no-bil-uniform-640.webp', srcSet: '/assets/media/gwk-no-bil-uniform-640.webp 640w, /assets/media/gwk-no-bil-uniform-1080.webp 1080w', width: 640, height: 853, pos: '50% 22%' },
  'evaluere-norsk-spraak': { src: '/assets/media/gwk-art-evaluere-norsk-spraak-760.webp', width: 760, height: 506 },
  'kandidatportal-lansert': { src: '/assets/media/gwk-art-kandidatportal-lansert-760.webp', width: 760, height: 389 },
  'innkjopsgrense-juli-2026': { src: '/assets/media/gwk-no-medisinrom-tommel-640.webp', srcSet: '/assets/media/gwk-no-medisinrom-tommel-640.webp 640w, /assets/media/gwk-no-medisinrom-tommel-1080.webp 1080w', width: 640, height: 481, pos: '50% 40%' },
}

// Sin miniatura propia ni coverImage: el banner de las subpáginas.
export const MINIATYR_RESERVE = { src: '/assets/media/gwk-sidehero-banner-1536.webp', width: 1536, height: 560 }
// Tamaño asumido para las coverImage de los .md (imágenes og de 1200x630).
export const MINIATYR_COVER = { width: 1200, height: 630 }
