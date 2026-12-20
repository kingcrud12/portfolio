import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { profil } from '@/content'

/**
 * Barre de navigation.
 *
 * Le nom occupe l'extrémité gauche, les entrées l'extrémité droite : rien au
 * centre, la ligne reste lisible d'un coup d'œil. L'entrée de la page
 * courante est marquée, discrètement, par la couleur de l'encre.
 */
const liens = [
  { to: '/projets/tickeazy', label: 'Travaux', racine: '/projets' },
  { to: '/competences', label: 'Compétences', racine: '/competences' },
  { to: '/a-propos', label: 'À propos', racine: '/a-propos' },
  { to: '/contact', label: 'Contact', racine: '/contact' },
]

export default function Header() {
  const [defile, setDefile] = useState(false)
  const { pathname } = useLocation()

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
        <Link to="/" className="t4 transition-colors hover:text-accent">
          {profil.prenom} {profil.nom}
        </Link>

        {/* Extrémité droite : les trois entrées */}
        <nav className="flex items-center gap-1 sm:gap-2">
          {liens.map((lien) => (
            <Link
              key={lien.racine}
              to={lien.to}
              aria-current={pathname.startsWith(lien.racine) ? 'page' : undefined}
              className={`tag px-2 py-2 transition-colors hover:text-ink sm:px-3 ${
                pathname.startsWith(lien.racine) ? 'text-ink' : ''
              }`}
            >
              {lien.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
