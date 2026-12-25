import { contactPage } from '../content/pages'
import { contact } from '../content/site'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import Icon from '../components/Icon'

export default function Contact() {
  return (
    <>
      <PageHero title={contactPage.title} crumbs={[{ label: 'Contact' }]} cta={false} />
      <section className="section" aria-label="Coordonnées et formulaire">
        <div className="container contact__grid">
          <div className="contact__details">
            <h2 className="h2">{contactPage.detailsTitle}</h2>
            <ul>
              <li>
                <span className="contact__icon"><Icon name="phone" size={22} /></span>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </li>
              <li>
                <span className="contact__icon"><Icon name="mail" size={22} /></span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <span className="contact__icon"><Icon name="clock" size={22} /></span>
                <span>{contact.hours}</span>
              </li>
            </ul>
          </div>
          <div className="contact__form">
            <h2 className="h2">{contactPage.formTitle}</h2>
            <ContactForm variant="contact" page="/contact/" />
          </div>
        </div>
      </section>
    </>
  )
}
