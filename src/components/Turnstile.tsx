import { useEffect, useRef } from 'react'

// Cloudflare's always-pass test key until the owner supplies the real one (VITE_TURNSTILE_SITE_KEY).
const TURNSTILE_SITE_KEY: string = import.meta.env.VITE_TURNSTILE_SITE_KEY || '1x00000000000000000000AA'
const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

type TurnstileApi = { render: (el: HTMLElement, opts: Record<string, unknown>) => string; remove: (id: string) => void }
declare global {
  interface Window { turnstile?: TurnstileApi }
}

let loading: Promise<void> | null = null
function loadScript() {
  if (window.turnstile) return Promise.resolve()
  loading ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement('script')
    s.src = SCRIPT
    s.async = true
    s.onload = () => resolve()
    s.onerror = () => { loading = null; reject(new Error('turnstile')) }
    document.head.appendChild(s)
  })
  return loading
}

/** Renders the widget; Turnstile adds the hidden `cf-turnstile-response` field to the form itself. */
export default function Turnstile({ onToken }: { onToken?: (token: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let id: string | undefined
    let cancelled = false
    loadScript()
      .then(() => {
        if (cancelled || !ref.current || !window.turnstile) return
        id = window.turnstile.render(ref.current, {
          sitekey: TURNSTILE_SITE_KEY,
          language: 'fr',
          theme: 'light',
          callback: (t: string) => onToken?.(t),
          'expired-callback': () => onToken?.(''),
        })
      })
      .catch(() => onToken?.(''))
    return () => {
      cancelled = true
      if (id && window.turnstile) window.turnstile.remove(id)
    }
  }, [onToken])

  return <div ref={ref} className="turnstile" />
}
