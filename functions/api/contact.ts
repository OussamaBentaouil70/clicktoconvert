/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * Receives both site forms (the contact page and the form beside each article), then:
 *  1. drops bot submissions caught by the spam trap (they still see /merci/, as with WPForms);
 *  2. checks the required fields;
 *  3. emails the message to the agency through Gmail (Nodemailer over SMTP 465, cloudflare:sockets);
 *  4. sends the visitor a confirmation email (after the response, in waitUntil);
 *  5. answers with a 303 redirect to /merci/, or back to the form with ?envoi=erreur.
 *
 * Secrets (Pages → Settings → Variables and secrets, type Secret):
 *  GMAIL_USER, GMAIL_APP_PASSWORD   the Gmail login (App Password)
 *  FROM_EMAIL                       sender, a verified Gmail "Send mail as" alias (contact@clictoconvert.com)
 *  ADMIN_EMAIL                      inbox that receives the messages (the Gmail itself)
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
  SMTP_HOST?: string
  SMTP_PORT?: string
  // Site texts, from [vars] in wrangler.toml
  SITE_NAME?: string
}

type Context = { request: Request; env: Env; waitUntil: (promise: Promise<unknown>) => void }

const EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/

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

// ── Email templates ─────────────────────────────────────────────────────────────
// Table layout with inline styles: what Gmail, Outlook and Apple Mail all render the same way.
// Colours are the site's own (src/styles/global.css): ink #0b0b0c, green #237a55, tint #f4f1fa.

const CONTACT = {
  phone: '+212 622495886',
  phoneHref: 'tel:+212622495886',
  whatsapp: 'https://wa.me/212712189535',
  email: 'contact@clictoconvert.com',
  hours: 'Disponible lun-ven, 9h-18h',
}

const SOCIALS: [string, string][] = [
  ['Facebook', 'https://web.facebook.com/profile.php?id=61577262080713'],
  ['Instagram', 'https://www.instagram.com/clictoconvert/'],
  ['LinkedIn', 'https://www.linkedin.com/company/clictoconvert/'],
]

const FONT = "font-family:Arial,'Helvetica Neue',Helvetica,sans-serif;"

/** Text the visitor typed, made safe for HTML, keeping their line breaks. */
const multiline = (s: string) => escapeHtml(s).replace(/\r?\n/g, '<br>')

/** A Moroccan number as typed (06…, +212 6…, 00212 6…) → wa.me digits; otherwise null. */
function whatsappDigits(phone: string) {
  let d = phone.replace(/[^\d+]/g, '')
  if (d.startsWith('+')) d = d.slice(1)
  else if (d.startsWith('00')) d = d.slice(2)
  else if (/^0[5-7]\d{8}$/.test(d)) d = '212' + d.slice(1)
  return /^\d{8,15}$/.test(d) ? d : null
}

function button(href: string, label: string, color: string) {
  return `<a href="${escapeHtml(href)}" style="display:inline-block;background:${color};color:#ffffff;${FONT}font-size:14px;font-weight:bold;text-decoration:none;padding:12px 22px;border-radius:999px;margin:0 8px 8px 0;">${label}</a>`
}

/** The shared frame: dark band with the logo, white card, footer with the agency's contacts. */
function layout(o: { origin: string; preheader: string; body: string }) {
  const logo = `${o.origin}/email/logo.png`
  const socials = SOCIALS.map(([l, h]) => `<a href="${h}" style="color:#55555e;text-decoration:underline;">${l}</a>`).join(' &nbsp;·&nbsp; ')
  return `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>ClicToConvert</title></head>
<body style="margin:0;padding:0;background:#f4f1fa;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(o.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1fa;">
<tr><td align="center" style="padding:28px 12px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e4e1ea;">
    <tr><td align="center" style="background:#0b0b0c;padding:26px 24px;">
      <a href="${o.origin}/"><img src="${logo}" width="150" alt="ClicToConvert" style="display:block;width:150px;max-width:150px;height:auto;border:0;"></a>
    </td></tr>
    <tr><td style="height:4px;background:#237a55;font-size:0;line-height:0;">&nbsp;</td></tr>
    <tr><td style="padding:32px 32px 12px;${FONT}color:#1b1b1f;font-size:15px;line-height:1.6;">${o.body}</td></tr>
    <tr><td style="padding:20px 32px 28px;border-top:1px solid #e4e1ea;${FONT}color:#55555e;font-size:13px;line-height:1.7;">
      <strong style="color:#1b1b1f;">ClicToConvert</strong> · Agence de marketing digital au Maroc<br>
      <a href="${CONTACT.phoneHref}" style="color:#55555e;">${CONTACT.phone}</a> &nbsp;·&nbsp;
      <a href="mailto:${CONTACT.email}" style="color:#55555e;">${CONTACT.email}</a> &nbsp;·&nbsp; ${CONTACT.hours}<br>
      ${socials} &nbsp;·&nbsp; <a href="${o.origin}/" style="color:#237a55;">clictoconvert.com</a>
    </td></tr>
  </table>
</td></tr>
</table>
</body></html>`
}

function detailsTable(rows: [string, string, string?][]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e4e1ea;border-radius:10px;border-collapse:separate;overflow:hidden;margin:4px 0 24px;">${rows
    .map(
      ([k, v, html], i) =>
        `<tr><td valign="top" style="${FONT}width:110px;padding:12px 14px;font-size:13px;font-weight:bold;color:#55555e;background:#faf9fc;${i ? 'border-top:1px solid #e4e1ea;' : ''}">${k}</td><td valign="top" style="${FONT}padding:12px 14px;font-size:15px;color:#1b1b1f;${i ? 'border-top:1px solid #e4e1ea;' : ''}">${html ?? multiline(v)}</td></tr>`,
    )
    .join('')}</table>`
}

type Inquiry = { nom: string; email: string; telephone: string; message: string; page: string; formulaire: 'contact' | 'article' }

/** Notification to the agency. */
function adminEmail(q: Inquiry, origin: string, receivedAt: string) {
  const source = q.formulaire === 'article' ? `le formulaire de l’article ${q.page}` : 'la page Contact'
  const pageUrl = origin + q.page
  const wa = q.telephone ? whatsappDigits(q.telephone) : null
  const rows: [string, string, string?][] = [
    ['Nom', q.nom],
    ['Email', q.email, `<a href="mailto:${escapeHtml(q.email)}" style="color:#1f69b2;">${escapeHtml(q.email)}</a>`],
    ['Téléphone', q.telephone || '—', q.telephone ? `<a href="tel:${escapeHtml(q.telephone.replace(/[^\d+]/g, ''))}" style="color:#1f69b2;">${escapeHtml(q.telephone)}</a>` : '—'],
    ...(q.formulaire === 'contact' ? ([['Message', q.message || '—']] as [string, string][]) : []),
    ['Page', q.page, `<a href="${escapeHtml(pageUrl)}" style="color:#1f69b2;">${escapeHtml(q.page)}</a>`],
    ['Reçu le', receivedAt],
  ]
  const buttons =
    button(`mailto:${q.email}?subject=${encodeURIComponent('Re : votre demande ClicToConvert')}`, 'Répondre par e-mail', '#237a55') +
    (wa ? button(`https://wa.me/${wa}`, 'WhatsApp', '#1f69b2') : '') +
    (q.telephone ? button(`tel:${q.telephone.replace(/[^\d+]/g, '')}`, 'Appeler', '#0b0b0c') : '')
  const body = `
    <p style="margin:0 0 6px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#237a55;font-weight:bold;">Nouvelle demande</p>
    <h1 style="margin:0 0 10px;font-size:24px;line-height:1.3;color:#0b0b0c;">${escapeHtml(q.nom)} vous a écrit</h1>
    <p style="margin:0 0 20px;color:#55555e;">Message envoyé depuis ${escapeHtml(source)} sur clictoconvert.com. Répondez directement à cet e-mail pour lui écrire.</p>
    ${detailsTable(rows)}
    <div style="margin:0 0 16px;">${buttons}</div>`
  const text = [
    `Nouvelle demande : ${q.nom} vous a écrit depuis ${source} sur clictoconvert.com.`,
    '',
    ...rows.map(([k, v]) => `${k} : ${v}`),
    '',
    'Répondez directement à cet e-mail pour lui écrire.',
  ].join('\n')
  return { html: layout({ origin, preheader: `${q.nom} : ${q.message || q.email}`.slice(0, 140), body }), text }
}

/** Confirmation to the visitor: the same words as the /merci/ page, plus a copy of their message. */
function clientEmail(q: Inquiry, origin: string) {
  const first = q.nom.split(' ')[0]
  const recap: [string, string][] = [
    ['Nom', q.nom],
    ['Email', q.email],
    ...(q.telephone ? ([['Téléphone', q.telephone]] as [string, string][]) : []),
    ...(q.message ? ([['Message', q.message]] as [string, string][]) : []),
  ]
  const body = `
    <h1 style="margin:0 0 16px;font-size:24px;line-height:1.3;color:#0b0b0c;">Merci ${escapeHtml(first)}, nous avons bien reçu votre message</h1>
    <p style="margin:0 0 14px;">Votre message a bien été reçu par l’équipe ClicToConvert. Nous vous remercions sincèrement d’avoir pris le temps de nous écrire et de l’intérêt que vous portez à nos services.</p>
    <p style="margin:0 0 22px;">Un membre de notre équipe va examiner votre demande et reviendra vers vous dans les plus brefs délais avec une réponse personnalisée.</p>
    <p style="margin:0 0 8px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#237a55;font-weight:bold;">Votre message</p>
    ${detailsTable(recap)}
    <p style="margin:0 0 12px;">Une question urgente ? Écrivez-nous sur WhatsApp ou appelez-nous :</p>
    <div style="margin:0 0 22px;">${button(CONTACT.whatsapp, 'WhatsApp', '#237a55')}${button(CONTACT.phoneHref, 'Appeler', '#0b0b0c')}</div>
    <p style="margin:0 0 20px;">Encore merci pour votre confiance.<br>À très bientôt,<br><strong>L’équipe ClicToConvert</strong></p>`
  const text = [
    `Merci ${first}, nous avons bien reçu votre message.`,
    '',
    'Votre message a bien été reçu par l’équipe ClicToConvert. Un membre de notre équipe va examiner votre demande et reviendra vers vous dans les plus brefs délais avec une réponse personnalisée.',
    '',
    'Votre message :',
    ...recap.map(([k, v]) => `${k} : ${v}`),
    '',
    `Une question urgente ? WhatsApp : ${CONTACT.whatsapp} · Téléphone : ${CONTACT.phone}`,
    '',
    'Encore merci pour votre confiance.',
    'À très bientôt,',
    'L’équipe ClicToConvert',
    origin,
  ].join('\n')
  return {
    html: layout({ origin, preheader: 'Votre message a bien été reçu. Nous revenons vers vous très vite.', body }),
    text,
  }
}

export const onRequestPost = async ({ request, env, waitUntil }: Context): Promise<Response> => {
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

  // 3. Email, through Gmail.
  const user = env.GMAIL_USER?.trim()
  // Google displays app passwords in groups of four; the spaces are not part of the password.
  const pass = env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')
  if (!user || !pass) {
    console.error('contact: GMAIL_USER or GMAIL_APP_PASSWORD is not set; message not sent')
    return backWithError(request, page)
  }

  const inquiry: Inquiry = { nom, email, telephone, message, page, formulaire }
  const origin = new URL(request.url).origin
  const receivedAt = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Africa/Casablanca' }).format(new Date())
  const admin = adminEmail(inquiry, origin, receivedAt)
  const client = clientEmail(inquiry, origin)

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
      html: admin.html,
      text: admin.text,
    })
  } catch (error) {
    console.error('contact: Gmail refused the message', error)
    return backWithError(request, page)
  }

  // 4. Confirmation to the visitor, sent after the response so the redirect is not delayed.
  //    A failure here is only logged: the agency already has the message.
  waitUntil(
    transporter
      .sendMail({
        from: { name: 'ClicToConvert', address: env.FROM_EMAIL?.trim() || user },
        to: { name: nom, address: email },
        replyTo: env.FROM_EMAIL?.trim() || user,
        subject: 'Merci pour votre message · ClicToConvert',
        html: client.html,
        text: client.text,
      })
      .catch((error) => console.error('contact: confirmation email failed', error)),
  )

  // 5. Same thank-you page as the WordPress form.
  return redirect(request, '/merci/')
}
