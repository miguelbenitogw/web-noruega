/**
 * /om-oss y /kontakt: los textos de la página viven en publishedContent.js /
 * siteContent.js (useContent). Aquí van solo los textos propios del diseño
 * nuevo (los que antes estaban metidos en el JSX de los componentes).
 */

// Los heros de /om-oss y /kontakt usan fotos del equipo (antes, el banner de
// cielo y montaña bajo un velo navy casi opaco: se leía como un fondo liso).
export const OM_OSS = {
  bilde: { src: '/assets/media/nc-equipo-completo-1440.webp', objectPosition: '50% 38%' },
  brodsmule: { lenke: { href: '/', label: 'Forside' } },
  intervjuLenke: { href: '/nyheter/pablo-intervju', label: 'Les hele intervjuet med Pablo her' },
  videoTittel: 'Møt teamet i Global Working',
  videoSrc: 'https://www.youtube.com/embed/KC5OgaAj_VM',
  kontorBildeFallback: '/assets/media/nc-sede-fachada-1440.webp',
  spmKnapp: { href: '/kontakt' },
}

export const KONTAKT_SIDE = {
  bilde: { src: '/assets/media/team-hero-1600.webp', objectPosition: '50% 40%' },
  brodsmule: { lenke: { href: '/', label: 'Forside' } },
  mapsHref: 'https://maps.google.com/?q=Avenida+de+la+Albufereta+44+Alicante',
  skjema: {
    navn: { label: 'Fullt navn *', placeholder: 'Ola Nordmann' },
    epost: { label: 'E-postadresse *', placeholder: 'ola@bedrift.no' },
    telefon: { label: 'Telefon', placeholder: '+47 000 00 000' },
    melding: { label: 'Melding *', placeholder: 'Fortell oss om ditt behov...' },
    feil: 'Noe gikk galt. Prøv igjen eller kontakt oss direkte per e-post.',
    feilUtenOppsett: 'Kontaktskjema er midlertidig utilgjengelig. Kontakt oss direkte på e-post eller telefon.',
    forMange: 'For mange forsøk på kort tid. Vent litt og prøv igjen.',
    ugyldig: 'Sjekk de merkede feltene og prøv igjen.',
  },
}
