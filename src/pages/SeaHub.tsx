import { seaHub } from '../content/pages'
import { servicePages } from '../content/servicePages'
import { seaLinks } from '../content/site'
import PageHero from '../components/PageHero'
import AuditBand from '../components/AuditBand'
import ContactStrip from '../components/ContactStrip'
import Icon from '../components/Icon'

const cards = seaLinks.map((l) => {
  const page = servicePages.find((p) => p.path === l.href)!
  return { ...l, title: page.title, image: page.sections.find((s) => s.image)?.image ?? null }
})

export default function SeaHub() {
  return (
    <>
      <PageHero title={seaHub.title} lead={seaHub.text} crumbs={[{ label: 'SEA' }]} />
      <section className="section" aria-labelledby="sea-list-title">
        <div className="container">
          <h2 id="sea-list-title" className="h2 hub__title">Nos solutions SEA</h2>
          <ul className="sea-grid">
            {cards.map((c) => (
              <li key={c.href}>
                <a href={c.href}>
                  {c.image && <img src={c.image} alt="" width={600} height={600} loading="lazy" decoding="async" />}
                  <h3>{c.label}</h3>
                  <span className="services__more">
                    En savoir plus <Icon name="arrow" size={18} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactStrip />
      <AuditBand />
    </>
  )
}
