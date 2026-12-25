import { societe as s } from '../content/societe'
import PageHero from '../components/PageHero'
import AuditBand from '../components/AuditBand'

export default function Societe() {
  return (
    <>
      <PageHero title={s.heroTitle} lead={s.about[0]} crumbs={[{ label: 'Société' }]} background="/images/Team.webp" />

      <section className="section" aria-labelledby="about-title">
        <div className="container about__grid">
          <div className="about__media">
            <img src={s.heroImage} alt={s.heroAlt} width={767} height={1024} loading="lazy" decoding="async" />
          </div>
          <div className="about__body">
            <h2 id="about-title" className="h2">{s.aboutTitle}</h2>
            {s.about.slice(1).map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="eco-title">
        <div className="container">
          <div className="section-head">
            <h2 id="eco-title" className="h2">{s.servicesTitle}</h2>
            <p>{s.servicesLead}</p>
          </div>
          <dl className="pairs">
            {s.services.map((x) => (
              <div key={x.title}>
                <dt>{x.title}</dt>
                <dd>{x.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container values__grid">
          <div className="values__body">
            <h2 id="values-title" className="h2">{s.valuesTitle}</h2>
            <p className="values__lead">{s.valuesLead}</p>
            {s.values.map((p) => <p key={p}>{p}</p>)}
          </div>
          <img className="values__img" src={s.valuesImage} alt={s.valuesAlt} width={1024} height={768} loading="lazy" decoding="async" />
        </div>
        <div className="container pillars">
          <h2 className="h3">{s.pillarsTitle}</h2>
          <dl className="pairs pairs--4">
            {s.pillars.map((x) => (
              <div key={x.title}>
                <dt>{x.title}</dt>
                <dd>{x.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="statement" aria-labelledby="statement-title">
        <div className="container statement__inner">
          <h2 id="statement-title" className="statement__quote">{s.statement}</h2>
          <p>{s.statementText}</p>
          <div className="statement__commit">
            <h3>{s.commitmentTitle}</h3>
            <p>{s.commitment}</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="team-title">
        <div className="container">
          <div className="section-head">
            <h2 id="team-title" className="h2">{s.teamTitle}</h2>
            <p className="values__lead">{s.teamLead}</p>
            {s.teamIntro.map((p) => <p key={p}>{p}</p>)}
          </div>
          <ul className="team">
            {s.team.map((m) => (
              <li key={m.name}>
                <img src={m.image} alt={m.alt ?? m.name} width={400} height={500} loading="lazy" decoding="async" />
                <h3>{m.name}</h3>
                <p>{m.bio}</p>
              </li>
            ))}
          </ul>
          <p className="team__closing">{s.teamClosing}</p>
        </div>
      </section>

      <AuditBand />
    </>
  )
}
