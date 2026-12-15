import Link from 'next/link'

import type { Profil } from '@/sanity/types'

const navigation = [
  { href: '/presentation', label: 'Présentation' },
  { href: '/competences', label: 'Compétences' },
  { href: '/realisations', label: 'Réalisations' },
  { href: '/parcours', label: 'Parcours' },
  { href: '/contact', label: 'Contact' },
]

/**
 * Pavé de coordonnées répété sur chaque page (exigence de la grille :
 * l'espace contact est accessible par le menu ET présent dans chaque page).
 */
export default function Footer({ profil }: { profil: Profil }) {
  const coordonnees = [
    profil.email && { libelle: profil.email, href: `mailto:${profil.email}` },
    profil.telephone && {
      libelle: profil.telephone,
      href: `tel:${profil.telephone.replace(/\s/g, '')}`,
    },
    profil.linkedin && { libelle: 'LinkedIn', href: profil.linkedin, externe: true },
    profil.github && { libelle: 'GitHub', href: profil.github, externe: true },
  ].filter(Boolean) as { libelle: string; href: string; externe?: boolean }[]

  return (
    <footer className="mt-24 border-t border-(--color-border) bg-(--color-surface)">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="surtitre">Contact</p>
          <p className="mt-4 font-display text-xl font-semibold">
            {profil.prenom} {profil.nom}
          </p>
          <p className="mt-1 text-sm text-(--color-muted)">{profil.titre}</p>
          {profil.ville && (
            <p className="mt-1 text-sm text-(--color-muted)">{profil.ville}</p>
          )}
          {profil.email && (
            <a href={`mailto:${profil.email}`} className="bouton bouton-secondaire mt-5">
              Écrire un message
            </a>
          )}
        </div>

        <div>
          <p className="font-mono text-[11px] tracking-widest text-(--color-muted) uppercase">
            Coordonnées
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {coordonnees.map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  target={c.externe ? '_blank' : undefined}
                  rel={c.externe ? 'noreferrer' : undefined}
                  className="break-all text-(--color-muted) transition-colors hover:text-(--color-accent)"
                >
                  {c.libelle}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] tracking-widest text-(--color-muted) uppercase">
            Navigation
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {navigation.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-(--color-muted) transition-colors hover:text-(--color-accent)"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-(--color-border)">
        <p className="mx-auto max-w-6xl px-5 py-5 font-mono text-xs text-(--color-muted)">
          © {new Date().getFullYear()} {profil.prenom} {profil.nom}
        </p>
      </div>
    </footer>
  )
}
