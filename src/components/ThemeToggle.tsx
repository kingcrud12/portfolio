'use client'

import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

/**
 * Bascule clair / sombre.
 *
 * Le choix est mémorisé dans le navigateur. Tant que personne n'a choisi, la
 * page suit le réglage du système — c'est la feuille de style qui s'en charge,
 * ce bouton n'intervient qu'à partir du premier clic.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    const stocke = localStorage.getItem('theme')
    if (stocke === 'dark' || stocke === 'light') {
      setTheme(stocke)
      return
    }
    setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  }, [])

  const basculer = () => {
    const suivant: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(suivant)
    localStorage.setItem('theme', suivant)
    document.documentElement.setAttribute('data-theme', suivant)
  }

  return (
    <button
      type="button"
      onClick={basculer}
      aria-label={theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'}
      className="tag border border-line px-3 py-2 transition-colors hover:border-ink hover:text-ink"
    >
      {theme === 'dark' ? 'Clair' : 'Sombre'}
    </button>
  )
}
