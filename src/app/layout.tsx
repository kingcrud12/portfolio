import './globals.css'

import type { Metadata } from 'next'
import { Archivo, Merriweather, Montserrat } from 'next/font/google'

import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { getCompetences, getProfil, getRealisations } from '@/lib/content'

/*
 * Trois familles, trois rôles.
 *
 * Archivo porte les titres. La référence de direction artistique utilise
 * GT America Extended, une fonte sous licence commerciale (Grilli Type) qu'on
 * ne peut ni redistribuer ni servir depuis ce projet : Archivo est la plus
 * proche parmi les fontes libres — même grotesque américaine, et surtout un
 * axe de chasse variable (wdth) qui permet la version étendue qui fait toute
 * l'allure des grands titres. Si la licence GT America est acquise un jour,
 * seule cette ligne change.
 *
 * Montserrat tient le texte courant, Merriweather les citations : le contraste
 * entre une linéale large et une romane à empattements donne au texte long une
 * voix distincte de celle des titres.
 */
const display = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-display-src',
})
const sans = Montserrat({ subsets: ['latin'], variable: '--font-sans-ui' })
const serif = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-serif-ui',
})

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
      className={`${display.variable} ${sans.variable} ${serif.variable}`}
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
