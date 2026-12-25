import type { ReactNode } from 'react'
import Icon from './Icon'

export type Crumb = { label: string; href?: string }

type Props = {
  title: string
  lead?: string
  crumbs?: Crumb[]
  /** Illustration shown beside the title (kept in colour, as published). */
  image?: string | null
  imageAlt?: string
  /** Black-and-white photo behind the band; defaults to the office photo used across the site. */
  background?: string
  cta?: boolean
  children?: ReactNode
}

export default function PageHero({ title, lead, crumbs, image, imageAlt = '', background = '/images/page-header-bg.webp', cta = true, children }: Props) {
  return (
    <section className={`page-hero${image ? ' page-hero--split' : ''}`} aria-labelledby="page-title">
      <img className="page-hero__bg" src={background} alt="" aria-hidden="true" width={1920} height={1080} fetchPriority="high" />
      <div className="container page-hero__inner">
        <div className="page-hero__text">
          {crumbs && (
            <nav aria-label="Fil d’Ariane" className="crumbs">
              <ol>
                <li><a href="/">Accueil</a></li>
                {crumbs.map((c) => (
                  <li key={c.label}>{c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}</li>
                ))}
              </ol>
            </nav>
          )}
          <h1 id="page-title" className="page-hero__title">{title}</h1>
          {lead && <p className="page-hero__lead">{lead}</p>}
          {cta && (
            <div className="page-hero__actions">
              <a className="btn btn--green btn--lg" href="/contact/">
                Contactez-nous <Icon name="arrow" size={20} />
              </a>
            </div>
          )}
          {children}
        </div>
        {image && (
          <div className="page-hero__media">
            <img src={image} alt={imageAlt} width={800} height={800} fetchPriority="high" />
          </div>
        )}
      </div>
    </section>
  )
}
