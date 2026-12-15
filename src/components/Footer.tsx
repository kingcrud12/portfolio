import Link from 'next/link'

import type { Profil } from '@/sanity/types'

/**
 * Pavé de coordonnées répété sur chaque page (exigence de la grille :
 * l'espace contact est accessible par le menu ET présent dans chaque page).
 */
export default function Footer({ profil }: { profil: Profil }) {
  return (
    <footer className="mt-24 border-t border-(--color-border) bg-(--color-surface)">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="font-mono text-xs tracking-widest text-(--color-accent) uppercase">
            Contact
          </p>
          <p className="mt-3 text-sm font-semibold">
            {profil.prenom} {profil.nom}
          </p>
          <p className="text-sm text-(--color-muted)">{profil.titre}</p>
          {profil.ville && (
            <p className="mt-1 text-sm text-(--color-muted)">{profil.ville}</p>
          )}
        </div>

        <div>
          <p className="font-mono text-xs tracking-widest text-(--color-accent) uppercase">
            Coordonnées
          </p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {profil.email && (
              <li>
                <a
                  href={`mailto:${profil.email}`}
                  className="text-(--color-muted) transition-colors hover:text-(--color-text)"
                >
                  {profil.email}
                </a>
              </li>
            )}
            {profil.telephone && (
              <li>
                <a
                  href={`tel:${profil.telephone.replace(/\s/g, '')}`}
                  className="text-(--color-muted) transition-colors hover:text-(--color-text)"
                >
                  {profil.telephone}
                </a>
              </li>
            )}
            {profil.linkedin && (
              <li>
                <a
                  href={profil.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-(--color-muted) transition-colors hover:text-(--color-text)"
                >
                  LinkedIn
                </a>
              </li>
            )}
            {profil.github && (
              <li>
                <a
                  href={profil.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-(--color-muted) transition-colors hover:text-(--color-text)"
                >
                  GitHub
                </a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs tracking-widest text-(--color-accent) uppercase">
            Navigation
          </p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {[
              { href: '/presentation', label: 'Présentation' },
              { href: '/competences', label: 'Compétences' },
              { href: '/realisations', label: 'Réalisations' },
              { href: '/parcours', label: 'Parcours' },
              { href: '/contact', label: 'Contact' },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-(--color-muted) transition-colors hover:text-(--color-text)"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-(--color-border) px-5 py-5">
        <p className="mx-auto max-w-6xl font-mono text-xs text-(--color-muted)">
          © {new Date().getFullYear()} {profil.prenom} {profil.nom}
        </p>
      </div>
    </footer>
  )
}
