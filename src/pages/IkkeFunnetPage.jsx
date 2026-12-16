import JefeLayout from '../components/jefe/JefeLayout'
import '../styles/jefe-juridisk.css'

/**
 * 404 con el diseño nuevo. Vercel ya responde con código 404 de verdad (sirve
 * dist/404.html, que genera scripts/prerender-meta.mjs con `noindex`); esto es
 * lo que React pinta encima: qué ha pasado y tres salidas útiles.
 */
const VEIER = [
  { href: '/', tittel: 'Forsiden', tekst: 'Faste sykepleiere til kommunen – slik jobber vi.' },
  { href: '/kontakt', tittel: 'Kontakt oss', tekst: 'Skriv eller ring, så hjelper vi deg å finne fram.' },
  { href: '/nyheter', tittel: 'Artikler og nyheter', tekst: 'Fagartikler, kundehistorier og Global Working i media.' },
]

export default function IkkeFunnetPage() {
  return (
    <JefeLayout scope="p-sub p-jur" kontakt={false}>
      <section className="sidehero jur-hero" aria-labelledby="ikke-funnet-tittel">
        <div className="wrap">
          <p className="kicker">Feil 404</p>
          <h1 id="ikke-funnet-tittel">Siden ble ikke funnet</h1>
          <p className="ingress">
            Adressen finnes ikke hos oss. Kanskje er siden flyttet, eller så har det sneket seg inn en skrivefeil.
          </p>
        </div>
      </section>
      <section className="ikke-funnet" aria-label="Her kan du gå videre">
        <div className="wrap">
          <ul>
            {VEIER.map((v) => (
              <li key={v.href}>
                <a href={v.href}>
                  <b>{v.tittel}</b>
                  <span>{v.tekst}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="jur-adresse">
            Fant du en lenke som ikke virker? Si gjerne fra til <a href="mailto:kontakt@globalworking.no">kontakt@globalworking.no</a>.
          </p>
        </div>
      </section>
    </JefeLayout>
  )
}
