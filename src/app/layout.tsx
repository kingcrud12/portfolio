import './globals.css'

import type { Metadata } from 'next'
import { Bricolage_Grotesque, IBM_Plex_Mono, Public_Sans } from 'next/font/google'

import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { getCompetences, getProfil, getRealisations } from '@/lib/content'

// Trois familles, trois rôles : titres, texte courant, repères d'interface.
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})
const sans = Public_Sans({
  subsets: ['latin'],
  variable: '--font-public-sans',
  display: 'swap',
})
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const profil = await getProfil()
  const nomComplet = `${profil.prenom} ${profil.nom}`
  const description = profil.accroche ?? profil.titre

  return {
    title: {
      default: `${nomComplet} — ${profil.titre}`,
      template: `%s — ${nomComplet}`,
    },
    description,
    // Rend absolues les URL des pages et des images de partage.
    metadataBase: process.env.NEXT_PUBLIC_SITE_URL
      ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
      : undefined,
    openGraph: {
      type: 'profile',
      locale: 'fr_FR',
      siteName: nomComplet,
      title: `${nomComplet} — ${profil.titre}`,
      description,
      images: profil.photoUrl ? [{ url: profil.photoUrl }] : undefined,
    },
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Chargées ici pour alimenter l'en-tête et le pied de page sur TOUTES les pages.
  const [profil, competences, realisations] = await Promise.all([
    getProfil(),
    getCompetences(),
    getRealisations(),
  ])

  return (
    // suppressHydrationWarning : le script ci-dessous modifie data-theme
    // avant l'hydratation, ce que React signalerait comme une divergence.
    <html
      lang="fr"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Exécuté avant le premier rendu pour éviter le flash de thème :
          sans choix enregistré, on ne pose rien et la CSS suit la préférence
          système via @media prefers-color-scheme.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-screen">
        <a href="#contenu" className="lien-evitement">
          Aller au contenu
        </a>
        <Header profil={profil} competences={competences} realisations={realisations} />
        {/* pt-20 compense la hauteur de l'en-tête fixe. */}
        <main id="contenu" className="pt-20">
          {children}
        </main>
        <Footer profil={profil} />
      </body>
    </html>
  )
}
