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
  const [defile, setDefile] = useState(false)

  // La barre se resserre et prend une ombre dès les premiers pixels de
  // défilement : en haut de page elle se fond dans le fond, ensuite elle se
  // détache du contenu qui passe dessous.
  useEffect(() => {
    const surDefilement = () => setDefile(window.scrollY > 8)
    surDefilement()
    window.addEventListener('scroll', surDefilement, { passive: true })
    return () => window.removeEventListener('scroll', surDefilement)
  }, [])

  // Referme le menu mobile à chaque navigation.
  useEffect(() => {
    setMenuOuvert(false)
    setSousMenu(null)
  }, [pathname])

  const estActif = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  const initiales = `${profil.prenom?.[0] ?? ''}${profil.nom?.[0] ?? ''}`

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 bg-(--color-header) backdrop-blur-md transition-[box-shadow,border-color] duration-300 ${
        defile
          ? 'border-b border-(--color-border) shadow-[0_1px_20px_rgba(0,0,0,0.06)]'
          : 'border-b border-transparent'
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 transition-[padding] duration-300 ${
          defile ? 'py-2' : 'py-3'
        }`}
      >
        {/* Identité : visible sur toutes les pages */}
        <Link href="/" className="group flex items-center gap-3">
          {profil.photoUrl ? (
            <Image
              src={profil.photoUrl}
              alt={`${profil.prenom} ${profil.nom}`}
              width={40}
              height={40}
              className="h-10 w-10 object-cover grayscale transition-[filter] duration-300 group-hover:grayscale-0"
            />
          ) : (
            <span className="display-sm flex h-10 w-10 items-center justify-center bg-(--color-text) text-(--color-bg)">
              {initiales || '··'}
            </span>
          )}
          <span className="leading-tight">
            <span className="display-sm block text-(--color-text)">
              {profil.prenom} {profil.nom}
            </span>
            <span className="eyebrow block text-[9px]">{profil.titre}</span>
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
                  className={`block px-3 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                    estActif(lien.href)
                      ? 'text-(--color-text) underline decoration-(--color-accent) decoration-2 underline-offset-[6px]'
                      : 'text-(--color-muted) hover:text-(--color-text)'
                  }`}
                >
                  {lien.label}
                </Link>

                {avecSousMenu && sousMenu === lien.href && items.length > 0 && (
                  <div className="panel absolute top-full left-0 w-80 p-2">
                    {items.map((item) => (
                      <Link
                        key={item.slug}
                        href={`${lien.href}/${item.slug}`}
                        className="block px-3 py-2 text-[13px] leading-snug text-(--color-muted) transition-colors hover:bg-(--color-surface-2) hover:text-(--color-text)"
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
            className="border border-(--color-border) p-2 transition-colors hover:border-(--color-text) lg:hidden"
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
              className={`block border-b border-(--color-border) py-3 text-[11px] font-semibold tracking-[0.18em] uppercase last:border-0 ${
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
