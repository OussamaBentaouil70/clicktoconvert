import { merciPage } from '../content/pages'
import { socials } from '../content/site'
import Icon from '../components/Icon'

export default function Merci() {
  return (
    <section className="notfound merci" aria-labelledby="merci-title">
      <div className="container">
        <span className="merci__check" aria-hidden="true"><Icon name="check" size={40} /></span>
        <h1 id="merci-title" className="h1">{merciPage.title}</h1>
        {merciPage.paras.map((p) => <p key={p}>{p}</p>)}
        <p>{merciPage.signoff.map((l, i) => <span key={l}>{l}{i < merciPage.signoff.length - 1 && <br />}</span>)}</p>
        <div className="notfound__actions">
          <a className="btn btn--green btn--lg" href="/">Retour à l’accueil <Icon name="arrow" size={20} /></a>
        </div>
        <ul className="socials" aria-label="Nos réseaux sociaux">
          {socials.map((x) => (
            <li key={x.label}>
              <a href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.label}>
                <Icon name={x.label.toLowerCase()} size={20} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
