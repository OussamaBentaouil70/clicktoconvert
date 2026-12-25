import { services } from '../content/home'
import { servicePages } from '../content/servicePages'
import PageHero from '../components/PageHero'
import ServiceList, { type ServiceItem } from '../components/ServiceList'
import AuditBand from '../components/AuditBand'
import ContactStrip from '../components/ContactStrip'
import Icon from '../components/Icon'

const strategy = servicePages.find((p) => p.slug.startsWith('services-de-marketing-digital'))!

// The five services described on Home, plus the strategy page (its own first sentence).
const items: ServiceItem[] = [
  services.items[0],
  {
    title: 'Stratégie marketing digital',
    text: strategy.sections[0].paras[0].split('. ')[0] + '.',
    href: strategy.path,
    icon: 'strategy',
  },
  ...services.items.slice(1),
]

export default function ServicesHub() {
  return (
    <>
      <PageHero title="Services" lead={services.text} crumbs={[{ label: 'Services' }]} />
      <section className="section section--tint" aria-labelledby="services-list-title">
        <div className="container">
          <div className="section-head">
            <h2 id="services-list-title" className="h2">{services.title}</h2>
          </div>
          <ServiceList items={items} />
          <p className="hub__more">
            <a className="link-arrow" href="/sea/">
              Publicité en ligne : découvrez nos solutions SEA <Icon name="arrow" size={18} />
            </a>
          </p>
        </div>
      </section>
      <ContactStrip />
      <AuditBand />
    </>
  )
}
