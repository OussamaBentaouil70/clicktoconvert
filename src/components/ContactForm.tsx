import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import Icon from './Icon'
import Turnstile from './Turnstile'

type Variant = 'contact' | 'article'
type Errors = Partial<Record<'nom' | 'email' | 'telephone' | 'captcha', string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\d\s.-]{6,20}$/

/**
 * Posts to the Cloudflare Pages Function at /api/contact, which checks the spam trap and
 * Turnstile, sends the email and answers with a redirect to /merci/ (as WPForms did).
 * Fields mirror the live WPForms forms: #271 on /contact/ and #728 beside each article.
 */
export default function ContactForm({ variant = 'contact', page }: { variant?: Variant; page: string }) {
  const [errors, setErrors] = useState<Errors>({})
  const [token, setToken] = useState('')
  const [serverError, setServerError] = useState(false)
  const [sending, setSending] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const onToken = useCallback((t: string) => setToken(t), [])

  useEffect(() => {
    setServerError(new URLSearchParams(window.location.search).get('envoi') === 'erreur')
  }, [])

  function validate(form: HTMLFormElement): Errors {
    const v = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | null)?.value.trim() ?? ''
    const e: Errors = {}
    if (!v('nom')) e.nom = 'Indiquez votre nom.'
    if (!v('email')) e.email = 'Indiquez votre adresse e-mail.'
    else if (!EMAIL.test(v('email'))) e.email = 'Cette adresse e-mail semble incomplète, par exemple nom@domaine.com.'
    if (v('telephone') && !PHONE.test(v('telephone'))) e.telephone = 'Ce numéro contient des caractères inattendus.'
    if (!token) e.captcha = 'La vérification anti-spam est en cours, réessayez dans un instant.'
    return e
  }

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    const form = ev.currentTarget
    const e = validate(form)
    setErrors(e)
    const first = (['nom', 'email', 'telephone'] as const).find((k) => e[k])
    if (first || e.captcha) {
      ev.preventDefault()
      if (first) (form.elements.namedItem(first) as HTMLElement).focus()
      return
    }
    setSending(true)
  }

  const id = (n: string) => `${variant}-${n}`
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p className="field__error" id={id(`${k}-err`)} role={k === 'captcha' ? 'alert' : undefined}>
        <Icon name="alert" size={16} /> {errors[k]}
      </p>
    ) : null
  const describedBy = (k: keyof Errors) => (errors[k] ? id(`${k}-err`) : undefined)

  return (
    <form ref={formRef} className={`form form--${variant}`} method="post" action="/api/contact" noValidate onSubmit={onSubmit} id="formulaire">
      <input type="hidden" name="formulaire" value={variant} />
      <input type="hidden" name="page" value={page} />

      {serverError && (
        <p className="form__alert" role="alert">
          <Icon name="alert" size={18} /> Votre message n’a pas pu être envoyé. Réessayez ou écrivez-nous à{' '}
          <a href="mailto:contact@clictoconvert.com">contact@clictoconvert.com</a>.
        </p>
      )}

      <div className="field">
        <label htmlFor={id('nom')}>{variant === 'contact' ? 'Nom' : 'Nom complet'} <span aria-hidden="true">*</span></label>
        <input id={id('nom')} name="nom" type="text" autoComplete="name" required aria-invalid={!!errors.nom} aria-describedby={describedBy('nom')} />
        {err('nom')}
      </div>
      <div className="field">
        <label htmlFor={id('email')}>Email <span aria-hidden="true">*</span></label>
        <input id={id('email')} name="email" type="email" autoComplete="email" inputMode="email" required aria-invalid={!!errors.email} aria-describedby={describedBy('email')} />
        {err('email')}
      </div>
      <div className="field">
        <label htmlFor={id('telephone')}>{variant === 'contact' ? 'N° de téléphone' : 'Téléphone'}</label>
        <input id={id('telephone')} name="telephone" type="tel" autoComplete="tel" inputMode="tel" aria-invalid={!!errors.telephone} aria-describedby={describedBy('telephone')} />
        {err('telephone')}
      </div>

      {/* Spam trap, as in WPForms: hidden from people, filled in by bots. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={id('site')}>Email téléphone N°</label>
        <input id={id('site')} name="site_web" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {variant === 'contact' && (
        <div className="field field--full">
          <label htmlFor={id('message')}>Votre message</label>
          <textarea id={id('message')} name="message" rows={6} />
        </div>
      )}

      <div className="field field--full">
        <Turnstile onToken={onToken} />
        {err('captcha')}
      </div>

      <p className="form__note field--full">
        <span aria-hidden="true">*</span> Champs obligatoires. Vos données servent uniquement à vous répondre :{' '}
        <a href="/politique-de-confidentialite/">politique de confidentialité</a>.
      </p>

      <div className="field--full">
        <button className="btn btn--green btn--lg" type="submit" disabled={sending}>
          {sending ? 'Envoi…' : 'Envoyer'} <Icon name="arrow" size={20} />
        </button>
      </div>
    </form>
  )
}
