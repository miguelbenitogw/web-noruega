// Orden de las noticias: las destacadas (`featured: true`) arriba y, dentro de
// cada grupo, de la más nueva a la más antigua.
//
// Vive aparte y sin dependencias porque lo usan tres sitios que tienen que dar
// el MISMO orden: la web (src/lib/news.js y <Nyheter />), el HTML estático y
// la lista de noticias de llms.txt (scripts/prerender-meta.mjs). Antes el
// prerender ordenaba solo por fecha y la web ponía las destacadas primero, así
// que los bots y los humanos veían listas distintas.
//
// `featured` llega como booleano desde src/lib/news.js y como texto ('true')
// desde el frontmatter crudo que lee el prerender: se aceptan los dos.

export const isFeaturedNews = (article) => article?.featured === true || article?.featured === 'true'

const sortTime = (article) => {
  const time = new Date(article?.publishAt || article?.date || 0).getTime()
  return Number.isNaN(time) ? 0 : time
}

export const sortNews = (articles) => articles.slice().sort((a, b) => {
  const featuredA = isFeaturedNews(a)
  const featuredB = isFeaturedNews(b)
  if (featuredA !== featuredB) return featuredA ? -1 : 1
  return sortTime(b) - sortTime(a)
})
