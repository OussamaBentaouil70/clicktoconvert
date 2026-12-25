import type { ReactNode } from 'react'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ServicesHub from './pages/ServicesHub'
import SeaHub from './pages/SeaHub'
import ServiceDetail from './pages/ServiceDetail'
import Societe from './pages/Societe'
import Contact from './pages/Contact'
import Merci from './pages/Merci'
import PostPage from './pages/PostPage'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import { servicePages } from './content/servicePages'
import { posts } from './content/posts'
import { blogPosts } from './content/site'

export type PageMeta = {
  path: string
  title: string
  description: string
  /** Absolute or root-relative image for Open Graph; defaults to the logo card. */
  image?: string
  noindex?: boolean
}

export type RouteDef = PageMeta & { element: ReactNode }

const BRAND = 'ClicToConvert'

/** First sentences of a text, cut at a word boundary to fit a search snippet. */
function describe(text: string, max = 158) {
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:–—-]$/, '')}…`
}

function firstText(p: (typeof servicePages)[number]) {
  return p.intro[0] ?? p.sections.find((s) => s.paras.length)?.paras[0] ?? p.title
}

const detailRoutes: RouteDef[] = servicePages.map((p) => {
  const hub = p.path.startsWith('/sea/') ? { label: 'SEA', href: '/sea/' } : { label: 'Services', href: '/services/' }
  return {
    path: p.path,
    title: `${p.title} | ${BRAND}`,
    description: describe(firstText(p)),
    element: <ServiceDetail page={p} hub={hub} />,
  }
})

const postRoutes: RouteDef[] = posts.map((p) => ({
  path: p.path,
  title: `${p.title} | ${BRAND}`,
  description: describe(p.blocks.find((b) => b.type === 'p')?.text ?? p.title),
  image: blogPosts.find((b) => b.href === p.path)?.image,
  element: <PostPage post={p} />,
}))

export const routes: RouteDef[] = [
  {
    path: '/',
    title: 'ClicToConvert | Agence de marketing digital au Maroc',
    description:
      'Agence digitale fondée en 2014, certifiée Google Partner : création de site web, référencement naturel (SEO) et campagnes Google Ads au Maroc.',
    element: <Home />,
  },
  {
    path: '/services/',
    title: `Services : création de site web, SEO et Google Ads | ${BRAND}`,
    description: describe(
      'Création de site web sur mesure, stratégie marketing digital, référencement naturel (SEO), Google Ads, Google My Business et applications web au Maroc.',
    ),
    element: <ServicesHub />,
  },
  {
    path: '/sea/',
    title: `SEA : Google Ads, Meta Ads et réseaux sociaux | ${BRAND}`,
    description: describe(
      'Agence SEA au Maroc : campagnes Google Ads, Meta Ads, Facebook, LinkedIn, TikTok, Snapchat et X, audits Analytics et gestion orientée ROI.',
    ),
    element: <SeaHub />,
  },
  {
    path: '/societe/',
    title: `L’agence ClicToConvert : équipe et valeurs | ${BRAND}`,
    description: describe(
      'Agence de marketing digital fondée en 2014, spécialisée depuis 2020 dans le tourisme de luxe et l’hospitalité haut de gamme au Maroc. Découvrez notre équipe.',
    ),
    element: <Societe />,
  },
  {
    path: '/contact/',
    title: `Contact : parlons de votre projet web au Maroc | ${BRAND}`,
    description: 'Appelez le +212 622495886, écrivez à contact@clictoconvert.com ou envoyez-nous un message. Disponible du lundi au vendredi, de 9h à 18h.',
    element: <Contact />,
  },
  {
    path: '/merci/',
    title: `Merci pour votre message | ${BRAND}`,
    description: 'Votre message a bien été reçu par l’équipe ClicToConvert.',
    noindex: true,
    element: <Merci />,
  },
  {
    path: '/politique-de-confidentialite/',
    title: `Politique de confidentialité | ${BRAND}`,
    description: 'Données collectées sur clictoconvert.com, cookies et vos droits selon la loi 09-08 et le RGPD.',
    element: <Privacy />,
  },
  {
    path: '/conditions-generales-d-utilisation/',
    title: `Conditions générales d’utilisation | ${BRAND}`,
    description: 'Mentions légales et conditions d’utilisation du site clictoconvert.com.',
    element: <Terms />,
  },
  ...detailRoutes,
  ...postRoutes,
]

export const notFound: RouteDef = {
  path: '/404',
  title: `Page introuvable | ${BRAND}`,
  description: 'Cette page n’existe pas ou a été déplacée.',
  noindex: true,
  element: <NotFound />,
}

export function findRoute(pathname: string): RouteDef {
  const clean = pathname.endsWith('/') ? pathname : `${pathname}/`
  return routes.find((r) => r.path === clean || r.path === pathname) ?? notFound
}
