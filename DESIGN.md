---
name: ClicToConvert
description: French-language site for a Moroccan digital marketing agency specialised in luxury tourism and hospitality.
colors:
  ink: "#0b0b0c"
  ink-2: "#161619"
  ink-line: "rgb(255 255 255 / 0.14)"
  on-ink: "#f5f5f4"
  on-ink-muted: "rgb(245 245 244 / 0.74)"
  paper: "#ffffff"
  tint: "#f4f1fa"
  text: "#1b1b1f"
  muted: "#55555e"
  line: "#e4e1ea"
  green: "#237a55"
  green-hover: "#1b6646"
  green-bright: "#4cc08b"
  blue: "#1f69b2"
  blue-deep: "#18548f"
  error: "#b42318"
  error-bg: "#fef3f2"
typography:
  display:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 1.5rem + 3.6vw, 4.75rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  page-title:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 1.4rem + 2.8vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.2rem + 1.9vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  headline-xl:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.2rem + 3vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  statement:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1rem + 2vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "0.9688rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.005em"
rounded:
  pill: "999px"
  radius: "18px"
  radius-sm: "10px"
  band: "24px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 2.5rem)"
  section: "clamp(4.5rem, 3rem + 5vw, 8rem)"
  container: "1240px"
  header-h: "84px"
components:
  button-green:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 1.6rem"
    height: "48px"
    typography: "{typography.label}"
  button-green-hover:
    backgroundColor: "{colors.green-hover}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "48px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-white:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.blue-deep}"
    rounded: "{rounded.pill}"
    height: "48px"
  button-white-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  site-header:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    height: "{spacing.header-h}"
  audit-band:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.band}"
    padding: "clamp(2rem, 5vw, 4rem)"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.text}"
    rounded: "{rounded.radius-sm}"
    padding: "0.8rem 1rem"
    height: "52px"
  cookie-banner:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.text}"
    rounded: "{rounded.radius}"
    padding: "1.5rem"
---

# Design System: ClicToConvert

## Overview

**Creative North Star: "The Black Room, Green Light"**

This is a refinement of the live clictoconvert.com identity, not a new world. Every page opens in a black band (sticky black header, black hero) laid over black-and-white photography, and the only colour that acts is green: pill buttons, arrows, ticks, the active nav item. White paper sections carry the reading; a single blue band carries the free-audit offer. Poppins, self-hosted at 400 to 700, sets everything.

The tone is a premium hospitality register in French, "vous" throughout. Credibility comes from who the agency is (team, 2014, Google Partner, luxury tourism since 2020), shown plainly; the design never manufactures proof.

**Key Characteristics:**
- Black header and hero over grayscale photography, with a dark left-to-right gradient scrim.
- Green as the only action colour; blue only for the audit band.
- Pill buttons (999px), 18px radius on images and panels, 10px on inputs, cards and thumbnails.
- Thin hairline dividers (`--line` on paper, `--ink-line` on ink) instead of boxes and cards.
- One authored motion moment per page type: the home hero crossfade, and the scribble under "ça marche".

## Colors

Near-black and white do the structural work; two greens are the action layer, one for paper and one for ink.

### Primary
- **Action Green** (#237a55): fills green buttons (white text 5.27:1), link-arrows, form focus ring, required asterisks, prose links and list markers on paper (5.27:1 on paper, 4.72:1 on tint). Hover goes to **Deep Green** (#1b6646, white text 6.92:1).
- **Signal Green** (#4cc08b): green on ink only. Active nav item, icons in dark circles, hero progress bars, fact dots, scribble stroke, statement commitment headings (8.64:1 on ink). Also `::selection` with ink text, and the focus outline on black surfaces.

### Secondary
- **Audit Blue** (#1f69b2): the audit band background only (white 5.64:1; body copy at 86% white 4.63:1). **Deep Blue** (#18548f) is the text colour of the white button that sits on it (7.77:1).

### Neutral
- **Ink** (#0b0b0c): header, hero, products band, contact strip, statement band, 404, footer, mobile nav. **Ink 2** (#161619) for the desktop submenu panel.
- **On Ink** (#f5f5f4, 18.03:1) for headings on dark; **On Ink Muted** (74% alpha, 9.92:1) for leads, nav links and footer text.
- **Paper** (#ffffff) and **Tint** (#f4f1fa) for content sections (`.section--tint`) and the article sidebar form.
- **Text** (#1b1b1f, 17.17:1), **Muted** (#55555e, 7.38:1 on paper) for supporting paragraphs, prose body #3a3a42 (11.27:1).
- **Line** (#e4e1ea) hairlines between list rows on paper.
- **Error** (#b42318, 6.57:1 on paper, 6.05:1 on #fef3f2 alert fill).
- **To-complete marker**: #6b4e00 on #fff1b8 (6.82:1), legal placeholders only.

### Named Rules
**The One Action Colour Rule.** Anything clickable that is not plain text is green (or white on the blue band, ghost on dark photography). No other hue is ever an action.

**The Green Split Rule.** #237a55 on paper, #4cc08b on ink. Never set #4cc08b text on white (2.28:1).

**The Blue Band Rule.** Blue appears only as the audit band. It is an offer, not a theme colour.

## Typography

**Font:** Poppins (self-hosted via @fontsource, latin subsets 400, 500, 600, 700), fallback `system-ui, sans-serif`. One family; hierarchy comes from size, weight and negative tracking.

### Hierarchy
- **Display** (600, clamp 2.4 to 4.75rem, 1.04, -0.035em, `text-wrap: balance`, max 18ch): home hero title and `.h1`.
- **Page title** (600, clamp 2.1 to 3.75rem, 1.08, -0.03em, max 22ch): inner page heroes.
- **Headline** (600, clamp 1.75 to 2.75rem, 1.15, -0.025em): `.h2` section titles. **Headline XL** (clamp 2 to 3.5rem, 1.1) for photo bands and the process banner.
- **Statement** (500, clamp 1.5 to 2.5rem, 1.25, -0.025em, 30 to 34ch): mission line, statement quote; team closing line is a smaller sibling (clamp 1.375 to 2rem).
- **Title** (600, clamp 1.25 to 1.625rem, 1.3, -0.015em): `.h3`, detail row headings. Fixed list titles: 1.25rem (service rows), 1.1875rem (pairs, prose h3), 1.125rem (cards, team, FAQ).
- **Body** (400, 1.0625rem, 1.7). Leads 1.0625 to 1.25rem in on-ink-muted. Measures: 60 to 70ch for prose, 62 to 64ch for section copy.
- **Label** (600, 0.9688rem, 1, +0.005em): buttons; small 0.9063rem, large 1.0313rem. Nav 0.9688rem/500. Meta and crumbs 0.875rem.
- **404 code** (700, clamp 6 to 14rem, 0.85, -0.06em) in Signal Green: the only 700 use.

## Layout

- **Container:** `min(100% - 2 * gutter, 1240px)`; header bar widens to 1400px. Gutter `clamp(1.25rem, 4vw, 2.5rem)`.
- **Section rhythm:** `.section` vertical padding `clamp(4.5rem, 3rem + 5vw, 8rem)`. Dark strips (products, contact strip) use a tighter `clamp(3.5rem, 7vw, 5.5rem)`; photo bands a taller `clamp(6rem, 14vw, 10-11rem)`. Section head margin below `clamp(2.5rem, 5vw, 4rem)`; split-grid gaps `clamp(2.5rem, 6vw, 6rem)`.
- **Alternation:** paper and tint sections are punctuated by full-bleed ink bands (products, statement, contact strip) and photo bands. Every page ends with the contact strip, then the footer.
- **Split grids:** about (1 : 1.05), FAQ (0.85 : 1.15, sticky head), contact (0.8 : 1.2, sticky details), post (fluid + 360px sticky aside), legal (260px sticky TOC + fluid). Sticky offsets are `header-h + 2rem`.
- **Breakpoints (max-width):** 1279 (hide header phone), 1099 (burger replaces nav), 1000 (post and team collapse, SEA grid 2 up), 960 (footer 2 col, pairs 2 col), 900 (services rows, FAQ, contact, legal stack), 860 (about, process, values, split hero stack; hero media hidden), 760 (hero actions full-width, detail rows stack, audit stacks, products 1 col, team 2 up), 560 (forms 1 col, full-width buttons, footer 1 col, compact cookie banner), 520 (header 72px, header CTA hidden), 480 (SEA grid 1 up).
- `scroll-padding-top: header-h + 1rem` for anchors.

## Elevation & Depth

Flat by default; depth comes from black bands and photographic scrims, not shadows. Shadows exist only on floating UI.

**Shadow Vocabulary:**
- `--shadow` `0 18px 40px -18px rgb(11 11 12 / 0.35)`: contact bubble icon, label and menu pills.
- `0 24px 48px -20px rgb(0 0 0 / 0.7)`: desktop submenu panel on ink.
- `0 30px 60px -20px rgb(11 11 12 / 0.45), 0 0 0 1px #e4e1ea`: cookie banner.
- Scrims: hero `linear-gradient(90deg, ink 0.9 to 0.25)` plus a bottom 0.85 fade; page hero `0.93 to 0.55`; photo and process bands flat ink at 0.62 to 0.66.

**The Floating-Only Shadow Rule.** A shadow means the element floats above the page (bubble, banner, submenu). Content blocks never get one.

## Shapes

- **Pills (999px):** every button, nav links' hover fill, skip link, bubble pills, burger.
- **18px (`--radius`):** about, values, detail and page-hero images, post image, post sidebar form, cookie banner.
- **10px (`--radius-sm`):** inputs, alerts, blog and SEA thumbnails, team portraits; submenu items 10px inside a 16px panel.
- **24px:** the audit band only, with its quarter-circle highlight (`radial-gradient` white 14% at top right).
- **Circles:** service icons (56px) and contact icons (52px) in ink with Signal Green glyphs; tick bullets (green disc, white check); social buttons (44px, hairline ring); merci check (76px).
- Dividers are 1px hairlines; there are no bordered cards.

## Components

**Header + mobile nav.** Sticky ink bar, 84px (72px under 520px), logo 54px (44px). Nav links 500 weight in on-ink-muted, pill hover fill at 7% white, current page in Signal Green. Dropdown submenu: ink-2 panel, 16px radius, fades and lifts 6px; opens on hover and `:focus-within`, chevron rotates 180deg. Actions: phone (hidden under 1280px) and a small green button (hidden under 520px). Under 1100px a 48px round burger opens a full-screen ink panel below the header (`html.menu-open` locks scroll): 1.375rem rows with hairlines, accordion toggles with `aria-expanded`, 44px sub-links, contact block at the bottom.

**Page hero.** Ink band over a grayscale (`grayscale(1) contrast(1.05)`) background photo with `alt=""`, left-heavy scrim, breadcrumbs (44px tall targets, "/" separators, current page truncated at 40ch), page title, lead, optional green CTA. `--split` adds a square 18px-radius image on the right (hidden under 860px).

**Buttons.** Pill, 2px border, 48px tall (sm 42, lg 58), label weight 600, optional trailing arrow that nudges 3px right on hover; `:active` sinks 1px. Variants: **green** (main CTA), **ghost** (white 55% border on dark photography), **outline** (ink border on paper, fills ink on hover), **white** (on the audit band, hover to ink). Disabled in forms: 70% opacity, `cursor: progress`.

**Link-arrow.** Inline green 600 text with an arrow that slides 4px on hover of the link or its parent; Signal Green variant on ink. Service rows use the same pattern as "En savoir plus".

**Service list rows.** Hairline-separated rows; grid `56px icon | title | description | more`, 1.75rem vertical padding, 12px-radius hover wash. Under 900px the icon holds column 1 and the rest stack in column 2.

**Detail rows.** Service and SEA detail pages: a large intro paragraph, then alternating `5fr image | 7fr body` rows (`--flip` swaps sides; `--text` is text-only, 52rem max). Images square, 18px radius, tint fallback; 16:10 when stacked under 760px. Body may end in a tick list.

**SEA cards.** 4-up grid (2 under 1000px, 1 under 480px) of square 10px-radius images with a 1.125rem title; hover scales the image 1.02 and turns the title green. No card box.

**Pairs list.** `dl` grid of term/description pairs (3 or 4 columns, 2 under 960px, 1 under 560px) with hairline top and bottom borders; terms 1.1875rem/600, descriptions muted.

**Team grid.** 4-up (3, then 2) portraits at 4:5, grayscale, focal point 50% 25%, 10px radius; name 1.125rem/600, role 0.9688rem muted. Closing line in statement type below.

**Statement band.** Ink section with a statement-size quote (500 weight, 30ch), a muted paragraph, and a commitment block behind a hairline with a Signal Green heading.

**Audit band.** Blue 24px-radius panel inside the section container, heading and copy left, white button right; stacks with a full-width button under 760px.

**Contact strip.** Ink strip before the footer on every page: headline (24ch), green button, phone and email links with Signal Green icons.

**Forms.** Two-column grid (one column under 560px or in the article sidebar). Labels 0.9375rem/600 above inputs, required "*" in green with an `aria-hidden` mark and a "Champs obligatoires" note. Inputs 52px, 1.5px #85808f border (3.9:1 on white), 10px radius; hover border #8f8a99; focus swaps the outline for a green border plus 3px green ring. Errors: `aria-invalid`, red border, message below with an icon linked via `aria-describedby`; a form-level alert (red on #fef3f2, `role="alert"`). Honeypot field hidden off-screen. Cloudflare Turnstile sits above the submit in a 65px min-height slot so layout does not jump; its error uses `role="alert"`. Submit "Envoyer" redirects to `/merci/`.

**Cookie banner.** Fixed bottom-right white panel (34rem, 18px radius, floating shadow), pops in. Title, short text with a green policy link, native checkboxes with green `accent-color` and a bold label line, three equal buttons (44px). Under 560px it docks edge to edge with tighter type and scrolls if needed. While open, the contact bubble is hidden.

**Contact bubble.** Fixed bottom-right: white label pill plus a 58px green circle (52px, label hidden, safe-area aware on mobile). Opens a short stack of white pills (phone, email) that pop in with a 50ms stagger and invert to ink on hover.

**Footer.** Ink, on-ink-muted text at 0.9375rem; four columns (brand, two link lists, contact) collapsing to 2 then 1. Every link is a 44px-tall target; headings 1rem/600 white; social circles fill green on hover. Legal row behind a hairline with extra bottom padding so the bubble never covers it; the cookie-settings control is a `.linklike` button.

**Legal page.** 260px sticky numbered TOC (stacks under 900px) beside prose (70ch, green disc markers, green links, sections with header-aware `scroll-margin-top`). Missing company facts render as `<mark class="todo">[À compléter : …]</mark>` in dark amber on pale yellow, so placeholders are impossible to miss and never filled with invented data.

**Signature motion (the only authored motion).**
- **Hero crossfade + progress.** Four grayscale photos crossfade (opacity 1.4s ease-out) with a slow push (scale 1.02 to 1.09 over 7s linear) every 6.5s. A row of four slide buttons below shows 3px progress bars that fill in Signal Green over the slide duration; a 40px round pause/play button has a French visually-hidden label. Slide titles hide under 760px.
- **Scribble draw.** In the process banner, a hand-drawn Signal Green loop draws around "ça marche" (stroke-dashoffset over 1.6s, 0.2s delay) once, when the heading is 60% in view.
- Everything else is state feedback only: 0.2s colour transitions, arrow nudges, 1.02 image zoom on card hover, submenu fade, bubble and banner pop. Easing is `--ease-out` `cubic-bezier(0.16, 1, 0.3, 1)`.

**Reduced motion.** Under `prefers-reduced-motion: reduce` all animations and transitions collapse to 0.01ms, the active hero photo is not scaled, the slideshow does not auto-advance, progress bars do not animate and the pause button is not rendered; slides stay reachable by their buttons.

## Do's and Don'ts

### Do:
- **Do** open every page in ink with grayscale photography and a dark scrim; photos get `filter: grayscale(1)` wherever they sit on the page.
- **Do** use #237a55 for green on paper and #4cc08b for green on ink.
- **Do** make every interactive target at least 44px tall (buttons 48px, inputs 52px, crumbs, footer links, socials, mobile sub-links, slide buttons).
- **Do** keep a visible focus indicator on every control: the global outline is 3px #237a55 with a 3px offset on paper and tint (5.27:1), 3px #4cc08b on black surfaces (8.64:1) and white on the blue audit band; inputs use a 3px #237a55 ring.
- **Do** give content images real French alt text; give decorative images `alt=""`: hero slides, page-hero backgrounds, service and SEA detail illustrations, SEA card images (the title beside them names the link).
- **Do** use the copy from source-assets verbatim; mark any missing legal fact with the `[À compléter : …]` marker.
- **Do** end each page with the contact strip: one next step, phone and email beside it.

### Don't:
- **Don't** invent claims: no client names or logos, testimonials, reviews, case studies, figures, prices, awards or press.
- **Don't** add a second accent hue or use blue outside the audit band.
- **Don't** wrap content in bordered or shadowed cards; use hairlines and whitespace.
- **Don't** add more motion moments than the hero crossfade and the scribble, and never ship motion that ignores reduced motion.
- **Don't** use square or small-radius buttons; buttons are pills.
- **Don't** set #4cc08b text on white or tint.
- **Don't** replace Poppins or load it from a third-party CDN.
