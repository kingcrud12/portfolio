'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import ThemeToggle from '@/components/ThemeToggle'
import type { Competence, Profil, Realisation } from '@/sanity/types'

type Props = {
  profil: Profil
  competences: Competence[]
  realisations: Realisation[]
}

const liens = [
  { href: '/', label: 'Accueil' },
  { href: '/presentation', label: 'Présentation' },
  { href: '/competences', label: 'Compétences' },
  { href: '/realisations', label: 'Réalisations' },
  { href: '/parcours', label: 'Parcours' },
  { href: '/contact', label: 'Contact' },
]

/**
 * En-tête fixe : identité (prénom, nom, photo) + menu principal, présents sur
 * toutes les pages et persistants au scroll. Les sous-menus donnent un accès
 * direct à chaque compétence et à chaque réalisation.
 */
export default function Header({ profil, competences, realisations }: Props) {
  const pathname = usePathname()
  const [menuOuvert, setMenuOuvert] = useState(false)
  const [sousMenu, setSousMenu] = useState<string | null>(null)

  // Referme le menu mobile à chaque navigation.
  useEffect(() => {
    setMenuOuvert(false)
    setSousMenu(null)
  }, [pathname])

  const estActif = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  const initiales = `${profil.prenom?.[0] ?? ''}${profil.nom?.[0] ?? ''}`

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-(--color-border) bg-(--color-header) backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        {/* Identité : visible sur toutes les pages */}
        <Link href="/" className="group flex items-center gap-3">
          {profil.photoUrl ? (
            <Image
              src={profil.photoUrl}
              alt={`${profil.prenom} ${profil.nom}`}
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border border-(--color-border) object-cover"
            />
          ) : (
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-(--color-border) bg-(--color-surface-2) font-mono text-sm text-(--color-accent)">
              {initiales || '··'}
            </span>
          )}
          <span className="leading-tight">
            <span className="block text-sm font-semibold text-(--color-text)">
              {profil.prenom} {profil.nom}
            </span>
            <span className="block font-mono text-[11px] text-(--color-muted)">
              {profil.titre}
            </span>
          </span>
        </Link>

        {/* Menu principal (desktop) */}
        <nav aria-label="Menu principal" className="hidden items-center gap-1 lg:flex">
          {liens.map((lien) => {
            const avecSousMenu =
              lien.href === '/competences' || lien.href === '/realisations'
            const items =
              lien.href === '/competences'
                ? competences.map((c) => ({ slug: c.slug, titre: c.titre }))
                : realisations.map((r) => ({ slug: r.slug, titre: r.titre }))

            return (
              <div
                key={lien.href}
                className="relative"
                onMouseEnter={() => avecSousMenu && setSousMenu(lien.href)}
                onMouseLeave={() => avecSousMenu && setSousMenu(null)}
              >
                <Link
                  href={lien.href}
                  className={`block rounded px-3 py-2 font-mono text-[13px] transition-colors ${
                    estActif(lien.href)
                      ? 'text-(--color-accent)'
                      : 'text-(--color-muted) hover:text-(--color-text)'
                  }`}
                >
                  {lien.label}
                </Link>

                {avecSousMenu && sousMenu === lien.href && items.length > 0 && (
                  <div className="absolute top-full left-0 w-72 rounded-lg border border-(--color-border) bg-(--color-surface) p-2 shadow-xl">
                    {items.map((item) => (
                      <Link
                        key={item.slug}
                        href={`${lien.href}/${item.slug}`}
                        className="block rounded px-3 py-2 text-[13px] text-(--color-muted) transition-colors hover:bg-(--color-surface-2) hover:text-(--color-text)"
                      >
                        {item.titre}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Bouton menu mobile */}
            <button
            type="button"
            onClick={() => setMenuOuvert((v) => !v)}
            aria-expanded={menuOuvert}
            aria-label="Ouvrir le menu"
            className="rounded border border-(--color-border) p-2 lg:hidden"
          >
            <span className="block h-px w-5 bg-(--color-text)" />
            <span className="mt-1.5 block h-px w-5 bg-(--color-text)" />
            <span className="mt-1.5 block h-px w-5 bg-(--color-text)" />
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOuvert && (
        <nav
          aria-label="Menu mobile"
          className="max-h-[70vh] overflow-y-auto border-t border-(--color-border) bg-(--color-surface) px-5 py-3 lg:hidden"
        >
          {liens.map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              className={`block py-2.5 font-mono text-sm ${
                estActif(lien.href) ? 'text-(--color-accent)' : 'text-(--color-muted)'
              }`}
            >
              {lien.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
