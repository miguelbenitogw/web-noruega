/**
 * Klipp fra «Bli med rundt hos Global Working!» (eget opptak, vertikalt 9:16).
 *
 * Los MP4 (H.264 720×1280, AAC 96k, +faststart), los pósters WebP y los
 * subtítulos WebVTT viven en public/assets/media/video/. Se sirven desde
 * nuestro dominio: nada de terceros ni cookies (media-src cae en 'self').
 *
 * El vídeo lleva los subtítulos en noruego QUEMADOS en la imagen. Por eso la
 * pista .vtt va sin `default` (si no, se verían dos veces): queda como texto
 * accesible para lectores de pantalla y para quien quiera activarla. Su texto
 * sale de esos subtítulos, con correcciones leves (ver el NOTE de cada .vtt).
 *
 * `fra`/`til`: tramo en el vídeo original (segundos), para rehacer los cortes.
 * Lo usa VideoLightbox con la prop `fil`.
 */
import { TRANSKRIPSJON } from './videoTranskripsjon.js'

const V = '/assets/media/video/'

// Fecha de subida para el VideoObject (JSON-LD): la del commit que añadió los
// MP4 al repo (ff061d1, 2026-12-17; git log --diff-filter=A). El clip gro-svar
// entró un día después (a6d7deb, 2026-12-18) y no se enseña en ninguna página.
const LASTET_OPP = '2026-12-17'
const LASTET_OPP_GRO_SVAR = '2026-12-18'

const klipp = (slug, { tittel, tekst, varighet, fra, til }) => ({
  slug,
  tittel,
  tekst,
  varighet,
  fra,
  til,
  lastetOpp: slug === 'gro-svar' ? LASTET_OPP_GRO_SVAR : LASTET_OPP,
  transkripsjon: TRANSKRIPSJON[slug],
  mp4: `${V}gwk-klipp-${slug}-720.mp4`,
  vtt: `${V}gwk-klipp-${slug}.nb.vtt`,
  poster: {
    src: `${V}gwk-klipp-${slug}-poster-540.webp`,
    srcSet: `${V}gwk-klipp-${slug}-poster-360.webp 360w, ${V}gwk-klipp-${slug}-poster-540.webp 540w`,
  },
})

export const KLIPP = {
  hvemViEr: klipp('hvem-vi-er', {
    tittel: 'Bli med rundt: hvem er Global Working?',
    tekst: 'Hvem vi er',
    varighet: '0:24',
    fra: 2.13,
    til: 25.75,
  }),
  hvordanErNorsken: klipp('hvordan-er-norsken', {
    tittel: 'Hvordan går det med norsken? En sykepleier svarer',
    tekst: 'Hvordan er norsken? En sykepleier svarer',
    varighet: '0:18',
    fra: 25.75,
    til: 43.45,
  }),
  helsenorskKlassen: klipp('helsenorsk-klassen', {
    tittel: 'Helsenorsk-klassen: 650 timer norsk før eksamen',
    tekst: 'Bli med inn i helsenorsk-klassen',
    varighet: '0:23',
    fra: 43.57,
    til: 66.6,
  }),
  samtaleassistent: klipp('samtaleassistent', {
    tittel: 'Samtaleassistenten: fra ingen norsk til nesten flytende',
    tekst: 'Samtaleassistenten forteller',
    varighet: '0:22',
    fra: 66.63,
    til: 88.95,
  }),
  gro: klipp('gro', {
    tittel: 'Gro, markedsrådgiver i Global Working, om det beste med jobben',
    tekst: 'Gro om det beste med jobben',
    varighet: '0:20',
    fra: 88.97,
    til: 109.33,
  }),
  // Solo la respuesta de Gro (el clip «gro» desde 7,3 s, sin la pregunta ni
  // la entrevistadora): es el bucle mudo de /kontakt, donde el pie dice
  // «Møt Gro». Sin audio; «Hør med lyd» pone el clip «gro» entero (lydFil).
  groSvar: klipp('gro-svar', {
    tittel: 'Gro, markedsrådgiver i Global Working, om det beste med jobben',
    tekst: 'Gro om det beste med jobben',
    varighet: '0:13',
    fra: 96.27,
    til: 109.33,
  }),
  ikkeVikarbyra: klipp('ikke-vikarbyra', {
    tittel: 'Global Working er ikke et vikarbyrå',
    tekst: 'Ikke et vikarbyrå – slik forbereder vi',
    varighet: '0:10',
    fra: 109.4,
    til: 119.57,
  }),
  grunnleggeren: klipp('grunnleggeren', {
    tittel: 'Pablo Lanza, gründeren, om formålet med Global Working',
    tekst: 'Pablo, gründeren, om formålet',
    varighet: '0:19',
    fra: 119.57,
    til: 138.9,
  }),
}

/** Hele filmen (2:26), som valg på /om-oss. */
export const FILM = {
  slug: 'film-bli-med-rundt',
  tittel: 'Bli med rundt hos Global Working (hele filmen)',
  tekst: 'Bli med rundt hos oss – hele filmen',
  varighet: '2:26',
  lastetOpp: LASTET_OPP,
  transkripsjon: TRANSKRIPSJON['film-bli-med-rundt'],
  mp4: `${V}gwk-film-bli-med-rundt-720.mp4`,
  vtt: `${V}gwk-film-bli-med-rundt.nb.vtt`,
  poster: {
    src: `${V}gwk-film-bli-med-rundt-poster-540.webp`,
    srcSet: `${V}gwk-film-bli-med-rundt-poster-360.webp 360w, ${V}gwk-film-bli-med-rundt-poster-540.webp 540w`,
  },
}

/**
 * Vídeos de YouTube que la web enseña con fachada (VideoKort con `youtube`):
 * póster local en WebP (la miniatura de YouTube pesa ~110–380 KB y es una
 * petición a terceros antes del clic) y youtube-nocookie.com solo al abrir.
 * Sin duración: no la tenemos confirmada y no se inventa.
 * Si algún día está el MP4 original, mejor servirlo como clip propio.
 */
export const YT = {
  laereren: {
    id: '4eaBePOnJYI',
    tittel: 'Hvordan lærer en spansk sykepleier norsk godt nok til å jobbe?',
    tekst: 'Læreren vår forteller',
    poster: {
      src: '/assets/media/gwk-video-helsenorsk-poster-540.webp',
      srcSet: '/assets/media/gwk-video-helsenorsk-poster-360.webp 360w, /assets/media/gwk-video-helsenorsk-poster-540.webp 540w',
    },
  },
}
