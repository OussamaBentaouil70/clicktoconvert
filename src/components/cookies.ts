// Consent storage shared by the banner and the footer link.
// index.html reads the same key before GTM loads (Google Consent Mode v2).
export const CONSENT_KEY = 'ctc-consent'
const SIX_MONTHS = 1000 * 60 * 60 * 24 * 182

export type Consent = { analytics: boolean; marketing: boolean; date: number; expires: number }

export function readConsent(): Consent | null {
  try {
    const c = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null') as Consent | null
    return c && c.expires > Date.now() ? c : null
  } catch {
    return null
  }
}

type Gtag = (...args: unknown[]) => void

export function saveConsent(analytics: boolean, marketing: boolean) {
  const now = Date.now()
  const c: Consent = { analytics, marketing, date: now, expires: now + SIX_MONTHS }
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(c))
  } catch {
    /* storage blocked: the choice still applies to this visit */
  }
  const gtag = (window as unknown as { gtag?: Gtag }).gtag
  const ads = marketing ? 'granted' : 'denied'
  gtag?.('consent', 'update', {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
  })
  ;(window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: 'consent_update' })
}

export const OPEN_EVENT = 'ctc:cookie-settings'
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}
