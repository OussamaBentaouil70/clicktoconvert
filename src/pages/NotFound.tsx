import Icon from '../components/Icon'

export default function NotFound() {
  return (
    <section className="notfound" aria-labelledby="nf-title">
      <div className="container">
        <p className="notfound__code" aria-hidden="true">404</p>
        <h1 id="nf-title" className="h1">Cette page est introuvable</h1>
        <p>La page que vous cherchez n’existe pas ou a été déplacée.</p>
        <div className="notfound__actions">
          <a className="btn btn--green btn--lg" href="/">
            Retour à l’accueil <Icon name="arrow" size={20} />
          </a>
          <a className="btn btn--ghost btn--lg" href="/contact/">Nous contacter</a>
        </div>
      </div>
    </section>
  )
}
