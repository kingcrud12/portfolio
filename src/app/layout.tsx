import './globals.css'

import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'

import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { getCompetences, getProfil, getRealisations } from '@/lib/content'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export async function generateMetadata(): Promise<Metadata> {
  const profil = await getProfil()
  const nomComplet = `${profil.prenom} ${profil.nom}`
  return {
    title: {
      default: `${nomComplet} — ${profil.titre}`,
      template: `%s — ${nomComplet}`,
    },
    description: profil.accroche ?? profil.titre,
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
      className={`${inter.variable} ${mono.variable}`}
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
        <Header profil={profil} competences={competences} realisations={realisations} />
        {/* pt-20 compense la hauteur de l'en-tête fixe. */}
        <main className="pt-20">{children}</main>
        <Footer profil={profil} />
      </body>
    </html>
  )
}
