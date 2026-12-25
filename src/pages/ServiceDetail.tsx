import type { ServicePage } from '../content/types'
import PageHero from '../components/PageHero'
import AuditBand from '../components/AuditBand'
import ContactStrip from '../components/ContactStrip'

// A long opening paragraph would push the main action off the first screen: it opens the body instead.
const LEAD_MAX = 200

export default function ServiceDetail({ page, hub }: { page: ServicePage; hub: { label: string; href: string } }) {
  const lead = page.intro[0] && page.intro[0].length <= LEAD_MAX ? page.intro[0] : undefined
  const bodyIntro = lead ? page.intro.slice(1) : page.intro
  return (
    <>
      <PageHero
        title={page.title}
        lead={lead}
        crumbs={[hub, { label: page.title }]}
        image={page.hero}
        imageAlt={`Illustration : ${page.title}`}
      />
      <section className="section detail" aria-label={`Détail : ${page.title}`}>
        <div className="container detail__list">
          {bodyIntro.map((p) => <p key={p} className="detail__intro">{p}</p>)}
          {page.sections.map((s, i) => (
            <article key={s.heading} className={`detail__row${s.image ? '' : ' detail__row--text'}${i % 2 ? ' detail__row--flip' : ''}`}>
              {s.image && (
                <img
                  className="detail__img"
                  src={s.image}
                  alt=""
                  width={900}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
              )}
              <div className="detail__body">
                <h2 className="h3">{s.heading}</h2>
                {s.paras.map((p) => <p key={p}>{p}</p>)}
                {s.list.length > 0 && (
                  <ul className="ticks">
                    {s.list.map((li) => <li key={li}>{li}</li>)}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactStrip />
      <AuditBand />
    </>
  )
}
