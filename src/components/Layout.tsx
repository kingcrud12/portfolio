import type { ReactNode } from 'react'

import Footer from '@/components/Footer'
import Header from '@/components/Header'

/** Gabarit commun : barre fixe en haut, contenu, pied de page. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="contenu" className="pt-16">
        {children}
      </main>
      <Footer />
    </>
  )
}
