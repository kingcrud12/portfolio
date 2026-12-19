import Link from 'next/link'

import type { Profil } from '@/sanity/types'

/**
 * Pied de page : les coordonnées sont rappelées sur chaque page, l'espace
 * contact restant accessible aussi bien par le menu que par le bas de page.
 * Le nom y est repris en grand, comme une signature de fin de document.
 */
export default function Footer({ profil }: { profil: Profil }) {
  const nomComplet = `${profil.prenom} ${profil.nom}`

  const coordonnees = [
    profil.email && { label: profil.email, href: `mailto:${profil.email}`, externe: false },
    profil.telephone && {
      label: profil.telephone,
      href: `tel:${profil.telephone.replace(/\s/g, '')}`,
      externe: false,
    },
    profil.linkedin && { label: 'LinkedIn', href: profil.linkedin, externe: true },
    profil.github && { label: 'GitHub', href: profil.github, externe: true },
  ].filter(Boolean) as { label: string; href: string; externe: boolean }[]

  const navigation = [
    { href: '/presentation', label: 'Présentation' },
    { href: '/competences', label: 'Compétences' },
    { href: '/realisations', label: 'Réalisations' },
    { href: '/parcours', label: 'Parcours' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <footer className="mt-28 border-t border-(--color-border)">
      <div className="mx-auto max-w-6xl px-5">
        <p className="display display-lg py-12">{nomComplet}</p>

        <div className="grid gap-10 border-t border-(--color-border) py-12 sm:grid-cols-3">
          <div>
            <p className="eyebrow">Qui</p>
            <p className="mt-4 text-sm text-(--color-text)">{profil.titre}</p>
            {profil.ville && (
              <p className="text-sm text-(--color-muted)">{profil.ville}</p>
            )}
          </div>

          <div>
            <p className="eyebrow">Me joindre</p>
            <ul className="mt-4 space-y-2 text-sm">
              {coordonnees.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    {...(c.externe ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="text-(--color-muted) transition-colors hover:text-(--color-accent)"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Parcourir</p>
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

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-(--color-border) py-6">
          <p className="eyebrow">
            © {new Date().getFullYear()} {nomComplet}
          </p>
          <p className="eyebrow">Site conçu et développé par ses soins</p>
        </div>
      </div>
    </footer>
  )
}
