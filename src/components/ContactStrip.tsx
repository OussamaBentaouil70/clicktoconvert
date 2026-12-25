import { contact } from '../content/site'
import Icon from './Icon'

/** Dark band that repeats the three ways to reach the agency, in the order the brief ranks them. */
export default function ContactStrip({ title = 'Contactez-nous pour vos projets web au Maroc' }: { title?: string }) {
  return (
    <section className="contact-strip" aria-labelledby="contact-strip-title">
      <div className="container contact-strip__inner">
        <h2 id="contact-strip-title" className="h2">{title}</h2>
        <div className="contact-strip__actions">
          <a className="btn btn--green btn--lg" href="/contact/">
            Contactez-nous <Icon name="arrow" size={20} />
          </a>
          <a className="contact-strip__link" href={contact.phoneHref}>
            <Icon name="phone" size={20} /> {contact.phone}
          </a>
          <a className="contact-strip__link" href={`mailto:${contact.email}`}>
            <Icon name="mail" size={20} /> {contact.email}
          </a>
        </div>
      </div>
    </section>
  )
}
