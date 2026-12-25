/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * Receives both site forms (the contact page and the form beside each article), then:
 *  1. drops bot submissions caught by the spam trap (they still see /merci/, as with WPForms);
 *  2. checks the required fields;
 *  3. verifies the Cloudflare Turnstile token;
 *  4. emails the message to the agency through Resend;
 *  5. answers with a 303 redirect to /merci/, or back to the form with ?envoi=erreur.
 *
 * Environment variables (Pages → Settings → Variables and secrets):
 *  TURNSTILE_SECRET_KEY  secret key paired with VITE_TURNSTILE_SITE_KEY
 *  RESEND_API_KEY        Resend API key
 *  MAIL_TO               recipient, defaults to contact@clictoconvert.com
 *  MAIL_FROM             verified sender, e.g. "Site ClicToConvert <site@clictoconvert.com>"
 */

interface Env {
  TURNSTILE_SECRET_KEY?: string
  RESEND_API_KEY?: string
  MAIL_TO?: string
  MAIL_FROM?: string
}

type Context = { request: Request; env: Env }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// Cloudflare's documented always-pass secret, used only when no secret is configured (local preview).
const TEST_SECRET = '1x0000000000000000000000000000000AA'

function redirect(request: Request, path: string) {
  return new Response(null, { status: 303, headers: { Location: new URL(path, request.url).toString() } })
}

function backWithError(request: Request, page: string) {
  const safe = page.startsWith('/') && !page.startsWith('//') ? page : '/contact/'
  return redirect(request, `${safe}?envoi=erreur#formulaire`)
}

const field = (form: FormData, name: string, max = 5000) => String(form.get(name) ?? '').trim().slice(0, max)

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)

async function verifyTurnstile(token: string, secret: string, ip: string | null) {
  const body = new FormData()
  body.append('secret', secret)
  body.append('response', token)
  if (ip) body.append('remoteip', ip)
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body })
  const data = (await res.json()) as { success?: boolean }
  return data.success === true
}

export const onRequestPost = async ({ request, env }: Context): Promise<Response> => {
  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return backWithError(request, '/contact/')
  }

  const page = field(form, 'page', 300) || '/contact/'

  // 1. Spam trap: humans never see this field.
  if (field(form, 'site_web')) return redirect(request, '/merci/')

  // 2. Same rules as the browser-side validation.
  const nom = field(form, 'nom', 200)
  const email = field(form, 'email', 254)
  const telephone = field(form, 'telephone', 40)
  const message = field(form, 'message')
  const formulaire = field(form, 'formulaire', 20) === 'article' ? 'article' : 'contact'
  if (!nom || !EMAIL.test(email)) return backWithError(request, page)

  // 3. Turnstile.
  const token = field(form, 'cf-turnstile-response', 2048)
  const ok = token && (await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY || TEST_SECRET, request.headers.get('CF-Connecting-IP')).catch(() => false))
  if (!ok) return backWithError(request, page)

  // 4. Email.
  if (!env.RESEND_API_KEY || !env.MAIL_FROM) {
    console.error('contact: RESEND_API_KEY or MAIL_FROM is not set; message not sent')
    return backWithError(request, page)
  }
  const source = formulaire === 'article' ? `l’article ${page}` : 'la page Contact'
  const rows: [string, string][] = [
    ['Nom', nom],
    ['Email', email],
    ['Téléphone', telephone || '—'],
    ...(formulaire === 'contact' ? ([['Message', message || '—']] as [string, string][]) : []),
    ['Page', page],
  ]
  const html = `<p>Nouveau message envoyé depuis ${escapeHtml(source)} sur clictoconvert.com.</p><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><th align="left" valign="top">${k}</th><td>${escapeHtml(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')}</table>`
  const text = rows.map(([k, v]) => `${k} : ${v}`).join('\n')

  const sent = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.MAIL_FROM,
      to: [env.MAIL_TO || 'contact@clictoconvert.com'],
      reply_to: email,
      subject: `Nouveau message de ${nom} (${formulaire === 'article' ? 'blog' : 'contact'})`,
      html,
      text,
    }),
  }).catch(() => null)

  if (!sent || !sent.ok) {
    console.error('contact: Resend refused the message', sent?.status)
    return backWithError(request, page)
  }

  // 5. Same thank-you page as the WordPress form.
  return redirect(request, '/merci/')
}
