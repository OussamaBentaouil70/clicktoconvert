import { contact, footerTagline, legalLinks, seaLinks, serviceLinks, socials } from '../content/site'
import { openCookieSettings } from './cookies'
import Icon from './Icon'

const LOGO = '/images/ChatGPT_Image_May_26__2025__11_15_05_PM-removebg-preview.webp'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid container">
        <div className="site-footer__brand">
          <img src={LOGO} alt="Logo ClicToConvert" width={150} height={80} loading="lazy" />
          <p>{footerTagline}</p>
          <ul className="socials" aria-label="Réseaux sociaux">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  <Icon name={s.label.toLowerCase()} size={20} />
                  <span className="visually-hidden">{s.label} (nouvelle fenêtre)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-labelledby="f-services">
          <h2 id="f-services">Nos services</h2>
          <ul>
            {serviceLinks.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="f-sea">
          <h2 id="f-sea">SEA</h2>
          <ul>
            {seaLinks.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2>Contact</h2>
          <ul className="site-footer__contact">
            <li><a href={contact.phoneHref}><Icon name="phone" size={18} />{contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`}><Icon name="mail" size={18} />{contact.email}</a></li>
            <li><span><Icon name="clock" size={18} />{contact.hours}</span></li>
          </ul>
        </div>
      </div>

      <div className="site-footer__legal container">
        <p>Copyright © {new Date().getFullYear()} ClicToConvert. Tous droits réservés.</p>
        <ul>
          {legalLinks.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
          <li>
            <button type="button" className="linklike" onClick={openCookieSettings}>Gestion des cookies</button>
          </li>
        </ul>
      </div>
    </footer>
  )
}
