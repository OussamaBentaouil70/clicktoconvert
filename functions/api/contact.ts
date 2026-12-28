/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * Receives both site forms (the contact page and the form beside each article), then:
 *  1. drops bot submissions caught by the spam trap (they still see /merci/, as with WPForms);
 *  2. checks the required fields;
 *  3. verifies the Cloudflare Turnstile token;
 *  4. emails the message to the agency through Gmail (Nodemailer over SMTP 465, cloudflare:sockets);
 *  5. answers with a 303 redirect to /merci/, or back to the form with ?envoi=erreur.
 *
 * Secrets (Pages → Settings → Variables and secrets, type Secret):
 *  GMAIL_USER, GMAIL_APP_PASSWORD   the Gmail login (App Password)
 *  FROM_EMAIL                       sender, a verified Gmail "Send mail as" alias (contact@clictoconvert.com)
 *  ADMIN_EMAIL                      inbox that receives the messages (the Gmail itself)
 *  TURNSTILE_SECRET_KEY             secret key paired with VITE_TURNSTILE_SITE_KEY
 * Locally: .dev.vars (see .dev.vars.example).
 */
import { connect } from 'cloudflare:sockets'
import { Buffer } from 'node:buffer'
import { Duplex } from 'node:stream'
import nodemailer from 'nodemailer'

/**
 * A TLS connection opened with Cloudflare's own socket API, presented as the Node stream
 * Nodemailer expects (write, data/end/close/error events, setTimeout).
 */
class CloudflareSocketStream extends Duplex {
  readonly opened: Promise<unknown>;
  private readonly socket: ReturnType<typeof connect>;
  private readonly writer: WritableStreamDefaultWriter<Uint8Array>;
  private idleTimer: ReturnType<typeof setTimeout> | undefined;
  private idleMs = 0;
  private reading = false;

  constructor(hostname: string, port: number) {
    super();
    this.socket = connect({ hostname, port }, { secureTransport: 'on', allowHalfOpen: false });
    this.writer = this.socket.writable.getWriter();
    this.opened = this.socket.opened;
    // Keep a failed connection from surfacing as an unhandled rejection; callers handle it.
    this.opened.catch(() => {});
  }

  setTimeout(ms: number) {
    this.idleMs = ms;
    this.resetIdle();
    return this;
  }

  private resetIdle() {
    clearTimeout(this.idleTimer);
    if (this.idleMs > 0 && !this.destroyed) {
      this.idleTimer = setTimeout(() => this.emit('timeout'), this.idleMs);
    }
  }

  _read() {
    if (this.reading) return;
    this.reading = true;
    const reader = this.socket.readable.getReader();
    const pump = async () => {
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          this.resetIdle();
          this.push(Buffer.from(value));
        }
        this.push(null);
      } catch (error) {
        this.destroy(error as Error);
      }
    };
    void pump();
  }

  _write(chunk: Buffer, _encoding: BufferEncoding, callback: (error?: Error | null) => void) {
    this.resetIdle();
    this.writer.write(new Uint8Array(chunk)).then(() => callback(), callback);
  }

  _final(callback: (error?: Error | null) => void) {
    this.writer.close().then(() => callback(), callback);
  }

  _destroy(error: Error | null, callback: (error?: Error | null) => void) {
    clearTimeout(this.idleTimer);
    this.socket.close().catch(() => {});
    callback(error);
  }
}

interface Env {
  /** Gmail address that sends the emails */
  GMAIL_USER?: string
  /** Google App Password (not the normal Gmail password) */
  GMAIL_APP_PASSWORD?: string
  /** Sender address. Must be a verified "Send mail as" address in that Gmail account. */
  FROM_EMAIL?: string
  /** Inbox that receives the messages. Defaults to GMAIL_USER. */
  ADMIN_EMAIL?: string
  /** Secret key paired with VITE_TURNSTILE_SITE_KEY */
  TURNSTILE_SECRET_KEY?: string
  SMTP_HOST?: string
  SMTP_PORT?: string
  // Site texts, from [vars] in wrangler.toml
  SITE_NAME?: string
}

type Context = { request: Request; env: Env; waitUntil: (promise: Promise<unknown>) => void }

const EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/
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
  // Only accept submissions made from this site's own pages.
  if (request.headers.get('Origin') !== new URL(request.url).origin) {
    return new Response('Forbidden', { status: 403 })
  }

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
  const nom = field(form, 'nom', 200).replace(/\s+/g, ' ')
  const email = field(form, 'email', 254)
  const telephone = field(form, 'telephone', 40)
  const message = field(form, 'message')
  const formulaire = field(form, 'formulaire', 20) === 'article' ? 'article' : 'contact'
  if (!nom || !EMAIL.test(email)) return backWithError(request, page)

  // 3. Turnstile.
  const token = field(form, 'cf-turnstile-response', 2048)
  const ok =
    token &&
    (await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY || TEST_SECRET, request.headers.get('CF-Connecting-IP')).catch(
      () => false,
    ))
  if (!ok) return backWithError(request, page)

  // 4. Email, through Gmail.
  const user = env.GMAIL_USER?.trim()
  // Google displays app passwords in groups of four; the spaces are not part of the password.
  const pass = env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')
  if (!user || !pass) {
    console.error('contact: GMAIL_USER or GMAIL_APP_PASSWORD is not set; message not sent')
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
  const text = [`Nouveau message envoyé depuis ${source} sur clictoconvert.com.`, '', ...rows.map(([k, v]) => `${k} : ${v}`)].join('\n')

  // Implicit TLS only (port 465): the connection is encrypted from the start by Cloudflare.
  const host = env.SMTP_HOST || 'smtp.gmail.com'
  const port = Number(env.SMTP_PORT || 465)
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
    // Nodemailer's own networking does not work on Cloudflare (its DNS lookup drops every
    // address, and node:tls never connects), so it gets a socket from Cloudflare's own API.
    getSocket: (_options: unknown, callback: (err: Error | null, socketOptions?: object) => void) => {
      let socket: CloudflareSocketStream
      try {
        socket = new CloudflareSocketStream(host, port)
      } catch (error) {
        callback(error as Error)
        return
      }
      socket.opened.then(
        () => callback(null, { connection: socket, secured: true }),
        (error: Error) => {
          socket.destroy()
          callback(error)
        },
      )
    },
  })

  try {
    await transporter.sendMail({
      from: { name: env.SITE_NAME || 'Site ClicToConvert', address: env.FROM_EMAIL?.trim() || user },
      to: env.ADMIN_EMAIL?.trim() || user,
      replyTo: { name: nom, address: email },
      subject: `Nouveau message de ${nom} (${formulaire === 'article' ? 'blog' : 'contact'})`,
      html,
      text,
    })
  } catch (error) {
    console.error('contact: Gmail refused the message', error)
    return backWithError(request, page)
  }

  // 5. Same thank-you page as the WordPress form.
  return redirect(request, '/merci/')
}
