import { useEffect, useRef, useState } from 'react'
import { about, audit, blogTitle, faq, heroSlides, intro, noWebsite, process, products, services } from '../content/home'
import { blogPosts, contact } from '../content/site'
import Icon from '../components/Icon'
import AuditBand from '../components/AuditBand'
import ServiceList from '../components/ServiceList'

const SLIDE_MS = 6500

function Hero() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  const running = !paused && !reduced
  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => setActive((i) => (i + 1) % heroSlides.length), SLIDE_MS)
    return () => window.clearTimeout(t)
  }, [active, running])

  return (
    <section className="hero" aria-labelledby="hero-title" data-running={running}>
      <div className="hero__media" aria-hidden="true">
        {heroSlides.map((s, i) => (
          <img
            key={s.image}
            src={s.image}
            alt=""
            className={i === active ? 'is-active' : undefined}
            fetchPriority={i === 0 ? 'high' : 'low'}
            loading={i === 0 ? 'eager' : 'lazy'}
            width={1920}
            height={1080}
          />
        ))}
      </div>

      <div className="hero__inner container">
        <h1 id="hero-title" className="hero__title">{intro.title}</h1>
        <p className="hero__lead">{intro.text}</p>
        <div className="hero__actions">
          <a className="btn btn--green btn--lg" href="/contact/">
            Contactez-nous <Icon name="arrow" size={20} />
          </a>
          <a className="btn btn--ghost btn--lg" href="/societe/">Découvrez notre agence</a>
        </div>
        <p className="hero__facts">
          <span>Agence fondée en 2014</span>
          <span>Certifié Google Partner</span>
          <a href={contact.phoneHref}><Icon name="phone" size={16} />{contact.phone}</a>
        </p>
      </div>

      <div className="hero__slides container" role="group" aria-label="Diaporama">
        <ol>
          {heroSlides.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                aria-current={i === active ? 'true' : undefined}
                onClick={() => setActive(i)}
                style={{ ['--slide-ms' as string]: `${SLIDE_MS}ms` }}
              >
                <span className="hero__bar" />
                <span className="hero__slide-title">{s.title}</span>
              </button>
            </li>
          ))}
        </ol>
        {!reduced && (
          <button type="button" className="hero__pause" onClick={() => setPaused((p) => !p)}>
            <Icon name={paused ? 'play' : 'pause'} size={16} />
            <span className="visually-hidden">{paused ? 'Relancer le diaporama' : 'Mettre le diaporama en pause'}</span>
          </button>
        )}
      </div>
    </section>
  )
}

function Products() {
  return (
    <section className="products" aria-label="Nos offres">
      <div className="container">
        <ul className="products__list">
          {products.map((p) => (
            <li key={p.name}>
              <img src={p.logo} alt={p.alt} width={160} height={120} loading="lazy" />
              <h2>{p.name}</h2>
              <p>{p.text}</p>
              <a className="link-arrow" href="/contact/">
                Contactez-nous <Icon name="arrow" size={18} />
                <span className="visually-hidden"> au sujet de {p.name}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="products__audit">
          <a href="/contact/">Vérifiez votre visibilité en ligne <Icon name="arrow" size={18} /></a>
        </p>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about section" aria-labelledby="about-title">
      <div className="container about__grid">
        <figure className="about__media">
          <img src={about.image} alt={about.alt} width={1600} height={1066} loading="lazy" />
        </figure>
        <div className="about__body">
          <h2 id="about-title" className="h2">{about.title}</h2>
          {about.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <p>{about.listIntro}</p>
          <ul className="ticks">
            {about.list.map((l) => <li key={l}>{l}</li>)}
          </ul>
          <a className="btn btn--green" href="/contact/">Contactez-nous</a>
        </div>
      </div>
      <div className="container">
        <p className="about__mission">{about.mission}</p>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="services section section--tint" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <h2 id="services-title" className="h2">{services.title}</h2>
          <p>{services.text}</p>
        </div>
        <ServiceList items={services.items} />
      </div>
    </section>
  )
}

function Process() {
  const ref = useRef<HTMLHeadingElement>(null)
  const [drawn, setDrawn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setDrawn(true), io.disconnect()), { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const [before, after] = process.title.split('ça marche')

  return (
    <section className="process" aria-labelledby="process-title">
      <div className="process__banner" style={{ backgroundImage: `url(${process.background})` }}>
        <h2 id="process-title" ref={ref} className="h2 h2--xl" data-drawn={drawn}>
          {before}
          <span className="scribble">
            ça marche
            <svg viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength={1} d="M18 52C40 18 150 8 238 20c56 8 60 40 10 52-70 18-190 14-226-8C2 52 40 30 120 24" />
            </svg>
          </span>
          {after}
        </h2>
      </div>
      <div className="container process__grid section">
        <img className="process__img" src={process.image} alt={process.alt} width={964} height={765} loading="lazy" />
        <div>
          <h3 className="h3">{process.subtitle}</h3>
          <p>{process.text}</p>
          <a className="btn btn--green" href="/contact/">Contactez-nous</a>
        </div>
      </div>
    </section>
  )
}

function NoWebsite() {
  return (
    <section className="photo-band" style={{ backgroundImage: `url(${noWebsite.background})` }} aria-labelledby="nosite-title">
      <div className="container">
        <h2 id="nosite-title" className="h2 h2--xl">{noWebsite.title}</h2>
        <a className="btn btn--green btn--lg" href="/contact/">Contactez-nous</a>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="faq section" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div className="faq__head">
          <h2 id="faq-title" className="h2">{faq.title}</h2>
          <p>{faq.outro}</p>
        </div>
        <div className="faq__list">
          {faq.items.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>
                <span>{item.q}</span>
                <Icon name="plus" size={22} />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Blog() {
  return (
    <section className="blog section section--tint" aria-labelledby="blog-title">
      <div className="container">
        <h2 id="blog-title" className="h2">{blogTitle}</h2>
        <ul className="blog__list">
          {blogPosts.map((p) => (
            <li key={p.href}>
              <a href={p.href}>
                <img src={p.image} alt={p.alt} width={768} height={432} loading="lazy" />
                <h3>{p.title}</h3>
                <span className="link-arrow">Lire l’article <Icon name="arrow" size={18} /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Products />
      <About />
      <Services />
      <Process />
      <NoWebsite />
      <Faq />
      <Blog />
      <AuditBand title={audit.title} text={audit.text} cta={audit.cta} />
    </>
  )
}
