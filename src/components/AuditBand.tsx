import { audit } from '../content/home'
import Icon from './Icon'

export default function AuditBand({ title = audit.title, text = audit.text, cta = audit.cta }: { title?: string; text?: string; cta?: string }) {
  return (
    <section className="audit" aria-labelledby="audit-title">
      <div className="container">
        <div className="audit__box">
          <div>
            <h2 id="audit-title" className="h2">{title}</h2>
            <p>{text}</p>
          </div>
          <a className="btn btn--white btn--lg" href="/contact/">
            {cta} <Icon name="arrow" size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
