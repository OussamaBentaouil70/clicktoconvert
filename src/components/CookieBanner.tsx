import { useEffect, useRef, useState } from 'react'
import { OPEN_EVENT, readConsent, saveConsent } from './cookies'

export default function CookieBanner() {
  const [open, setOpen] = useState(false)
  const [details, setDetails] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = readConsent()
    if (!saved) setOpen(true)
    const reopen = () => {
      const c = readConsent()
      setAnalytics(!!c?.analytics)
      setMarketing(!!c?.marketing)
      setDetails(true)
      setOpen(true)
    }
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('cookies-open', open)
    if (open && details) ref.current?.querySelector<HTMLElement>('input')?.focus()
  }, [open, details])

  if (!open) return null

  const choose = (a: boolean, m: boolean) => {
    saveConsent(a, m)
    setOpen(false)
  }

  return (
    <div ref={ref} className="cookie-banner" role="region" aria-label="Gestion des cookies">
      <div className="cookie-banner__text">
        <h2>Vos cookies, votre choix</h2>
        <p>
          Nous utilisons des cookies pour mesurer l’audience du site et, avec votre accord, pour la publicité.
          Les cookies nécessaires au fonctionnement et à la sécurité restent actifs.{' '}
          <a href="/politique-de-confidentialite/#cookies">En savoir plus</a>
        </p>
      </div>

      {details && (
        <fieldset className="cookie-banner__choices">
          <legend className="visually-hidden">Catégories de cookies</legend>
          <label className="switch">
            <input type="checkbox" checked disabled />
            <span><strong>Nécessaires</strong> Fonctionnement du site, sécurité du formulaire. Toujours actifs.</span>
          </label>
          <label className="switch">
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
            <span><strong>Mesure d’audience</strong> Statistiques de visite (Google Analytics via Google Tag Manager).</span>
          </label>
          <label className="switch">
            <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
            <span><strong>Publicité</strong> Mesure et personnalisation des campagnes (Google Ads, Meta).</span>
          </label>
        </fieldset>
      )}

      <div className="cookie-banner__actions">
        <button type="button" className="btn btn--outline" onClick={() => choose(false, false)}>Tout refuser</button>
        {details ? (
          <button type="button" className="btn btn--outline" onClick={() => choose(analytics, marketing)}>Enregistrer mes choix</button>
        ) : (
          <button type="button" className="btn btn--outline" onClick={() => setDetails(true)}>Personnaliser</button>
        )}
        <button type="button" className="btn btn--green" onClick={() => choose(true, true)}>Tout accepter</button>
      </div>
    </div>
  )
}
