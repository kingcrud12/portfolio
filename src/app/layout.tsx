import type { Metadata } from 'next'
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from 'next/font/google'

import Footer from '@/components/Footer'
import Header from '@/components/Header'
import ThemeScript from '@/components/ThemeScript'
import { profil } from '@/content'
import './globals.css'

/**
 * Trois fontes, trois rôles.
 *
 * Bricolage Grotesque porte les titres : grotesque à large chasse, dessin
 * légèrement irrégulier, il donne du caractère sans en faire une signature
 * criarde. Instrument Sans tient le texte courant. JetBrains Mono prend en
 * charge tout ce qui relève de la donnée — dates, chiffres, technologies,
 * étiquettes — et c'est la voix qui s'adresse aux lecteurs techniques.
 *
 * Les trois sont libres et servies depuis le site, sans dépendance externe.
 */
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display-src',
})

const sans = Instrument_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans-src',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono-src',
})

const nom = `${profil.prenom} ${profil.nom}`

export const metadata: Metadata = {
  title: { default: `${nom} — ${profil.titre}`, template: `%s — ${nom}` },
  description: profil.accroche,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}>
        <ThemeScript />
        <Header />
        <main id="contenu" className="pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
