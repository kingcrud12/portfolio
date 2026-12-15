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
 * direct à chaque compétence et à chaque réalisation ; ils s'ouvrent au survol
 * comme au clavier (focus-within), et se ferment avec Échap.
 */
export default function Header({ profil, competences, realisations }: Props) {
  const pathname = usePathname()
  const [menuOuvert, setMenuOuvert] = useState(false)
  const [sousMenu, setSousMenu] = useState<string | null>(null)

  // Referme les menus à chaque navigation.
  useEffect(() => {
    setMenuOuvert(false)
    setSousMenu(null)
  }, [pathname])

  // Échap ferme ce qui est ouvert, où que soit le focus.
  useEffect(() => {
    const surTouche = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setSousMenu(null)
      setMenuOuvert(false)
    }
    document.addEventListener('keydown', surTouche)
    return () => document.removeEventListener('keydown', surTouche)
  }, [])

  const estActif = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  const initiales = `${profil.prenom?.[0] ?? ''}${profil.nom?.[0] ?? ''}`

  const sousItems = (href: string) =>
    href === '/competences'
      ? competences.map((c) => ({ slug: c.slug, titre: c.titre }))
      : realisations.map((r) => ({ slug: r.slug, titre: r.titre }))

  return (
    <header
      className="fixed top-0 right-0 left-0 z-50 border-b border-(--color-border) bg-(--color-header) backdrop-blur-xl"
    >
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
            <span className="block font-display text-[15px] font-semibold tracking-tight text-(--color-text) transition-colors group-hover:text-(--color-accent)">
              {profil.prenom} {profil.nom}
            </span>
            <span className="block font-mono text-[11px] text-(--color-muted)">
              {profil.titre}
            </span>
          </span>
        </Link>

        {/* Menu principal (desktop) */}
        <nav aria-label="Menu principal" className="hidden items-center gap-0.5 lg:flex">
          {liens.map((lien) => {
            const avecSousMenu =
              lien.href === '/competences' || lien.href === '/realisations'
            const items = avecSousMenu ? sousItems(lien.href) : []
            const actif = estActif(lien.href)
            const ouvert = sousMenu === lien.href

            return (
              <div
                key={lien.href}
                className="relative"
                onMouseEnter={() => avecSousMenu && setSousMenu(lien.href)}
                onMouseLeave={() => avecSousMenu && setSousMenu(null)}
                onFocus={() => avecSousMenu && setSousMenu(lien.href)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                    setSousMenu(null)
                  }
                }}
              >
                <Link
                  href={lien.href}
                  aria-current={actif ? 'page' : undefined}
                  className={`relative block rounded-md px-3 py-2 font-mono text-[13px] transition-colors ${
                    actif
                      ? 'bg-(--color-accent-doux) text-(--color-accent)'
                      : 'text-(--color-muted) hover:text-(--color-text)'
                  }`}
                >
                  {lien.label}
                </Link>

                {avecSousMenu && ouvert && items.length > 0 && (
                  <div className="absolute top-full left-0 pt-2">
                    <div className="max-h-[70vh] w-72 overflow-y-auto rounded-xl border border-(--color-border) bg-(--color-surface) p-1.5 shadow-(--shadow-menu)">
                      {items.map((item) => (
                        <Link
                          key={item.slug}
                          href={`${lien.href}/${item.slug}`}
                          className="block rounded-lg px-3 py-2 text-[13px] text-(--color-muted) transition-colors hover:bg-(--color-surface-2) hover:text-(--color-text)"
                        >
                          {item.titre}
                        </Link>
                      ))}
                    </div>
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
            aria-controls="menu-mobile"
            aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-(--color-border) text-(--color-text) transition-colors hover:border-(--color-accent) hover:text-(--color-accent) lg:hidden"
          >
            {menuOuvert ? (
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            ) : (
              <span className="block">
                <span className="block h-px w-5 bg-current" />
                <span className="mt-1.5 block h-px w-5 bg-current" />
                <span className="mt-1.5 block h-px w-5 bg-current" />
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile : les sous-niveaux y sont dépliés, sinon ils seraient
          inaccessibles au doigt (les sous-menus desktop sont au survol). */}
      {menuOuvert && (
        <nav
          id="menu-mobile"
          aria-label="Menu mobile"
          className="max-h-[75vh] overflow-y-auto border-t border-(--color-border) bg-(--color-surface) px-5 py-4 lg:hidden"
        >
          {liens.map((lien) => {
            const items =
              lien.href === '/competences' || lien.href === '/realisations'
                ? sousItems(lien.href)
                : []
            const actif = estActif(lien.href)

            return (
              <div key={lien.href} className="border-b border-(--color-border) last:border-0">
                <Link
                  href={lien.href}
                  aria-current={actif ? 'page' : undefined}
                  className={`block py-3 font-mono text-sm ${
                    actif ? 'text-(--color-accent)' : 'text-(--color-text)'
                  }`}
                >
                  {lien.label}
                </Link>
                {items.length > 0 && (
                  <ul className="mb-3 space-y-0.5 border-l border-(--color-border) pl-4">
                    {items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`${lien.href}/${item.slug}`}
                          className="block py-1.5 text-[13px] text-(--color-muted)"
                        >
                          {item.titre}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </nav>
      )}
    </header>
  )
}
