import { useEffect, useId, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { mainNav, contact } from '../content/site'
import Icon from './Icon'

const LOGO = '/images/ChatGPT_Image_May_26__2025__11_15_05_PM-removebg-preview.webp'

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState<string | null>(null)
  const panelId = useId()

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isCurrent = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="site-header">
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <div className="site-header__bar">
        <a className="site-header__logo" href="/" aria-label="ClicToConvert, accueil">
          <img src={LOGO} alt="Logo ClicToConvert" width={150} height={80} />
        </a>

        <nav className="main-nav" aria-label="Navigation principale">
          <ul>
            {mainNav.map((item) => (
              <li key={item.href} className={item.children ? 'has-sub' : undefined}>
                <a href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>
                  {item.label}
                  {item.children && <Icon name="chevron" size={16} />}
                </a>
                {item.children && (
                  <ul className="main-nav__sub">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <a href={c.href} aria-current={pathname === c.href ? 'page' : undefined}>{c.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <a className="site-header__phone" href={contact.phoneHref}>
            <Icon name="phone" size={18} />
            <span>{contact.phone}</span>
          </a>
          <a className="btn btn--green btn--sm" href="/contact/">Contactez-nous</a>
          <button
            className="burger"
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={26} />
            <span className="visually-hidden">{open ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
          </button>
        </div>
      </div>

      <div id={panelId} className="mobile-nav" data-open={open} hidden={!open}>
        <nav aria-label="Navigation mobile">
          <ul>
            {mainNav.map((item) => (
              <li key={item.href}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className="mobile-nav__toggle"
                      aria-expanded={sub === item.href}
                      onClick={() => setSub((s) => (s === item.href ? null : item.href))}
                    >
                      {item.label}
                      <Icon name="chevron" size={22} />
                    </button>
                    <ul className="mobile-nav__sub" hidden={sub !== item.href}>
                      <li><a href={item.href}>Tous les {item.label === 'SEA' ? 'services SEA' : 'services'}</a></li>
                      {item.children.map((c) => (
                        <li key={c.href}><a href={c.href}>{c.label}</a></li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <a href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>{item.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-nav__contact">
          <a className="btn btn--green" href="/contact/">Contactez-nous</a>
          <a href={contact.phoneHref}><Icon name="phone" size={18} /> {contact.phone}</a>
          <a href={`mailto:${contact.email}`}><Icon name="mail" size={18} /> {contact.email}</a>
        </div>
      </div>
    </header>
  )
}
