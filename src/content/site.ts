// Shared site facts. Every string here comes from the live WordPress site
// (source-assets/pages); do not add claims that are not on it.

export const SITE_URL = 'https://clictoconvert.com'
export const BRAND = 'ClicToConvert'

export const contact = {
  phone: '+212 622495886',
  phoneHref: 'tel:+212622495886',
  email: 'contact@clictoconvert.com',
  hours: 'Disponible lun-ven, 9h-18h',
  // Floating contact button (Chaty widget on the live site).
  bubblePhone: '+212 699728058',
  bubblePhoneHref: 'tel:+212699728058',
  whatsappHref: 'https://wa.me/212712189535',
}

export const socials = [
  { label: 'Facebook', href: 'https://web.facebook.com/profile.php?id=61577262080713' },
  { label: 'Instagram', href: 'https://www.instagram.com/clictoconvert/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/clictoconvert/about/?viewAsMember=true' },
] as const

export type NavItem = { label: string; href: string }

export const serviceLinks: NavItem[] = [
  { label: 'Création de site web', href: '/services/creation-de-site-web/' },
  { label: 'Stratégie marketing digital', href: '/services/services-de-marketing-digital-au-marocpour-optimiser-votre-visibilite/' },
  { label: 'Gestion fiche Google My Business', href: '/services/gestion-professionnelle-de-votre-fichegoogle-my-business-au-maroc/' },
  { label: 'Référencement naturel – SEO', href: '/services/referencement-naturel-seo/' },
  { label: 'Développement d’applications web', href: '/services/developpement-dapplications-webau-maroc/' },
  { label: 'Gestion de campagne Google Ads', href: '/services/gestion-de-campagnegoogle-ads-au-maroc/' },
]

export const seaLinks: NavItem[] = [
  { label: 'Publicité SEA avec Clictoconvert', href: '/sea/publicite-sea-avec-clictoconvert/' },
  { label: 'Audits : SEA Google Ads', href: '/sea/audits-sea-google-ads-sea-meta-ads-analytics-audit-sea-google-ads/' },
  { label: 'Publicité META avec Clictoconvert', href: '/sea/publicite-meta-avec-clictoconvert/' },
  { label: 'Solutions marketing X Twitter', href: '/sea/solutions-marketing-x-twitter/' },
  { label: 'Solutions marketing Snapchat', href: '/sea/solutions-marketing-snapchat/' },
  { label: 'Solutions de Marketing TikTok', href: '/sea/solutions-de-marketing-tiktok/' },
  { label: 'Solutions de Marketing LinkedIn', href: '/sea/solutions-de-marketing-linkedin/' },
  { label: 'Publicité Facebook Ads avec Clictoconvert', href: '/sea/publicite-facebook-ads-avec-clictoconvert/' },
]

export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/', children: serviceLinks },
  { label: 'Société', href: '/societe/' },
  { label: 'SEA', href: '/sea/', children: seaLinks },
  { label: 'Contact', href: '/contact/' },
]

export const footerTagline = 'Notre stratégie consiste à mettre en place des marques qui communiquent avec l’audience.'

export const legalLinks: NavItem[] = [
  { label: 'Politique de confidentialité', href: '/politique-de-confidentialite/' },
  { label: 'Conditions générales d’utilisation', href: '/conditions-generales-d-utilisation/' },
]

export const blogPosts = [
  {
    title: 'Création de site web : 10 erreurs qui peuvent tout gâcher (et comment les corriger)',
    href: '/creation-de-site-web-10-erreurs-qui-peuvent-tout-gacher-et-comment-les-corriger/',
    image: '/images/miniature-erreurs-creation-site-web.webp',
    alt: 'Miniature de l’article sur les erreurs de création de site web',
  },
  {
    title: 'Pourquoi choisir WordPress pour créer son site web ?',
    href: '/pourquoi-choisir-wordpress-pour-creer-son-site-web/',
    image: '/images/miniature-pourquoi-choisir-wordpress-pour-creer-son-site-web.webp',
    alt: 'Miniature de l’article : pourquoi choisir WordPress',
  },
  {
    title: 'Les secrets d’un site web performant : design, SEO, conversion',
    href: '/les-secrets-dun-site-web-performant-design-seo-conversion/',
    image: '/images/miniature-secrets-site-web-performant-design-seo-conversion.webp',
    alt: 'Miniature de l’article sur les secrets d’un site web performant',
  },
  {
    title: 'Agence Google Ads au Maroc : Boostez votre visibilité et maximisez votre rentabilité',
    href: '/agence-google-ads-au-maroc-boostez-votre-visibilite-et-maximisez-votre-rentabilite/',
    image: '/images/miniature-agence-google-ads-maroc-boostez-visibilite-rentabilite.webp',
    alt: 'Miniature de l’article sur l’agence Google Ads au Maroc',
  },
  {
    title: 'Créer un site web optimisé pour le référencement dès le début',
    href: '/creer-un-site-web-optimise-pour-le-referencement-des-le-debut/',
    image: '/images/creer-site-web-optimise-referencement-miniature.webp',
    alt: 'Miniature de l’article sur la création d’un site optimisé pour le référencement',
  },
]
