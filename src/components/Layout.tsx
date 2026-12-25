import type { ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'
import CookieBanner from './CookieBanner'
import ContactBubble from './ContactBubble'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="contenu">{children}</main>
      <Footer />
      <ContactBubble />
      <CookieBanner />
    </>
  )
}
