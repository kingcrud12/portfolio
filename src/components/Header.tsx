'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import ThemeToggle from '@/components/ThemeToggle'
import { profil } from '@/content'

const liens = [
  { href: '/', label: 'Accueil' },
  { href: '/styleguide', label: 'Système' },
]

/**
 * En-tête fixe.
 *
 * Il tient en une ligne : les initiales à gauche, deux liens et la bascule de
 * thème à droite. En haut de page il se fond dans le fond ; dès le premier
 * pixel de défilement il prend un filet, pour se détacher du contenu qui
 * passe dessous.
 */
export default function Header() {
  const pathname = usePathname()
  const [defile, setDefile] = useState(false)

  useEffect(() => {
    const auDefilement = () => setDefile(window.scrollY > 4)
    auDefilement()
    window.addEventListener('scroll', auDefilement, { passive: true })
    return () => window.removeEventListener('scroll', auDefilement)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-paper/85 backdrop-blur-md transition-colors duration-300 ${
        defile ? 'border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-6">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="t4">
            {profil.prenom} {profil.nom}
          </span>
          <span className="tag hidden transition-colors group-hover:text-accent sm:inline">
            {profil.titre}
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {liens.map((lien) => {
            const actif =
              lien.href === '/' ? pathname === '/' : pathname.startsWith(lien.href)
            return (
              <Link
                key={lien.href}
                href={lien.href}
                className={`tag px-3 py-2 transition-colors hover:text-ink ${
                  actif ? 'text-ink' : ''
                }`}
              >
                {lien.label}
              </Link>
            )
          })}
          <span className="ml-2">
            <ThemeToggle />
          </span>
        </nav>
      </div>
    </header>
  )
}
