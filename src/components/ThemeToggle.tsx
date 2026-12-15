'use client'

import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

/**
 * Bascule clair / sombre, placée dans l'en-tête.
 *
 * Le thème appliqué avant l'hydratation l'est par le script inline du layout,
 * afin d'éviter le flash de thème par défaut. Ce composant ne fait que lire
 * l'état déjà posé sur <html> et le modifier.
 *
 * Sans choix enregistré, on suit la préférence système : c'est la CSS qui s'en
 * charge (@media prefers-color-scheme), le bouton n'écrit dans localStorage
 * qu'à partir du premier clic.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    const racine = document.documentElement
    const pose = racine.dataset.theme as Theme | undefined
    setTheme(
      pose ??
        (window.matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark'),
    )
  }, [])

  const basculer = () => {
    const suivant: Theme = theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = suivant
    try {
      localStorage.setItem('theme', suivant)
    } catch {
      // Navigation privée ou stockage bloqué : le thème reste valable pour la session.
    }
    setTheme(suivant)
  }

  // Avant l'hydratation on ne connaît pas le thème : on réserve la place pour
  // éviter que l'en-tête ne saute quand le bouton apparaît.
  if (!theme) {
    return <span aria-hidden className="block h-9 w-9 shrink-0" />
  }

  const versLeClair = theme === 'dark'

  return (
    <button
      type="button"
      onClick={basculer}
      aria-label={versLeClair ? 'Activer le thème clair' : 'Activer le thème sombre'}
      title={versLeClair ? 'Thème clair' : 'Thème sombre'}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-(--color-border) text-(--color-muted) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
    >
      {versLeClair ? (
        // Soleil : cliquer mène au thème clair.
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
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.4v2.2M12 19.4v2.2M4.2 12H2M22 12h-2.2M5.8 5.8 4.3 4.3M19.7 19.7l-1.5-1.5M18.2 5.8l1.5-1.5M4.3 19.7l1.5-1.5" />
        </svg>
      ) : (
        // Lune : cliquer mène au thème sombre.
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M20.5 14.3A8.6 8.6 0 0 1 9.7 3.5a8.6 8.6 0 1 0 10.8 10.8Z" />
        </svg>
      )}
    </button>
  )
}
