'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { profil } from '@/content'

/**
 * Barre de navigation.
 *
 * Le nom occupe l'extrémité gauche, les trois entrées l'extrémité droite :
 * rien au centre, la ligne reste lisible d'un coup d'œil. Les ancres
 * deviendront des routes quand les pages correspondantes existeront.
 */
const liens = [
  { href: '#competences', label: 'Compétences' },
  { href: '#a-propos', label: 'À propos' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [defile, setDefile] = useState(false)

  useEffect(() => {
    const auDefilement = () => setDefile(window.scrollY > 4)
    auDefilement()
    window.addEventListener('scroll', auDefilement, { passive: true })
    return () => window.removeEventListener('scroll', auDefilement)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur-md transition-colors duration-300 ${
        defile ? 'border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <div className="flex h-16 items-center justify-between gap-6 px-6 sm:px-10">
        {/* Extrémité gauche : le nom, seul */}
        <Link href="/" className="t4 transition-colors hover:text-accent">
          {profil.prenom} {profil.nom}
        </Link>

        {/* Extrémité droite : les trois entrées */}
        <nav className="flex items-center gap-1 sm:gap-2">
          {liens.map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              className="tag px-3 py-2 transition-colors hover:text-ink"
            >
              {lien.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
