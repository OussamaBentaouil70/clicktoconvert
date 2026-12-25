# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: React 19 + Vite + TypeScript, static multi-route site (client routing with per-route meta), built to `dist/` for static hosting. Hosting target is Cloudflare Pages (default accepted by the owner); the contact form posts to a small Cloudflare Pages Function that verifies Turnstile and emails the message.

## Users

- Primary: owners and marketing leads of Moroccan luxury tourism and high-end hospitality businesses: DMCs, travel agencies, luxury hotels, riads, concierge services and hospitality brands. They arrive (search, referral, social) evaluating an agency to build their website, run their SEO and Google/Meta ads, and reach an international clientele.
- Secondary: any Moroccan business looking for website creation, SEO, Google Ads or Google Business Profile management (the agency's pre-2020 general audience; the services pages still address it).
- Job: decide whether ClicToConvert is credible enough to contact, then send a message through the contact form, or call / email.

## Product Purpose

ClicToConvert is a digital marketing agency based in Morocco. It builds websites, runs SEO, paid advertising (Google Ads, Meta, TikTok, LinkedIn, Snapchat, X) and Google Business Profile management. Success for the website: qualified contact-form submissions, then calls and emails.

## Positioning

Founded in 2014; certified Google Partner; since 2020 specialised in luxury tourism and high-end hospitality in Morocco, in the context of the country's tourism boom and Vision 2030. An international team (Nordic markets, North America, Latin America) serving brands that sell to a demanding international clientele. Mission line from the site: "transformer vos clics en clients".

## Operating Context

French-language site for a Moroccan market (FR is the working language of the trade). Visitors compare agencies on phone and desktop. Contact is weekday office hours ("Disponible lun-ven, 9h-18h").

## Capabilities and Constraints

- Pages: Home, Services (+6 service pages), Société, SEA hub (+8 ad-platform pages), Contact, blog articles (5 published), thank-you page `/merci/`. New: privacy policy (Moroccan law 09-08 + GDPR), CGU, 404, cookie banner, sitemap.xml.
- Contact form fields (keep): Nom * (required), Email * (required), N° de téléphone, Votre message, submit "Envoyer"; after sending, redirect to `/merci/`. Spam protection: honeypot + Cloudflare Turnstile.
- Analytics: Google Tag Manager `GTM-5NL5HQ76`, kept exactly; loaded only after cookie consent is a decision for the owner (see open decisions).
- Contact details: +212 622495886, contact@clictoconvert.com. Social: Facebook, Instagram, LinkedIn (URLs in source-assets).
- Open decisions: legal company name, RC, ICE and registered address for the legal pages (placeholders until supplied); Turnstile site key and secret; mail delivery provider for the form function; whether GTM waits for consent.

## Brand Commitments

- Name: "ClicToConvert" (owner-approved spelling). Domain clictoconvert.com.
- Logo: white wordmark "Clicto Convert.com" with a chart-and-cursor mark (source-assets/images/ChatGPT_Image_May_26__2025__11_15_05_PM-removebg-preview.png). Keep it. It is AI-generated per its file name; owner decides on replacement.
- Voice: French, professional, "vous", premium hospitality register.

## Evidence on Hand

- Real copy for every page in source-assets/text/ and source-assets/pages/*/page.html.
- Team (Société page): Niss Jonas Carlsson, Mohamed Korchal, Mehdi Mourro, Erica Montarini Caspani, Lara Essayar, Safaa Boubia, Ibtihal Bouaraib, Chelsea (Happy Officer, a dog), with photos in source-assets/images/.
- Facts: founded 2014; certified Google Partner; 10+ years; luxury tourism specialisation since 2020.
- Absent, never fabricate: client names or logos, testimonials, reviews, case studies, figures/results, prices, awards, press.
- Images: several are stock (Pexels/Unsplash/iStock) and five are AI-generated (Gemini, two with a visible "ai" watermark). Owner decides on these.

## Product Principles

1. Credibility before persuasion: show who the agency is (team, specialisation, Google Partner) rather than claim results it has not documented.
2. One clear next step on every page: the contact form, with phone and email beside it.
3. Speak to hospitality buyers in their own world, while keeping the general services reachable.
4. Compliance is part of the product: privacy, consent and accessible markup are shipped, not bolted on.

## Accessibility & Inclusion

WCAG 2.2 AA: alt text on every image, keyboard-reachable navigation and form, visible focus, reduced-motion respected.
