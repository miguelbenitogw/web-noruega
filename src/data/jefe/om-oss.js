/**
 * /om-oss y /kontakt: los textos de la página viven en publishedContent.js /
 * siteContent.js (useContent). Aquí van solo los textos propios del diseño
 * nuevo (los que antes estaban metidos en el JSX de los componentes).
 */

// Los heros de /om-oss y /kontakt usan fotos del equipo (antes, el banner de
// cielo y montaña bajo un velo navy casi opaco: se leía como un fondo liso).
export const OM_OSS = {
  bilde: {
    src: '/assets/media/gwk-omoss-hero-team-1440.webp',
    srcSet: '/assets/media/gwk-omoss-hero-team-1024.webp 1024w, /assets/media/gwk-omoss-hero-team-1440.webp 1440w, /assets/media/gwk-omoss-hero-team-1920.webp 1920w, /assets/media/gwk-omoss-hero-team-2560.webp 2560w',
    objectPosition: '50% 38%',
  },
  brodsmule: { lenke: { href: '/', label: 'Forside' } },
  intervjuLenke: { href: '/nyheter/pablo-intervju', label: 'Les hele intervjuet med Pablo her' },
  videoTittel: 'Møt teamet i Global Working',
  // YouTube Short: miniatura + modal (VideoLightbox), nada de YouTube antes del clic.
  videoId: 'KC5OgaAj_VM',
  // Miniatura local del Short (la oardefault.jpg de YouTube pesaba 376 KB).
  videoBilde: {
    src: '/assets/media/gwk-video-omoss-poster-540.webp',
    srcSet: '/assets/media/gwk-video-omoss-poster-360.webp 360w, /assets/media/gwk-video-omoss-poster-540.webp 540w',
  },
  kontorBildeFallback: '/assets/media/nc-sede-fachada-1440.webp',
  spmKnapp: { href: '/kontakt' },
}

export const KONTAKT_SIDE = {
  bilde: {
    src: '/assets/media/gwk-kontakt-hero-team-1600.webp',
    srcSet: '/assets/media/gwk-kontakt-hero-team-1024.webp 1024w, /assets/media/gwk-kontakt-hero-team-1600.webp 1600w, /assets/media/gwk-kontakt-hero-team-2400.webp 2400w, /assets/media/gwk-kontakt-hero-team-2880.webp 2880w',
    objectPosition: '50% 40%',
  },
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
