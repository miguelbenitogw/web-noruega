/**
 * Textos que solo existen en la versión móvil (por debajo de 768 px):
 * la barra inferior de contacto, los «Les mer», los acordeones y el
 * conmutador Fast / Vikar. Contacto oficial: kontakt@globalworking.no y
 * +47 408 98 448.
 */
export const MOBIL = {
  kontaktbar: {
    label: 'Kontakt Global Working',
    ring: { href: 'tel:+4740898448', label: 'Ring', aria: 'Ring +47 408 98 448' },
    epost: { href: 'mailto:kontakt@globalworking.no?subject=Sykepleiere%20til%20kommunen', label: 'Send oss en e-post' },
  },
  lesMer: 'Les mer',
  visMindre: 'Vis mindre',
  visAlle: (n) => `Vis alle ${n} punkter`,
  visFaerre: 'Vis færre punkter',
  // Listas largas (prensa, artículos) recortadas en móvil.
  visAlleKort: 'Vis alle',
  sammenlign: 'Vis fast sykepleier eller vikar',
}
