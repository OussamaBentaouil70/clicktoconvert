# clictoconvert.com

The ClicToConvert site rebuilt in React + Vite + TypeScript and prerendered to static HTML. It replaces the WordPress site and keeps its content, design and Google Tag Manager container (`GTM-5NL5HQ76`).

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on http://localhost:5173 |
| `npm run typecheck` | Type-checks the site and the form function |
| `npm run build` | Builds `dist/`: one HTML file per page, `404.html`, `sitemap.xml`, `robots.txt` |
| `npm run preview` | Serves `dist/` locally |
| `npm run images` | Converts the originals in `source-assets/images` to WebP in `public/images` |

## Where things are

- `src/content/`: all page text, copied word for word from the live site. `servicePages.ts` and `posts.ts` were generated from `source-assets/pages`.
- `src/routes.tsx`: every page with its title and meta description.
- `src/pages/`, `src/components/`, `src/styles/global.css`: templates and styles.
- `functions/api/contact.ts`: the Cloudflare Pages Function that receives both forms.
- `source-assets/`: the original pages, texts and images taken from the WordPress site (kept unchanged).

## Hosting on Cloudflare Pages

- Pages project `clictoconvert`, production branch `main`, build command `npm run build`, output folder `dist`. Every push to `main` deploys.
- `clictoconvert.com` is canonical; `www.clictoconvert.com` redirects to it (Cloudflare Redirect Rule).
- Build variable: `VITE_TURNSTILE_SITE_KEY` (the public Turnstile site key). Without it the site uses Cloudflare's test key, which accepts everyone.
- Function secrets (type Secret): `GMAIL_USER`, `GMAIL_APP_PASSWORD` (Google App Password), `FROM_EMAIL` (`contact@clictoconvert.com`, a verified Gmail "Send mail as" alias), `ADMIN_EMAIL` (the inbox that receives the messages), `TURNSTILE_SECRET_KEY`.
- Mail to `contact@clictoconvert.com` is forwarded to that Gmail by Cloudflare Email Routing.
- For local tests of the function, copy `.dev.vars.example` to `.dev.vars`, then `npm run build && npx wrangler pages dev dist`.

## How the form works

The browser posts to `/api/contact` (only from the site's own pages, otherwise 403). The function then:

1. Ignores messages that filled the hidden spam-trap field.
2. Checks the name and email.
3. Verifies Turnstile.
4. Sends the email through Gmail (Nodemailer, SMTP 465), with reply-to set to the visitor.
5. Redirects to `/merci/`. On a failure it redirects back to the form with `?envoi=erreur`, and the form shows a message.

Live logs: Pages project → Deployments → latest → Functions → Begin log stream.

## Before going live

Fill in every yellow `[À compléter]` marker on `/politique-de-confidentialite/` and `/conditions-generales-d-utilisation/`. These include the legal name, RC, ICE, address and CNDP receipt.
